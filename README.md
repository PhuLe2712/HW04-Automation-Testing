# HW04-Automation-Testing

## 1. Phạm vi kiểm thử

| Pool | Feature | Mã chức năng | File kiểm thử |
|---|---|---|---|
| A | Account Registration | FR-01 | `tests/FR01/registration.spec.js` |
| B | Shopping Cart | FR-07 | `tests/FR07/shopping-cart.spec.js` |
| C | Access Control | FR-12 | `tests/FR12/access-control.spec.js` |

Mỗi feature có 12 test cases. Test data được lưu tách khỏi mã kiểm thử trong các file dữ liệu riêng.

## 2. Tổng hợp kết quả

Mỗi feature được chạy trên Chromium, Firefox và WebKit. Có 9 lượt chạy theo tổ hợp feature–browser.

| Feature | Test cases | Browser runs | PASS mỗi browser | FAIL mỗi browser |
|---|---:|---:|---:|---:|
| FR-01 – Account Registration | 12 | 3 | 6 | 6 |
| FR-07 – Shopping Cart | 12 | 3 | 6 | 6 |
| FR-12 – Access Control | 12 | 3 | 6 | 6 |
| **Tổng** | **36** | **9** | **54** | **54** |

- Số feature: **3**
- Test cases được tự động hóa: **36**
- Test executions: **108** (36 test cases × 3 browsers)
- PASS: **54**
- FAIL: **54**
- Browser runs: **9**
- Tỷ lệ PASS: **50%**   
- GitHub Issues đã tạo: **18**

## 3. GitHub Issues

| Feature | Test IDs được ghi nhận | Số lượng Issues | GitHub Issues |
|---|---|---:|---|
| FR-07 – Shopping Cart | CART-D04, D05, D06, D08, D12, B04 | 6 | [#1–#6](https://github.com/PhuLe2712/HW04-Automation-Testing/issues/1) |
| FR-12 – Access Control | ACL-D04, D05, D06, D07, D08, D09 | 6 | [#7–#12](https://github.com/PhuLe2712/HW04-Automation-Testing/issues/7) |
| FR-01 – Account Registration | REG-D01, D03, D04, D05, D09, D11 | 6 | [#13–#18](https://github.com/PhuLe2712/HW04-Automation-Testing/issues/13) |
| **Tổng cộng** | **18 test issues** | **18** | [Mở GitHub Issues](https://github.com/PhuLe2712/HW04-Automation-Testing/issues) |

## 4. Video demo
Video demo (YouTube – Unlisted): https://youtu.be/qxfSY1iyUCg

## 5. Self-assessment

Điền điểm tự đánh giá sau khi đối chiếu rubric và bằng chứng đã hoàn thiện.

| Tiêu chí | Điểm tối đa | Điểm tự đánh giá |
|---|---:|---:|
| Task 1 – Feature A (FR-01) | 25 | 25 |
| Task 1 – Feature B (FR-07) | 25 | 25 |
| Task 1 – Feature C (FR-12) | 25 | 25 |
| Task 2 – Demo video | 15 | 15 |
| Agent Skills | 10 | 0 |
| **Tổng cộng** | **100** | **90** |

