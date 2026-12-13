**Faculty of Information Technology (FIT) – Ho Chi Minh City University of Science (HCMUS)**

**CS423 / CSC13003 – Software Testing (AI-augmented · 2026)**

**AI POLICY · TEMPLATES — 2026 v1.0**
# AI Audit Report — 5-section Template per Artifact
*Mandatory appendix for every AI-assisted homework (HW#01–HW#06, and Seminar).*

*Adapted from Med Kharbach, PhD (2026) — AI Use Policy Templates for Higher Education. CC BY-NC-SA 4.0. This adaptation is prepared for FIT@HCMUS – CS423 / CSC15003 Software Testing course.*
## 1. Student Information


| Field | Value |
| --- | --- |
| Student name (printed): | LE MANH PHU |
| Student ID: | 23120325 |
| Class / Cohort: | CQ2023/31 |
| Assignment ID (e.g., HW#00, HW#02): | HW#04 – Automation Testing |
| Assignment date: | 13/12/2026 |
| AI tool(s) used: | Codex |
| AI tool(s) used: | [X] Yes    [ ] No |
## 2. Instructions (read before filling)
Add one row per AI-generated artifact (test case, script, checklist, OpenAPI spec, JMeter plan, etc.).

Paste the verbatim prompt — DO NOT paraphrase.

Paste the verbatim AI output (or include a labelled screenshot in the report).

Tag the verdict: VALID / INVALID / INCOMPLETE.

Reasoning must cite a course slide, ISTQB section, or technical RFC.

Show the corrected artifact with the change highlighted.

Sample rows are in italic — replace them before submission.
## 3. Audit Table — one row per artifact


| (1) Prompt + Tool | (2) AI Output | (3) Verdict | (4) Reasoning (ISTQB) | (5) Student Fix |
| --- | --- | --- | --- | --- |
| **Artifact #1**Tools: Codex Time: 19:23 08/12/2026 Prompt: “Hướng dẫn tôi từng bước thực hiện HW04 Automation Testing cho EShop, dựa trên đề bài và ba chức năng đã chọn ở HW02. Tôi muốn tự làm và gửi kết quả để bạn kiểm tra.” |  HW04 yêu cầu tự động hóa đúng ba chức năng đã chọn ở HW02: FR-01 Account Registration (Pool A), FR-07 Shopping Cart (Pool B) và FR-12 Access Control (Pool C). Mỗi chức năng cần có ít nhất 12 test case được chuyển thành script tự động; dữ liệu kiểm thử phải lưu riêng trong CSV hoặc JSON, không hard-code toàn bộ dữ liệu trong script. Bộ kiểm thử cần có ít nhất ba kiểu assertion khác nhau.  Cần chạy mỗi chức năng trên ít nhất ba trình duyệt (Chromium, Firefox, WebKit hoặc các trình duyệt được đề bài chấp nhận), tổng cộng tối thiểu chín lượt chạy. Mỗi lượt phải tạo HTML report và report phải thể hiện Run by: 23120325 cùng timestamp ISO. Cần review script do AI hỗ trợ tạo, ghi lại những điểm AI làm chưa đúng hoặc còn thiếu, nêu lý do và chỉnh sửa. Nếu có lỗi thực tế thì tạo bug report, ghi trong báo cáo và GitHub Issues, kèm screenshot.  Video demo YouTube phải để Unlisted, dài ít nhất 5 phút, thuyết minh tiếng Việt, trình bày một script end-to-end gồm chạy đa trình duyệt và HTML report, đồng thời giải thích ít nhất một chỉnh sửa đối với script AI tạo. Video cần có facecam hoặc hiển thị terminal chạy whoami và hostname. Bài nộp còn yêu cầu AI Critique 200–300 từ, AI Audit Report, ít nhất 8 commits thay đổi file test script, Git commit log, README/self-assessment và ZIP theo quy định.  Cách làm được đề xuất là đi từng chức năng, tạo dữ liệu riêng, viết script, chạy thật, đọc log và report, sau đó mới tổng hợp. Không được sửa expected result chỉ để biến test FAIL thành PASS. | INCOMPLETE | Phần hướng dẫn được dùng để lập kế hoạch, nhưng cần đối chiếu từng yêu cầu với sản phẩm thực tế. ISTQB FL v4.0 §5.1: kiểm thử cần được theo dõi và đánh giá kết quả; việc dùng công cụ không thay thế review của người kiểm thử. | Em chọn ba chức năng FR01/FR07/FR12, thực hiện từng phần và kiểm tra lại các yêu cầu với PDF đề bài. |
| **Artifact #2**Tools: Codex Time: 19:47 08/12/2026 Prompt: “Rồi bây giờ hãy dựng automation cho FR-01 Account Registration bằng Playwright, sử dụng các test case đã chọn và dữ liệu kiểm thử tách riêng.” |  Tạo file kiểm thử riêng `tests/FR01/registration.spec.js` và dữ liệu test riêng thay vì đặt dữ liệu trực tiếp trong mảng/object của script. Bộ FR-01 gồm 12 test case: REG-D01 đến REG-D12, bao phủ dữ liệu đăng ký hợp lệ, trường rỗng, tên chỉ có khoảng trắng, email sai định dạng, email đã tồn tại và các trường hợp kiểm tra mật khẩu.  Script cần thực hiện thao tác trên giao diện đăng ký, nhập dữ liệu, submit form và kiểm tra kết quả bằng assertion. Cần phân biệt rõ Expected theo test case, Manual Observed khi kiểm tra thủ công và Automation Actual khi chạy Playwright; khi có sai khác cần ghi lại URL và thông tin lỗi để xác định kết quả. Không được thay đổi expected chỉ để test chạy PASS.  Kết quả chạy thực tế sau đó cho thấy trên mỗi browser Chromium, Firefox và WebKit có 12 test, trong đó 6 PASS và 6 FAIL. Các test FAIL giống nhau ở cả ba browser: REG-D01, REG-D03, REG-D04, REG-D05, REG-D09 và REG-D11. Các test PASS: REG-D02, REG-D06, REG-D07, REG-D08, REG-D10 và REG-D12. REG-D01 và REG-D11 có dữ liệu được kỳ vọng đăng ký thành công nhưng ứng dụng từ chối; REG-D03, REG-D04, REG-D05 và REG-D09 có dữ liệu không hợp lệ nhưng ứng dụng lại chấp nhận theo quan sát.  Các kết quả này cần được giữ lại để review và báo cáo, không được sửa test để che giấu hành vi của SUT. | INCOMPLETE | Các trường hợp biên và phân vùng tương đương là cơ sở thiết kế test. ISTQB FL v4.0 §4.2–§4.3; kết quả phải được đối chiếu giữa expected và actual thay vì tự động chấp nhận output của công cụ. | Em thực hiên chạy 12 test trên ba browser sau đó kiểm tra log, thực hiện kiểm tra thủ công lại trên trình duyệt web so sánh với kết quả playwright. |
| **Artifact #3**Tools: Codex Time: 22:50, 08/12/2026 Prompt: “Giúp tôi viết script Playwright cho FR-07 Shopping Cart, dựa trên các test case đã chọn và tách dữ liệu kiểm thử ra file riêng.” |  Tạo file `tests/FR07/shopping-cart.spec.js` cho 12 test case: CART-D01, D02, D03, D04, D05, D06, D08, D10, D11, D12, B04 và B06. Các tình huống kiểm thử gồm hiển thị giỏ hàng rỗng, một sản phẩm, nhiều sản phẩm, thêm cùng sản phẩm hai lần, tăng/giảm số lượng, xóa sản phẩm, tiếp tục mua sắm, tính tổng từ subtotal và các trường hợp quantity bằng 0 hoặc 2.  Script cần thao tác trên giao diện, dùng dữ liệu kiểm thử riêng và kiểm tra số dòng sản phẩm, số lượng, subtotal, tổng tiền và thông báo bằng assertion phù hợp. Đối với trường hợp có cập nhật giao diện bất đồng bộ, cần đợi giao diện đạt trạng thái mong đợi trước khi đọc dữ liệu.  Kết quả ba browser giống nhau: mỗi browser chạy 12 test, 6 PASS và 6 FAIL. PASS: CART-D01, D02, D03, D10, D11, B06. FAIL: CART-D04 (thêm cùng sản phẩm hai lần tạo hai dòng thay vì một dòng), CART-D05 (không tìm thấy nút tăng số lượng), CART-D06 (không tìm thấy nút giảm số lượng), CART-D08 (không xuất hiện hộp thoại xác nhận xóa), CART-D12 (không tìm thấy nhãn “Tổng cộng”), CART-B04 (quantity bằng 0 nhưng sản phẩm vẫn được thêm).  Với CART-D11, cần tính expectedTotal từ đơn giá nhân số lượng, tính số dòng mong đợi, đợi đủ dòng được render rồi mới đọc subtotal và so sánh tổng. Không thay đổi mã nguồn EShop vì phạm vi công việc là kiểm thử. | INCOMPLETE | Các assertion phải kiểm tra đúng hành vi nghiệp vụ và đồng bộ với trạng thái giao diện. ISTQB FL v4.0 §4.2–§4.3 và §5.1; kết quả công cụ cần được đánh giá trong môi trường thực tế. | Em thực hiên chạy 12 test trên ba browser sau đó kiểm tra log, thực hiện kiểm tra thủ công lại trên trình duyệt web so sánh với kết quả playwright.   |
| **Artifact #4**Tools: Codex Time: 23:19, 08/12/2026 Prompt: “Xem lại đoạn CART-D11 hiện tại và giải thích cách hoạt động, xem lại phần chờ  và kiểm tra tổng tiền sao kết quả FAIL.” |  Trong CART-D11, script thêm từng sản phẩm theo số lượng trong dữ liệu đầu vào, sau đó mở trang giỏ hàng. Tiếp theo, script tính `expectedTotal` bằng tổng `unitPrice * quantity` của từng sản phẩm và tính `expectedRowCount` để xác định số dòng cần xuất hiện.  Điểm cần chú ý là không nên đọc subtotal ngay sau khi chuyển sang trang giỏ hàng, vì giao diện có thể chưa render đầy đủ các dòng sản phẩm. Nếu đọc quá sớm, script có thể lấy thiếu dữ liệu và tính tổng sai. Vì vậy cần dùng assertion có cơ chế auto-wait: `await expect(rows).toHaveCount(expectedRowCount)` trước vòng lặp đọc subtotal.  Sau khi số dòng đạt đúng số lượng mong đợi, script lần lượt đọc ô subtotal của từng dòng, chuyển chuỗi giá thành số bằng `parseDisplayedPrice`, cộng vào `subtotalSum`, rồi so sánh với `expectedTotal`. Cuối cùng gọi `expectCartTotal(page, expectedTotal, data)` để kiểm tra tổng tiền hiển thị trên giao diện. Kết quả chạy kiểm tra sau chỉnh sửa: CART-D11 PASS.  Đây là thay đổi ở test script nhằm chờ trạng thái giao diện phù hợp, không phải sửa mã nguồn ứng dụng. | INCOMPLETE | Đồng bộ hóa thao tác test với trạng thái UI là cần thiết để tránh lỗi do timing. Assertion `toHaveCount` chờ điều kiện đạt được trong timeout cấu hình; cần phân biệt lỗi đồng bộ test với lỗi chức năng của SUT. | Em đã bổ sung  `toHaveCount(expectedRowCount)` trước khi đọc subtotal và xác nhận CART-D11 PASS. |
| **Artifact #5**Tools: Codex Time: 20:21, 09/12/2026 Prompt: “Tiếp tục thực hiện FR-12 Access Control bằng Playwright. Giữ nguyên 12 test case ACL-D01–ACL-D12 và không thay đổi expected result.” |  Tạo file `tests/FR12/access-control.spec.js`, giữ nguyên FR01 và FR07 hiện có. FR12 tập trung kiểm tra quyền truy cập bằng API/backend, bao gồm truy cập không có quyền hoặc sử dụng thông tin xác thực không hợp lệ. Có thể đăng nhập để lấy token hợp lệ phục vụ setup, đồng thời tạo token hết hạn hoặc token bị chỉnh sửa để kiểm tra các trường hợp xác thực.  Các test ACL-D04 đến ACL-D09 phải giữ expected là từ chối truy cập (HTTP 401 hoặc 403). Nếu endpoint trả HTTP 200 thì test phải FAIL; không được đổi expected thành 200 hoặc bỏ qua lỗi để làm đẹp kết quả. Cần xác minh endpoint thực tế và phương thức HTTP trước khi kết luận, đồng thời thực hiện cleanup an toàn nếu test tạo dữ liệu.  Kết quả được ghi nhận: mỗi browser có 12 test, 6 PASS và 6 FAIL. PASS: ACL-D01, ACL-D02, ACL-D03, ACL-D10, ACL-D11, ACL-D12. FAIL: ACL-D04, ACL-D05, ACL-D06, ACL-D07, ACL-D08, ACL-D09. Các trường hợp FAIL nhận HTTP 200 trong khi expected là 401/403 hoặc không bị từ chối đối với request POST/DELETE.  Kết quả này là vấn đề cần ghi nhận về kiểm soát truy cập; không được sửa ứng dụng hoặc làm yếu assertion để test PASS. | INCOMPLETE | Kiểm thử phân quyền cần xác minh actual response so với expected access policy. ISTQB FL v4.0 §4.2–§4.3; việc giữ nguyên điều kiện từ chối truy cập giúp tránh che giấu lỗi bảo mật. | Em thực hiên chạy 12 test trên ba browser sau đó kiểm tra log, thực hiện kiểm tra thủ công lại trên trình duyệt web so sánh với kết quả playwright.   |
| **Artifact #6**Tools: Codex Time: 21:58, 09/12/2026 Prompt: “Kiểm tra kết quả chạy mới nhất của FR01, FR07 và FR12 trên Chromium, Firefox, WebKit; đối chiếu với bảng tổng hợp và chỉ ra chỗ nào chưa khớp.” |   FR01: 12 test case trên mỗi browser; 6 PASS và 6 FAIL. Bộ FAIL gồm REG-D01, REG-D03, REG-D04, REG-D05, REG-D09, REG-D11. Tổng ba browser: 36 lượt thực thi, 18 PASS và 18 FAIL.  FR07: 12 test case trên mỗi browser; 6 PASS và 6 FAIL. Bộ FAIL gồm CART-D04, CART-D05, CART-D06, CART-D08, CART-D12, CART-B04. Tổng ba browser: 36 lượt thực thi, 18 PASS và 18 FAIL.  FR12: 12 test case trên mỗi browser; 6 PASS và 6 FAIL. Bộ FAIL gồm ACL-D04, ACL-D05, ACL-D06, ACL-D07, ACL-D08, ACL-D09. Tổng ba browser: 36 lượt thực thi, 18 PASS và 18 FAIL.  Tổng cộng ba chức năng có 108 lượt thực thi, 54 PASS và 54 FAIL, nếu mỗi bộ 12 test đã chạy đầy đủ trên cả ba browser. Kết quả không cho thấy khác biệt giữa các browser trong các bộ log đã cung cấp. Cần phân biệt lỗi ứng dụng với lỗi script/assertion; không thể kết luận mọi FAIL đều là lỗi SUT nếu chưa xem Expected, Actual, URL, log và thao tác tương ứng.  Về HTML report, cần mở report trong trình duyệt để kiểm tra `Run by: 23120325` và timestamp. Việc tìm chuỗi trực tiếp trong HTML thô không đủ để kết luận metadata không tồn tại nếu report render nội dung qua cấu trúc khác. | INCOMPLETE | Kết quả test cần được tổng hợp chính xác và truy xuất được về log gốc. ISTQB FL v4.0 §5.1 về theo dõi và kiểm soát kiểm thử; không suy luận nguyên nhân lỗi vượt quá bằng chứng. | Em đã đối chiếu số liệu với log từng browser, xác nhận HTML report bằng giao diện và giữ nguyên các test FAIL. Cuối cùng thêm vào Git issue. |
| **Artifact #7**Tools: Codex Time: 21:31, 12/12/2026 Prompt: “Dựa vào kết quả đó hãy tạo file MainReport cho tôi.” |  AI đã tạo Main Report HW04, trình bày mục tiêu, phạm vi ba chức năng FR01/FR07/FR12, cách tổ chức automation, cấu hình chạy Chromium/Firefox/WebKit, kết quả kiểm thử, các lỗi quan sát được và phần Human Review.  Phần review AI được chỉnh theo yêu cầu ngắn gọn, cách viết giống báo cáo sinh viên. Các ý chính được giữ lại gồm: (1) CART-D11 cần chờ các dòng sản phẩm render đủ trước khi đọc subtotal; sinh viên bổ sung `toHaveCount(expectedRowCount)` và test PASS; (2) phải phân biệt lỗi ứng dụng với lỗi automation bằng cách so sánh Expected, Actual, URL và log; (3) metadata trong HTML report cần kiểm tra trên giao diện, vì tìm chuỗi trong file HTML thô chưa đủ kết luận; (4) screenshot phải thể hiện đúng bằng chứng cho từng GitHub Issue, không chỉ dựa vào overview.  Kết luận của phần review: AI giúp tiết kiệm thời gian tạo cấu trúc và nội dung ban đầu, nhưng kết quả vẫn cần được chạy, kiểm tra và chỉnh sửa bởi sinh viên. Không nên sử dụng output của AI một cách máy móc. | INCOMPLETE | Báo cáo phải phản ánh bằng chứng thực tế và thể hiện review của người thực hiện. ISTQB FL v4.0 §5.1; kết quả do công cụ tạo ra phải được xem xét trước khi dùng làm căn cứ kết luận. | Em đã chỉnh sửa rút gọn phần báo cáo lỗi của phần review AI, ngoài ra AI chỉ có tạo báo cáo những TC FAIL trong phần report mà không có mô tả chi tiết về các TC PASS, em đã bổ sung thêm 3 bảng TC đã PASS của từng FR một cách chi tiết và mô tả rõ ràng   |
## 4. Summary of AI Accuracy
Aggregate the verdicts from Section 3 and complete the table below.

| Metric | Count | Percentage |
| --- | --- | --- |
| Total AI-generated artifacts audited | 7 | 100% |
| VALID (correct, accepted as-is) | 0 | 0% |
| INVALID (wrong; rejected) | 0 | 0% |
| INCOMPLETE (acceptable after edits) | 7 | 100% |
## 5. Conclusion — When should AI be used (or not)?
Write 80–150 words describing patterns you observed. Where did AI shine? Where did AI fail? What is your recommendation for using AI in this kind of work in the future?

Trong quá trình làm bài, em nhận thấy AI hỗ trợ khá tốt trong việc tạo test case và viết các script Playwright. Nhờ có AI, em tiết kiệm được thời gian và có thể triển khai kiểm thử cho cả ba feature nhanh hơn. Tuy nhiên, kết quả do AI tạo ra không phải lúc nào cũng chính xác. Một số script cần chỉnh sửa lại, đặc biệt là test CART-D11 vì AI chưa xử lý tốt việc chờ giao diện cập nhật trước khi tính tổng giỏ hàng. Ngoài ra, AI cũng chưa thể tự xác định chính xác lỗi đến từ ứng dụng hay từ script kiểm thử. Do đó nên em đã cung cấp kết quả thực tế kiểm thử thủ công cho AI để AI có thể xác định được lỗi.

Cuối cùng, chúng ta nên sử dụng AI như một công cụ hỗ trợ trong quá trình kiểm thử, không nên phụ thuộc hoàn toàn vào kết quả AI tạo ra. Người thực hiện vẫn cần đọc lại code, chạy test trên nhiều trình duyệt và kiểm tra kết quả thực tế trước khi đưa ra kết luận cuối cùng.

## 6. Mandatory Disclosure (paste verbatim)
*"* The test cases, automation scripts, test datasets, and some parts of the report were initially generated with the assistance of Codex. I reviewed and modified the scripts to make them match the actual behavior of the application, especially the waiting mechanism in test CART-D11 to ensure that the cart was fully updated before calculating the total. I also reviewed the test results and adjusted test cases when necessary. The execution, PASS/FAIL verification, and identification of application defects were manually checked by me.The detailed AI Audit Report is attached as Appendix A. I confirm that I did not use AI to generate any artifact listed in the prohibited category*."*
## Signature


| Student name (printed): | LE MANH PHU |
| --- | --- |
| Student ID: | 23120325 |
| Class / Cohort: | # CQ2023/31
 |
| Course: | CS423 / CSC13003 – Software Testing |
| Instructor: | 

| HO TUAN THANH TRUONG PHUOC LOC TRAN THI BICH HANH |
| --- |
 |
| 

Date: | 

13/12/2026 |
| 

Signature: | 

PHU |
## References
Kharbach, M. (2026). AI Use Policy Templates for Higher Education. CC BY-NC-SA 4.0.

ISTQB Foundation Level Syllabus (latest version).

Hardman, P. (2025). A Post-AI Learning Taxonomy.

Fuster Rabella, M. (2025). OECD Education Working Paper No. 338.

Perkins, M., Roe, J., & Furze, L. (2025). AI Assessment Scale.

Anthropic (2025). Building reliable AI test agents — engineering blog.

DeepEval & Promptfoo documentation — testing frameworks for LLM systems.
