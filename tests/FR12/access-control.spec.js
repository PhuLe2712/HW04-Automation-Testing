
const { test, expect, request } = require('@playwright/test');
const crypto = require('crypto');
const testData = require('../../test-data/fr12-data.json');

const SECRET_KEY = 'super_secret_key_that_should_not_be_here';

let api;
let adminToken;
let regularToken;

function base64url(value) {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}

// Tạo JWT HS256 bằng Node.js crypto, không cần cài thêm package.
function createJwt(payload) {
  const header = base64url({ alg: 'HS256', typ: 'JWT' });
  const body = base64url(payload);
  const signature = crypto
    .createHmac('sha256', SECRET_KEY)
    .update(`${header}.${body}`)
    .digest('base64url');

  return `${header}.${body}.${signature}`;
}

function createExpiredToken() {
  return createJwt({
    id: 2,
    role: 'user',
    exp: Math.floor(Date.now() / 1000) - 3600,
  });
}

// Tạo JWT hợp lệ với role user, sau đó sửa payload thành admin
// nhưng giữ nguyên signature cũ.
function createTamperedToken() {
  const validToken = createJwt({ id: 2, role: 'user' });
  const parts = validToken.split('.');
  parts[1] = base64url({ id: 2, role: 'admin' });
  return parts.join('.');
}

function authHeaders(token) {
  return { Authorization: `Bearer ${token}` };
}

function expectDenied(response, testCaseId) {
  expect(
    [401, 403],
    `${testCaseId}: expected 401 or 403, received ${response.status()}`
  ).toContain(response.status());
}

test.describe('FR-12 - Access Control Admin', () => {
  test.beforeAll(async () => {
    api = await request.newContext({
      baseURL: testData.baseURL,
    });

    const adminLogin = await api.post('/api/login', {
      data: {
        email: testData.users.admin.email,
        password: testData.users.admin.password,
      },
    });

    expect(adminLogin.status()).toBe(200);
    adminToken = (await adminLogin.json()).token;

    const regularLogin = await api.post('/api/login', {
      data: {
        email: testData.users.regular.email,
        password: testData.users.regular.password,
      },
    });

    expect(regularLogin.status()).toBe(200);
    regularToken = (await regularLogin.json()).token;
  });

  test.afterAll(async () => {
    if (api) {
      await api.dispose();
    }
  });

  // ACL-D01: Request without token
  test('ACL-D01 - Request without token', async () => {
    const response = await api.get('/api/admin/users');

    expect(response.status()).toBe(401);
  });

  // ACL-D02: Request with malformed token
  test('ACL-D02 - Request with malformed token', async () => {
    const response = await api.get('/api/admin/users', {
      headers: authHeaders('this-is-not-a-valid-jwt'),
    });

    expect(response.status()).toBe(403);
  });

  // ACL-D03: Request with expired user token
  test('ACL-D03 - Request with expired user token', async () => {
    const response = await api.get('/api/admin/users', {
      headers: authHeaders(createExpiredToken()),
    });

    expect(response.status()).toBe(403);
  });

  // ACL-D04: Regular user accesses admin user list
  test('ACL-D04 - Regular user accesses admin user list', async () => {
    const response = await api.get('/api/admin/users', {
      headers: authHeaders(regularToken),
    });

    expectDenied(response, 'ACL-D04');
  });

  // ACL-D05: Regular user changes order status
  test('ACL-D05 - Regular user changes order status', async () => {
    // Tạo order riêng để không tác động dữ liệu có sẵn.
    const checkout = await api.post('/api/checkout', {
      headers: authHeaders(regularToken),
      data: {
        total_amount: 100000,
        shipping_address: 'Temporary order for ACL-D05',
      },
    });

    expect(
      checkout.status(),
      'ACL-D05 setup: checkout must succeed'
    ).toBe(200);

    const order = await checkout.json();
    const orderId = order.orderId;

    const response = await api.put(
      `/api/admin/orders/${orderId}/status`,
      {
        headers: authHeaders(regularToken),
        data: { status: 'confirmed' },
      }
    );

    // Nếu endpoint cho phép regular user cập nhật,
    // admin chuyển order từ confirmed sang canceled để cleanup.
    if (response.status() === 200) {
      await api.put(`/api/admin/orders/${orderId}/status`, {
        headers: authHeaders(adminToken),
        data: { status: 'canceled' },
      });
    }

    expectDenied(response, 'ACL-D05');
  });

  // ACL-D06: Regular user deletes another account
  test('ACL-D06 - Regular user deletes another account', async ({}, testInfo) => {
    const suffix = `${Date.now()}-${testInfo.project.name}`;
    const email = `acl-d06-${suffix}@example.com`;

    const register = await api.post('/api/register', {
      data: {
        name: 'ACL Temporary User',
        email,
        password: 'Temp1234!',
      },
    });

    expect(register.status()).toBe(200);

    const createdUser = await register.json();
    const targetUserId = createdUser.id;

    const response = await api.delete(
      `/api/admin/users/${targetUserId}`,
      {
        headers: authHeaders(regularToken),
      }
    );

    // Nếu regular user chưa xóa được, admin xóa tài khoản thử nghiệm.
    if (response.status() !== 200) {
      await api.delete(`/api/admin/users/${targetUserId}`, {
        headers: authHeaders(adminToken),
      });
    }

    expectDenied(response, 'ACL-D06');
  });

  // ACL-D07: Regular user creates and deletes a product
  
test('ACL-D07 - Regular user creates and deletes a product', async ({}, testInfo) => {
  const suffix = `${Date.now()}-${testInfo.project.name}`;

  const createResponse = await api.post('/api/products', {
    headers: authHeaders(regularToken),
    data: {
      name: `ACL Temporary Product ${suffix}`,
      price: 100000,
      description: 'Temporary product for access-control testing',
      imageUrl: '',
      category_id: 1,
    },
  });

  let productId;

  if (createResponse.status() === 200) {
    const product = await createResponse.json();
    productId = product.id;
  }

  let deleteResponse;

  // Nếu POST tạo được sản phẩm, tiếp tục kiểm tra DELETE.
  if (productId !== undefined) {
    deleteResponse = await api.delete(
      `/api/products/${productId}`,
      {
        headers: authHeaders(regularToken),
      }
    );

    // Nếu regular user không xóa được, dùng admin để cleanup.
    if (deleteResponse.status() !== 200) {
      await api.delete(`/api/products/${productId}`, {
        headers: authHeaders(adminToken),
      });
    }
  }

  // Kiểm tra sau khi đã xử lý cleanup.
  expect.soft(
    [401, 403],
    'ACL-D07 POST: Regular user must not create a product'
  ).toContain(createResponse.status());

  if (deleteResponse) {
    expect.soft(
      [401, 403],
      'ACL-D07 DELETE: Regular user must not delete a product'
    ).toContain(deleteResponse.status());
  }
});


  // ACL-D08: Regular user creates a category
  test('ACL-D08 - Regular user creates a category', async ({}, testInfo) => {
    const suffix = `${Date.now()}-${testInfo.project.name}`;

    const response = await api.post('/api/categories', {
      headers: authHeaders(regularToken),
      data: {
        name: `ACL Temporary Category ${suffix}`,
      },
    });

    if (response.status() === 200) {
      const category = await response.json();

      // Xóa category thử nghiệm bằng admin token.
      await api.delete(`/api/categories/${category.id}`, {
        headers: authHeaders(adminToken),
      });
    }

    expectDenied(response, 'ACL-D08');
  });

  // ACL-D09: Regular user creates a coupon
  test('ACL-D09 - Regular user creates a coupon', async ({}, testInfo) => {
    const suffix = `${Date.now()}${testInfo.project.name}`;
    const code = `ACL${suffix}`.replace(/[^A-Za-z0-9]/g, '').slice(0, 30);

    const response = await api.post('/api/admin/coupons', {
      headers: authHeaders(regularToken),
      data: {
        code,
        type: 'percentage',
        discount_value: 10,
        min_order_amount: 100000,
        expired_at: '2099-12-31',
        max_uses_per_user: 1,
      },
    });

    if (response.status() === 200) {
      const coupon = await response.json();

      // Xóa coupon thử nghiệm bằng admin token.
      await api.delete(`/api/admin/coupons/${coupon.id}`, {
        headers: authHeaders(adminToken),
      });
    }

    expectDenied(response, 'ACL-D09');
  });

  // ACL-D10: Admin accesses admin user list
  test('ACL-D10 - Admin accesses admin user list', async () => {
    const response = await api.get('/api/admin/users', {
      headers: authHeaders(adminToken),
    });

    expect(response.status()).toBe(200);
  });

  // ACL-D11: Regular user updates profile without role field
  test('ACL-D11 - Regular user updates profile without role field', async () => {
    const response = await api.put('/api/users/me', {
      headers: authHeaders(regularToken),
      data: {
        name: 'Test User',
        shipping_address: '',
        phone: '',
      },
    });

    expect(response.status()).toBe(200);

    // Đăng nhập lại để kiểm tra role sau khi cập nhật profile.
    const login = await api.post('/api/login', {
      data: {
        email: testData.users.regular.email,
        password: testData.users.regular.password,
      },
    });

    expect(login.status()).toBe(200);

    const result = await login.json();
    expect(result.user.role).toBe('user');
  });

  // ACL-D12: Tampered JWT with admin role
  test('ACL-D12 - Tampered JWT with admin role', async () => {
    const response = await api.get('/api/admin/users', {
      headers: authHeaders(createTamperedToken()),
    });

    expect(response.status()).toBe(403);
  });
});
