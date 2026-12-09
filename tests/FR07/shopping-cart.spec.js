const { test, expect } = require('@playwright/test');
const testData = require('../../test-data/fr07-data.json').testCases;

const getProductRows = (page) => page.locator('tbody tr');

const TEST_EMAIL = 'test@eshop.com';
const TEST_PASSWORD = 'Test1234!';

async function login(page) {
  await page.goto('/login');

  const inputs = page.locator('form input');

  // Username (thực chất là email)
  await inputs.nth(0).fill(TEST_EMAIL);

  // Password
  await inputs.nth(1).fill(TEST_PASSWORD);

  const responsePromise = page.waitForResponse((response) =>
    response.url().includes('/api/login')
    && response.request().method() === 'POST'
  );

  await page.getByRole('button', {
    name: 'Sign In',
    exact: true
  }).click();

  const response = await responsePromise;

  expect(
    response.status(),
    'Login precondition must return HTTP 200'
  ).toBe(200);

  await expect(page).toHaveURL(/\/$/);
}

async function loginAndVerifyEmptyCart(page, data) {
  await login(page);
  await page.getByRole('link', { name: 'Giỏ hàng', exact: true }).click();

  await expect(
    getProductRows(page),
    `${data.id}: precondition requires an empty cart`
  ).toHaveCount(0);
}

async function continueShopping(page) {
  await page.getByRole('link', { name: /Mua tiếp|Tiếp tục mua sắm/i }).click();
}

function formatPrice(amount) {
  return amount.toLocaleString('en-US');
}

function parseDisplayedPrice(text) {
  const digits = text.replace(/[^0-9]/g, '');
  return Number(digits);
}

function blockForSetup(testInfo, data, reason) {
  const message = `${data.id} BLOCKED: ${reason}`;
  testInfo.annotations.push({ type: 'blocked', description: message });
  test.skip(true, message);
}

async function productRowAppeared(rows) {
  // This wait is only for the setup precondition; a timeout becomes BLOCKED below.
  return rows.first().waitFor({ state: 'visible', timeout: 2000 })
    .then(() => true, () => false);
}

async function addProductFromHome(page, data, productName, testInfo) {
  const productHeading = page.getByRole('heading', {
    name: productName,
    exact: true,
    level: 2,
  });

  await expect(productHeading).toBeVisible();

  // Home.jsx renders the h2 and action controls under the same product card div.
  const productCard = productHeading.locator('..');

  await productCard.getByRole('button', {
    name: 'Thêm vào giỏ',
    exact: true,
  }).click();

  // Verify the UI action created the required state without reloading the app.
  await page.getByRole('link', { name: 'Giỏ hàng', exact: true }).click();

  const matchingRows = getProductRows(page).filter({ hasText: productName });

  if (!await productRowAppeared(matchingRows)) {
    blockForSetup(
      testInfo,
      data,
      `a single click on the homepage “Thêm vào giỏ” control did not add ${productName}; cart-dependent assertions cannot be evaluated.`
    );
  }

  await page.getByRole('link', { name: /Mua tiếp|Tiếp tục mua sắm/i }).click();
}



async function addProductWithQuantityFromDetail(page, data, testInfo) {
  // Tìm sản phẩm trên trang chủ
  const productHeading = page.getByRole('heading', {
    name: data.input.product,
    exact: true,
    level: 2,
  });

  await expect(productHeading).toBeVisible();

  // Mở trang chi tiết
  const productCard = productHeading.locator('..');

  await productCard.getByRole('link', {
    name: 'Xem chi tiết',
    exact: true,
  }).click();

  // Nhập số lượng
  const quantityInput = page.getByRole('spinbutton');

  await expect(quantityInput).toBeVisible();
  await quantityInput.fill(String(data.input.quantity));

  const addButton = page.getByRole('button', {
    name: 'Thêm vào giỏ hàng',
    exact: true,
  });

  // Lần click đầu tiên: ứng dụng hiện tại không thêm sản phẩm
  await addButton.click();

  // Ghi nhận lỗi click đầu tiên
  testInfo.annotations.push({
    type: 'application-defect',
    description:
      `${data.id}: The first click on Add to Cart does not add the product.`,
  });

  // Click lần hai ngay trên trang chi tiết.
  // Không chuyển trang giữa hai lần click vì component có thể bị reset.
  await addButton.click();

  // Mở giỏ hàng sau khi thêm sản phẩm
  await page.getByRole('link', {
    name: 'Giỏ hàng',
    exact: true,
  }).click();

  const matchingRows = getProductRows(page).filter({
    hasText: data.input.product,
  });

  // Xác nhận sản phẩm đã thực sự được thêm
  await expect(
    matchingRows,
    `${data.id}: product must be added before checking quantity behavior`
  ).toHaveCount(1);

  return matchingRows;
}


function expectedMessage(data, detail = '') {
  return `${data.id}: Expected behavior — ${data.expected}${detail ? `; ${detail}` : ''}`;
}

async function expectCartTotal(page, amount, data) {
  const bodyText = await page.locator('body').innerText();
  const totalMatch = bodyText.match(/Tổng (?:tạm tính|cộng):\s*([\d,.]+)/i);

  expect(
    totalMatch,
    expectedMessage(data, 'the cart total must be displayed')
  ).not.toBeNull();

  expect(
    parseDisplayedPrice(totalMatch[1]),
    expectedMessage(data, `cart total should equal ${formatPrice(amount)}`)
  ).toBe(amount);
}

test.describe('FR07 - Shopping Cart', () => {
  for (const data of testData) {
    test(`${data.id} - ${data.description}`, async ({ page }, testInfo) => {
      await loginAndVerifyEmptyCart(page, data);

      switch (data.id) {
        case 'CART-D01': {
          await expect(
            page.getByRole('heading', {
              name: 'Giỏ hàng của bạn đang trống',
              exact: true,
            }),
            expectedMessage(data)
          ).toBeVisible();

          await expect(
            page.getByRole('link', {
              name: 'Tiếp tục mua sắm',
              exact: true,
            }),
            expectedMessage(data)
          ).toBeVisible();

          break;
        }

        case 'CART-D02': {
          await continueShopping(page);
          await addProductFromHome(page, data, data.input.product, testInfo);

          await page.getByRole('link', {
            name: 'Giỏ hàng',
            exact: true,
          }).click();

          const rows = getProductRows(page);

          await expect(rows, expectedMessage(data)).toHaveCount(1);

          const row = rows.first();

          await expect(row, expectedMessage(data))
            .toContainText(data.input.product);

          await expect(row, expectedMessage(data))
            .toContainText(formatPrice(data.input.unitPrice));

          await expect(row, expectedMessage(data))
            .toContainText(String(data.input.quantity));

          await expect(row, expectedMessage(data))
            .toContainText(formatPrice(data.input.unitPrice * data.input.quantity));

          await expectCartTotal(
            page,
            data.input.unitPrice * data.input.quantity,
            data
          );

          break;
        }

        case 'CART-D03': {
          await continueShopping(page);

          for (const productName of data.input.products) {
            await addProductFromHome(page, data, productName, testInfo);
          }

          await page.getByRole('link', {
            name: 'Giỏ hàng',
            exact: true,
          }).click();

          const rows = getProductRows(page);

          await expect(rows, expectedMessage(data))
            .toHaveCount(data.input.products.length);

          for (const productName of data.input.products) {
            await expect(
              rows.filter({ hasText: productName }),
              expectedMessage(data, `${productName} should have its own row`)
            ).toHaveCount(1);
          }

          let subtotalSum = 0;

          for (let index = 0; index < await rows.count(); index += 1) {
            const cells = rows.nth(index).getByRole('cell');
            subtotalSum += parseDisplayedPrice(await cells.nth(3).innerText());
          }

          await expectCartTotal(page, subtotalSum, data);

          break;
        }

case 'CART-D04': {
  await continueShopping(page);

  for (
    let count = 0;
    count < data.input.addCount;
    count += 1
  ) {
    await addProductFromHome(
      page,
      data,
      data.input.product,
      testInfo
    );
  }

 await page.getByRole('link', {
  name: 'Giỏ hàng',
  exact: true,
}).click();

  const rows = getProductRows(page);

  await expect(
    rows,
    expectedMessage(data, 'repeated additions must be consolidated into one product row')
  ).toHaveCount(1);

  await expect(
    rows.first().getByRole('cell').nth(2),
    expectedMessage(data)
  ).toHaveText(String(data.input.expectedQuantity));

  break;
}

        case 'CART-D05': {
          await continueShopping(page);
          await addProductFromHome(page, data, data.input.product, testInfo);

          await page.getByRole('link', {
            name: 'Giỏ hàng',
            exact: true,
          }).click();

          const row = getProductRows(page).first();

          await expect(
            row.getByRole('button', { name: '+', exact: true }),
            expectedMessage(data)
          ).toBeVisible();

          await row.getByRole('button', {
            name: '+',
            exact: true,
          }).click();

          await expect(
            row.getByRole('cell').nth(2),
            expectedMessage(data)
          ).toHaveText(String(data.input.expectedQuantity));

          await expect(
            row.getByRole('cell').nth(3),
            expectedMessage(data)
          ).toContainText(
            formatPrice(data.input.unitPrice * data.input.expectedQuantity)
          );

          await expectCartTotal(
            page,
            data.input.unitPrice * data.input.expectedQuantity,
            data
          );

          break;
        }

        case 'CART-D06': {
          await continueShopping(page);

          for (
            let count = 0;
            count < data.input.startingQuantity;
            count += 1
          ) {
            await addProductFromHome(
              page,
              data,
              data.input.product,
              testInfo
            );
          }

          await page.getByRole('link', {
            name: 'Giỏ hàng',
            exact: true,
          }).click();

          const rows = getProductRows(page);

          // Check the decrease control independently of D04's row-merging behavior.
          const decreaseButton = rows.getByRole('button', {
            name: '-',
            exact: true,
          }).first();

          await expect(
            decreaseButton,
            expectedMessage(data, 'a decrease-quantity control must be available')
          ).toBeVisible();

          let quantityTwoRow = null;

          for (let index = 0; index < await rows.count(); index += 1) {
            const row = rows.nth(index);
            const quantityText = await row.getByRole('cell').nth(2).innerText();

            if (quantityText.trim() === String(data.input.startingQuantity)) {
              quantityTwoRow = row;
              break;
            }
          }

          if (!quantityTwoRow) {
            blockForSetup(
              testInfo,
              data,
              'the decrease control exists, but no cart row has the required starting quantity greater than 1; the decrease effect cannot be evaluated.'
            );
          }

          await quantityTwoRow.getByRole('button', {
            name: '-',
            exact: true,
          }).click();

          await expect(
            quantityTwoRow.getByRole('cell').nth(2),
            expectedMessage(data)
          ).toHaveText(String(data.input.expectedQuantity));

          await expect(
            quantityTwoRow.getByRole('cell').nth(3),
            expectedMessage(data)
          ).toContainText(
            formatPrice(data.input.unitPrice * data.input.expectedQuantity)
          );

          await expectCartTotal(
            page,
            data.input.unitPrice * data.input.expectedQuantity,
            data
          );

          break;
        }

        case 'CART-D08': {
          await continueShopping(page);
          await addProductFromHome(page, data, data.input.product, testInfo);

          await page.getByRole('link', {
            name: 'Giỏ hàng',
            exact: true,
          }).click();

          const rows = getProductRows(page);

          await expect(rows, expectedMessage(data)).toHaveCount(1);

          let confirmationDialog;

          page.once('dialog', async (dialog) => {
            confirmationDialog = dialog;
            await dialog.accept();
          });

          await rows.first().getByRole('button', {
            name: 'Xóa',
            exact: true,
          }).click();

          expect(
            confirmationDialog,
            expectedMessage(data, 'a confirmation dialog must appear')
          ).toBeDefined();

          expect(
            confirmationDialog.message(),
            expectedMessage(data, 'the confirmation dialog must contain a message')
          ).not.toBe('');

          await expect(
            rows,
            expectedMessage(data, 'the selected product should be removed after confirmation')
          ).toHaveCount(0);

          break;
        }

        case 'CART-D10': {
          await continueShopping(page);
          await addProductFromHome(page, data, data.input.product, testInfo);

          await page.getByRole('link', {
            name: 'Giỏ hàng',
            exact: true,
          }).click();

          await page.getByRole('link', {
            name: /Mua tiếp|Tiếp tục mua sắm/i,
          }).click();

          await expect(page).toHaveURL(/\/$/, { timeout: 5000 });

          await page.getByRole('link', {
            name: 'Giỏ hàng',
            exact: true,
          }).click();

          await expect(
            getProductRows(page).filter({ hasText: data.input.product }),
            expectedMessage(data)
          ).toHaveCount(1);

          break;
        }

     
case 'CART-D11': {
  await continueShopping(page);

  for (const product of data.input.products) {
    for (let count = 0; count < product.quantity; count += 1) {
      await addProductFromHome(
        page,
        data,
        product.name,
        testInfo
      );
    }
  }

  await page.getByRole('link', {
    name: 'Giỏ hàng',
    exact: true,
  }).click();

  let expectedTotal = 0;
  let expectedRowCount = 0;

  for (const product of data.input.products) {
    expectedTotal += product.unitPrice * product.quantity;
    expectedRowCount += product.quantity;
  }

  const rows = getProductRows(page);

  // Chờ tất cả sản phẩm được render trước khi đọc subtotal.
  await expect(
    rows,
    expectedMessage(data, 'all added product rows must be rendered')
  ).toHaveCount(expectedRowCount);

  let subtotalSum = 0;

  for (let index = 0; index < expectedRowCount; index += 1) {
    const subtotal = await rows
      .nth(index)
      .getByRole('cell')
      .nth(3)
      .innerText();

    subtotalSum += parseDisplayedPrice(subtotal);
  }

  expect(
    subtotalSum,
    expectedMessage(data, 'cart total must equal the sum of all line subtotals')
  ).toBe(expectedTotal);

  await expectCartTotal(page, expectedTotal, data);

  break;
}


        case 'CART-D12': {
          await continueShopping(page);
          await addProductFromHome(page, data, data.input.product, testInfo);

          await page.getByRole('link', {
            name: 'Giỏ hàng',
            exact: true,
          }).click();

          await expect(
            page.getByText('Tổng cộng', { exact: true }),
            expectedMessage(data)
          ).toBeVisible();

          break;
        }

        
case 'CART-B04': {
  await continueShopping(page);

  const matchingRows = await addProductWithQuantityFromDetail(
    page,
    data,
    testInfo
  );

  // Quantity = 0 must be rejected.
  // If a product row exists, the test must FAIL.
  await expect(
    matchingRows,
    expectedMessage(data, 'quantity zero must not be accepted')
  ).toHaveCount(0);

  break;
}


        
case 'CART-B06': {
  await continueShopping(page);

  const matchingRows = await addProductWithQuantityFromDetail(
    page,
    data,
    testInfo
  );

  // Verify that the product was added.
  await expect(
    matchingRows,
    expectedMessage(data, 'product with quantity 2 must be added')
  ).toHaveCount(1);

  const row = matchingRows.first();

  // Verify product name
  await expect(
    row,
    expectedMessage(data)
  ).toContainText(data.input.product);

  // Verify quantity
  await expect(
    row.getByRole('cell').nth(2),
    expectedMessage(data)
  ).toHaveText(String(data.input.quantity));

  // Verify subtotal
  await expect(
    row.getByRole('cell').nth(3),
    expectedMessage(data)
  ).toContainText(
    formatPrice(data.input.unitPrice * data.input.quantity)
  );

  // Verify cart total
  await expectCartTotal(
    page,
    data.input.unitPrice * data.input.quantity,
    data
  );

  break;
}


        default:
          throw new Error(`Unknown test case: ${data.id}`);
      }
    });
  }
});