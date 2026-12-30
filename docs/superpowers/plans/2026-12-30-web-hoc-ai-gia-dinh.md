# Web học AI cùng gia đình Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mở rộng website học AI hiện tại để người mới biết cách dùng trang, hiểu AI tạo đầu ra ra sao, học qua việc thật trong lĩnh vực văn phòng/học tập/kinh doanh, và tự đánh giá giới hạn của AI lẫn công cụ mới.

**Architecture:** Tiếp tục dùng trang HTML tĩnh hiện có và điều hướng tab. `site-content.js` dùng IIFE kiểu classic script: gán `window.AiLearningContent` trong trình duyệt và `module.exports` trong Node.js. HTML nạp tệp này bằng `<script src="site-content.js"></script>` trước script nội tuyến hiện tại để vẫn mở trực tiếp từ ổ đĩa được. Hàm chọn/lọc nội dung là hàm thuần trong object này; trình bày vẫn ở HTML/script nội tuyến. Không gọi dịch vụ AI, không cần backend, tài khoản hoặc thư viện bên thứ ba.

**Tech Stack:** HTML, CSS hiện có, JavaScript trình duyệt, Node.js tích hợp sẵn `node:test`; không thêm framework, thư viện test hoặc backend.

**Spec:** `THIET_KE_WEB_HOC_AI_CUNG_GIA_DINH.md`

## Global Constraints

- “Giao diện tiếng Việt, ưu tiên điện thoại, chữ dễ đọc, điều hướng rõ và mỗi màn hình tập trung một việc.”
- “Không thu thập dữ liệu người học trong phiên bản đầu.”
- “Bài tập tương tác chạy trong trang bằng kịch bản chuẩn bị sẵn, không gọi mô hình AI và không cần tài khoản.”
- “Nội dung công cụ thay đổi theo thời gian phải có nguồn và ngày kiểm tra; tránh khẳng định giá, tính năng hay mức an toàn chưa xác minh.”
- Giữ và cải thiện nội dung gia đình, văn phòng, học tập, an toàn, deepfake, prompt mẫu và quiz hiện có; không thay bằng một khóa học trắng.
- Giải thích riêng sự khác nhau giữa AI, mô hình AI, ứng dụng AI và nhóm năng lực/tác vụ.
- Không dùng tỷ lệ hoặc khẳng định tuyệt đối về khả năng AI nếu không có căn cứ đáng tin cậy.
- Không thêm backend, tài khoản, đồng bộ tiến độ hoặc phụ thuộc build mới.
- Mỗi hành vi/nội dung mới tuân theo TDD: thêm test trước, chạy thấy fail đúng lý do, triển khai tối thiểu, chạy lại thấy pass.
- Node.js chỉ cần cho test khi phát triển; website vẫn là tệp tĩnh, không cần Node để người nhà sử dụng.
- `site-content.js` xuất `learningPaths`, `terms`, `lessons`, `aiGroups`, `practiceScenarios`, `toolChecklist`, `filterPrompts(category, items)` và `getTrackLessons(trackId)`; object giống nhau được dùng qua `window.AiLearningContent` và Node `require`.
- Test tự động bao phủ dữ liệu/hàm thuần và hợp đồng cấu trúc HTML (ID bắt buộc, link hợp lệ, `<details>`/checkbox). Kiểm tra trình duyệt thủ công bao phủ điều khiển HTML gốc, bố cục, zoom, thứ tự focus bàn phím và clipboard fallback; không thêm hành vi UI bằng JavaScript nếu chưa có test tự động.

## Review Focus

- Màn hình hẹp và phóng to chữ: điều hướng, thẻ bài học và quiz vẫn đọc được và không tràn ngang.
- Dùng bàn phím: tab, nút, bộ lọc và tương tác bài tập có thể truy cập và hiển thị trạng thái tập trung.
- JavaScript bị tắt hoặc clipboard API không khả dụng: nội dung bài và prompt mẫu vẫn đọc được, có cách sao chép thủ công.
- Nội dung công cụ đổi hoặc đường dẫn chính thức không còn đúng: thẻ ghi ngày kiểm tra/nguồn, hoặc bỏ chi tiết chưa xác minh.
- Người mới hiểu phép so sánh “trợ lý” theo nghĩa đen: bài giải thích nêu rõ mô hình không suy nghĩ như người và có thể tạo câu trả lời trôi chảy nhưng sai.
- Người học nhập nội dung rỗng, dùng ký tự đặc biệt hoặc thử bấm lặp: bài tập không lỗi và không hiển thị nội dung nhập như HTML thực thi.

---

### Task 1: Hướng dẫn sử dụng và lộ trình theo mục tiêu

**Files:**
- Modify: `h_c_ai_c_ng_gia_nh.html`
- Create: `site-content.js`
- Create: `tests/site.test.cjs`

**Interfaces:**
- Giữ cơ chế điều hướng tab `switchTab(tabId)` và các section hiện có.
- Thêm một vùng hướng dẫn nhìn thấy từ trang đầu và liên kết đến tab/section hiện có hoặc mới.
- `tests/site.test.cjs` reads the HTML and checks stable IDs, link targets and required native controls; it tests `site-content.js` via `require('../site-content.js')`.
- During the first RED run, guard the `require` with `fs.existsSync` and assert that the export exists; the test must fail by assertion, not by a module-loader error.

- [ ] **Step 1: Viết test cho hướng dẫn đầu trang và ba lối vào mục tiêu**

Trong `tests/site.test.cjs`, dùng `node:test`/`node:assert` kiểm tra trang có vùng hướng dẫn, nút bắt đầu, ba `<details data-track="office|study|business">`, và các link trong đó trỏ tới ID tồn tại. Kiểm tra script `site-content.js` đứng trước script nội tuyến; `require('../site-content.js')` trả về ba lộ trình cùng helper chọn bài.

- [ ] **Step 2: Chạy test để xác nhận RED**

Run: `node --test tests/site.test.cjs`
Expected: FAIL vì các vùng hướng dẫn và lối vào mới chưa tồn tại.

- [ ] **Step 3: Chỉnh trang đầu để giới thiệu cách sử dụng web**

Đặt hướng dẫn dễ thấy trước hoặc cạnh lộ trình: cách bắt đầu, chọn lĩnh vực, mở bài, thử prompt, kiểm chứng kết quả. Thêm nút “Tôi mới bắt đầu” dẫn đến bài đầu tiên.

- [ ] **Step 4: Tạo và nạp dữ liệu lộ trình dùng chung**

Tạo `site-content.js` bằng IIFE classic script; trong trình duyệt gán object vào `window.AiLearningContent`, trong Node gán cùng object vào `module.exports`. Nạp file bằng `<script src="site-content.js"></script>` trước script nội tuyến hiện có. `learningPaths` có `office`, `study`, `business`; `getTrackLessons(trackId)` trả về bài của lộ trình đó.

- [ ] **Step 5: Tổ chức lộ trình theo ba mục tiêu**

Tạo `<details>` riêng cho Văn phòng, Học tập và Kinh doanh. Mỗi phần dẫn đến bài thực hành liên quan; các bài nền tảng được dùng chung. Giữ lối tra cứu tự do và lộ trình hiện có.

- [ ] **Step 6: Chạy lại test để xác nhận GREEN**

Run: `node --test tests/site.test.cjs`
Expected: PASS cho hướng dẫn và ba lối vào mục tiêu.

- [ ] **Step 7: Mở trang trong trình duyệt và kiểm tra điều hướng**

Kiểm tra nút bắt đầu, ba lĩnh vực, điều hướng tab, nút quay lại/tiếp tục và liên kết từ hướng dẫn. Xác nhận không có nút trỏ tới tab không tồn tại.

---

### Task 2: Bài học AI hoạt động thế nào và phân biệt các khái niệm

**Files:**
- Modify: `h_c_ai_c_ng_gia_nh.html`
- Modify: `c_m_nang_ki_n_th_c_h_c_ai_cho_gia_nh.md`
- Modify: `site-content.js`
- Modify: `tests/site.test.cjs`

**Interfaces:**
- Dùng ngôn ngữ đời thường và ví dụ đang có trong cẩm nang.
- Phân biệt AI (lĩnh vực/hệ thống), mô hình (thành phần tạo dự đoán/đầu ra), ứng dụng (sản phẩm người dùng mở) và nhóm năng lực (việc có thể làm).
- `site-content.js` is loaded before the inline HTML script and exports the shared object through `window.AiLearningContent` in browser and `module.exports` in Node.
- Tests import `site-content.js` with `require`; the page loads it as a classic script, preserving direct-file use.

- [ ] **Step 1: Viết test thất bại cho bài học, bốn khái niệm và câu khẳng định cần sửa**

Trong `tests/site.test.cjs`, kiểm tra dữ liệu có thuật ngữ AI, mô hình, ứng dụng, nhóm năng lực; bài học giải thích đầu vào/đầu ra và khả năng sai. Kiểm tra HTML/Markdown không còn khẳng định “chất lượng câu trả lời phụ thuộc 80% vào cách bạn hỏi” hoặc “AI không biết thông tin cá nhân của bạn”. Test phải fail trước khi nội dung mới được thêm/sửa.

- [ ] **Step 2: Chạy test để xác nhận RED**

Run: `node --test tests/site.test.cjs`
Expected: FAIL vì dữ liệu và bài học mới chưa tồn tại.

- [ ] **Step 3: Thêm bài học ngắn về cách mô hình AI tạo câu trả lời**

Giải thích dữ liệu và học mẫu ở mức khái quát, đầu vào/ngữ cảnh, sinh đầu ra và vì sao đầu ra có thể sai hoặc bịa. Không mô tả mô hình như người hiểu hoặc suy nghĩ có ý thức.

- [ ] **Step 4: Thêm sơ đồ/ẩn dụ phân biệt AI, mô hình, ứng dụng và nhóm năng lực**

Dùng một ví dụ nhất quán, dễ hiểu để người học thấy một ứng dụng có thể dùng nhiều mô hình/năng lực, và tên sản phẩm không đồng nghĩa với một loại AI duy nhất.

- [ ] **Step 5: Rà soát câu chữ cũ trong HTML và Markdown**

Sửa các khẳng định tuyệt đối hoặc tỷ lệ không có căn cứ (ví dụ “80%”, “luôn”, “biết/không biết dữ liệu cá nhân”) thành diễn đạt chính xác, thận trọng, không gây cảm giác AI luôn đúng hoặc luôn an toàn.

- [ ] **Step 6: Chạy test để xác nhận GREEN**

Run: `node --test tests/site.test.cjs`
Expected: PASS cho dữ liệu khái niệm và bài học AI.

- [ ] **Step 7: Kiểm tra người mới có thể phân biệt bốn khái niệm**

Đọc bài ở màn hình điện thoại; xác nhận ví dụ đủ để giải thích AI, mô hình, ứng dụng và nhóm năng lực bằng lời của họ.

---

### Task 3: Bài tập tương tác và prompt thực hành

**Files:**
- Modify: `h_c_ai_c_ng_gia_nh.html`
- Modify: `site-content.js`
- Modify: `tests/site.test.cjs`

**Interfaces:**
- Dùng cơ chế hiển thị prompt và thông báo sao chép hiện có nếu phù hợp.
- Bài tập dùng dữ liệu tình huống tĩnh; không gửi nội dung nhập ra khỏi trình duyệt.
- Use native `<details>/<summary>` for reveal/feedback so the exercise interaction does not require new custom JavaScript state; test the required markup contract and scenario/helper data.

- [ ] **Step 1: Viết test thất bại cho ba tình huống luyện tập**

Kiểm tra dữ liệu có một tình huống văn phòng, học tập và kinh doanh; mỗi tình huống có yêu cầu ban đầu, mục tiêu cải thiện và phản hồi mẫu. Test phải fail vì thiếu nội dung.

- [ ] **Step 2: Chạy test để xác nhận RED**

Run: `node --test tests/site.test.cjs`
Expected: FAIL vì chưa có đủ tình huống luyện tập.

- [ ] **Step 3: Thêm bài tập sửa yêu cầu AI theo ba bối cảnh**

Với mỗi lĩnh vực, đưa ra yêu cầu ban đầu còn mơ hồ, cho người học thêm mục tiêu/ngữ cảnh/định dạng mong muốn và xem một ví dụ phản hồi chuẩn bị sẵn. Nêu điểm nào làm yêu cầu rõ hơn.

- [ ] **Step 4: Thêm bài tập đọc và đánh giá câu trả lời**

Cho người học xem một câu trả lời mẫu có ít nhất một điểm cần kiểm tra, hỏi họ nhận ra điều gì, sau đó giải thích cách xác minh hoặc yêu cầu AI làm rõ. Không chấm sự đồng thuận với một quan điểm; tập trung vào bước kiểm chứng.

- [ ] **Step 5: Chạy test để xác nhận GREEN**

Run: `node --test tests/site.test.cjs`
Expected: PASS cho tình huống và phản hồi mẫu.

- [ ] **Step 6: Kiểm tra native interaction và dữ liệu nhập trong trình duyệt**

Thử nhập rỗng, ký tự HTML, nội dung dài vừa phải, thao tác lặp và sao chép prompt. Xác nhận dữ liệu không chạy như markup/script và không cần mạng gọi AI.

---

### Task 4: Bản đồ nhóm AI, la bàn đánh giá công cụ và thẻ giới hạn

**Files:**
- Modify: `h_c_ai_c_ng_gia_nh.html`
- Modify: `c_m_nang_ki_n_th_c_h_c_ai_cho_gia_nh.md`
- Modify: `site-content.js`
- Modify: `tests/site.test.cjs`

**Interfaces:**
- Cẩm nang công cụ và bản đồ nhóm AI là nội dung tĩnh, không cần API.
- Mỗi thông tin dễ lỗi thời phải có nguồn và ngày kiểm tra.

- [ ] **Step 1: Viết test thất bại cho nhóm AI và la bàn công cụ**

Kiểm tra dữ liệu có các nhóm AI, giới hạn của từng nhóm và checklist về việc cần làm, dữ liệu, kiểm chứng, chi phí/truy cập, lựa chọn khác. Test phải fail trước khi dữ liệu được thêm.

- [ ] **Step 2: Chạy test để xác nhận RED**

Run: `node --test tests/site.test.cjs`
Expected: FAIL vì bản đồ nhóm và checklist chưa có đủ.

- [ ] **Step 3: Thêm bản đồ nhóm AI theo tác vụ**

Giải thích ngắn gọn các nhóm văn bản, hình ảnh, âm thanh, video, tìm kiếm, lập trình và tự động hóa/agent; nêu việc phù hợp, điểm khác nhau và việc một sản phẩm có thể thuộc nhiều nhóm.

- [ ] **Step 4: Thêm la bàn checklist đánh giá công cụ mới**

Đưa các câu hỏi: công cụ giải quyết việc gì, cần dữ liệu gì, kết quả kiểm tra ra sao, giới hạn/chi phí/truy cập thế nào, và có cách đơn giản hơn không. Dùng cùng nội dung ở trang HTML và cẩm nang Markdown.

- [ ] **Step 5: Bổ sung thẻ giới hạn và kiểm chứng cho các bài thực hành**

Mỗi bài thực hành có một lỗi/giới hạn có thể gặp, dấu hiệu nhận biết và cách kiểm tra phù hợp. Thêm nhắc bảo vệ dữ liệu nhạy cảm ngay tại điểm người học chuẩn bị sao chép prompt.

- [ ] **Step 6: Rà soát ví dụ công cụ và nguồn**

Chỉ giữ tên, khả năng, giá hoặc điều kiện truy cập đã kiểm tra được; ghi URL nguồn chính thức và ngày kiểm tra. Nếu không xác minh được một chi tiết, diễn đạt theo nhóm chức năng thay vì khẳng định về sản phẩm.

- [ ] **Step 7: Chạy test để xác nhận GREEN và đối chiếu nội dung**

Run: `node --test tests/site.test.cjs`
Expected: PASS cho lộ trình, bài tập, nhóm AI, checklist và giới hạn.

Mở cả HTML và Markdown, xác nhận nội dung nhất quán và dễ hiểu cho người mới.

- [ ] **Step 8: Đối chiếu ví dụ công cụ và nguồn trong trình duyệt**

Mở từng liên kết công cụ; xác nhận tuyên bố có nguồn và ngày kiểm tra.

---

### Task 5: Kiểm tra khả năng dùng trên điện thoại và hoàn thiện

**Files:**
- Modify: `h_c_ai_c_ng_gia_nh.html`

- [ ] **Step 1: Kiểm tra các luồng chính ở kích thước điện thoại và desktop**

Mở trang ở cửa sổ hẹp và rộng. Đi qua hướng dẫn, từng lộ trình, bài tập tương tác, la bàn công cụ, prompt mẫu và quiz. Sửa bố cục gây tràn ngang hoặc khiến nội dung/chức năng khó tìm.

- [ ] **Step 2: Kiểm tra điều hướng bằng bàn phím và nhãn điều khiển**

Dùng Tab/Shift+Tab/Enter/Space qua các nút và điều khiển mới. Bảo đảm thứ tự hợp lý, focus nhìn thấy được, tên nút rõ nghĩa và nội dung trạng thái được thông báo phù hợp.

- [ ] **Step 3: Kiểm tra chế độ không có clipboard và lỗi JavaScript**

Thử sao chép thủ công khi clipboard không dùng được; mở DevTools và xác nhận không có lỗi JavaScript khi vào từng tab, lọc prompt, làm bài tập và làm lại quiz.

## Plan Self-Review

- Hướng dẫn đầu trang và bắt đầu cho người mới: Task 1.
- Ba lĩnh vực ứng dụng và nội dung nền tảng về AI: Tasks 1–2.
- Bài tập tương tác không gọi AI: Task 3.
- Bản đồ nhóm AI và đánh giá công cụ mới: Task 4.
- Giới hạn, kiểm chứng và riêng tư: Tasks 2–4.
- Hỗ trợ điện thoại và bàn phím: Task 5.
- Kiểm thử tự động dùng Node.js tích hợp sẵn, không thêm package/dependency; rà responsive và keyboard bằng luồng trình duyệt thủ công.
- UI interactions use native HTML controls or tested pure functions; manual verification is limited to browser-native controls, presentation/layout, focus order, zoom, and existing clipboard behavior.
