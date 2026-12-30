# Web học AI cùng gia đình Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mở rộng website học AI hiện tại để người mới biết cách dùng trang, học qua việc thật trong lĩnh vực văn phòng/học tập/kinh doanh, và tự đánh giá giới hạn của AI lẫn công cụ mới.

**Architecture:** Tiếp tục dùng trang HTML tĩnh hiện có, điều hướng tab và JavaScript nội tuyến. Nội dung bài tập, prompt, nhóm công cụ và checklist được chuẩn bị sẵn trong trang; không gọi dịch vụ AI, không cần backend, tài khoản hay dependency mới. Tiến độ (nếu triển khai) chỉ lưu trong trình duyệt.

**Tech Stack:** HTML, CSS hiện có, JavaScript trình duyệt hiện có; không thêm framework hoặc backend.

**Spec:** `THIET_KE_WEB_HOC_AI_CUNG_GIA_DINH.md`

## Global Constraints

- “Giao diện tiếng Việt, ưu tiên điện thoại, chữ dễ đọc, điều hướng rõ và mỗi màn hình tập trung một việc.”
- “Không thu thập dữ liệu người học trong phiên bản đầu.”
- “Bài tập tương tác chạy trong trang bằng kịch bản chuẩn bị sẵn, không gọi mô hình AI và không cần tài khoản.”
- “Nội dung công cụ thay đổi theo thời gian phải có nguồn và ngày kiểm tra; tránh khẳng định giá, tính năng hay mức an toàn chưa xác minh.”
- Không thêm backend, tài khoản, đồng bộ tiến độ hoặc phụ thuộc build mới.

## Review Focus

- Màn hình hẹp và phóng to chữ: điều hướng, thẻ bài học và quiz vẫn đọc được và không tràn ngang.
- Dùng bàn phím: tab, nút, bộ lọc và tương tác bài tập có thể truy cập và hiển thị trạng thái tập trung.
- JavaScript bị tắt hoặc clipboard API không khả dụng: nội dung bài và prompt mẫu vẫn đọc được, có cách sao chép thủ công.
- Nội dung công cụ đổi hoặc đường dẫn chính thức không còn đúng: thẻ ghi ngày kiểm tra/nguồn, hoặc bỏ chi tiết chưa xác minh.
- Người học nhập nội dung rỗng, dùng ký tự đặc biệt hoặc thử bấm lặp: bài tập không lỗi và không hiển thị nội dung nhập như HTML thực thi.

---

### Task 1: Hướng dẫn sử dụng và lộ trình theo mục tiêu

**Files:**
- Modify: `h_c_ai_c_ng_gia_nh.html`

**Interfaces:**
- Giữ cơ chế điều hướng tab `switchTab(tabId)` và các section hiện có.
- Thêm một vùng hướng dẫn nhìn thấy từ trang đầu và liên kết đến tab/section hiện có hoặc mới.

- [ ] **Step 1: Chỉnh trang đầu để giới thiệu cách sử dụng web**

Đặt hướng dẫn dễ thấy trước hoặc cạnh lộ trình: cách bắt đầu, chọn lĩnh vực, mở bài, thử prompt, kiểm chứng kết quả. Thêm nút “Tôi mới bắt đầu” dẫn đến bài đầu tiên.

- [ ] **Step 2: Tổ chức lộ trình theo ba mục tiêu**

Tạo điểm vào riêng cho Văn phòng, Học tập và Kinh doanh. Mỗi điểm vào dẫn đến các bài thực hành liên quan; các bài nền tảng được dùng chung. Giữ lối tra cứu tự do và lộ trình hiện có.

- [ ] **Step 3: Mở trang trong trình duyệt và kiểm tra điều hướng**

Kiểm tra nút bắt đầu, ba lĩnh vực, điều hướng tab, nút quay lại/tiếp tục và liên kết từ hướng dẫn. Xác nhận không có nút trỏ tới tab không tồn tại.

---

### Task 2: Bài tập tương tác và prompt thực hành

**Files:**
- Modify: `h_c_ai_c_ng_gia_nh.html`

**Interfaces:**
- Dùng cơ chế hiển thị prompt và thông báo sao chép hiện có nếu phù hợp.
- Bài tập dùng dữ liệu tình huống tĩnh; không gửi nội dung nhập ra khỏi trình duyệt.

- [ ] **Step 1: Thêm bài tập sửa yêu cầu AI theo ba bối cảnh**

Với mỗi lĩnh vực, đưa ra yêu cầu ban đầu còn mơ hồ, cho người học thêm mục tiêu/ngữ cảnh/định dạng mong muốn và xem một ví dụ phản hồi chuẩn bị sẵn. Nêu điểm nào làm yêu cầu rõ hơn.

- [ ] **Step 2: Thêm bài tập đọc và đánh giá câu trả lời**

Cho người học xem một câu trả lời mẫu có ít nhất một điểm cần kiểm tra, hỏi họ nhận ra điều gì, sau đó giải thích cách xác minh hoặc yêu cầu AI làm rõ. Không chấm sự đồng thuận với một quan điểm; tập trung vào bước kiểm chứng.

- [ ] **Step 3: Kiểm tra tương tác trong trình duyệt**

Thử nhập rỗng, ký tự HTML, nội dung dài vừa phải, thao tác lặp và sao chép prompt. Xác nhận dữ liệu không chạy như markup/script và không cần mạng gọi AI.

---

### Task 3: Bản đồ nhóm AI, la bàn đánh giá công cụ và thẻ giới hạn

**Files:**
- Modify: `h_c_ai_c_ng_gia_nh.html`
- Modify: `c_m_nang_ki_n_th_c_h_c_ai_cho_gia_nh.md`

**Interfaces:**
- Cẩm nang công cụ và bản đồ nhóm AI là nội dung tĩnh, không cần API.
- Mỗi thông tin dễ lỗi thời phải có nguồn và ngày kiểm tra.

- [ ] **Step 1: Thêm bản đồ nhóm AI theo tác vụ**

Giải thích ngắn gọn các nhóm văn bản, hình ảnh, âm thanh, video, tìm kiếm, lập trình và tự động hóa/agent; nêu việc phù hợp, điểm khác nhau và việc một sản phẩm có thể thuộc nhiều nhóm.

- [ ] **Step 2: Thêm la bàn checklist đánh giá công cụ mới**

Đưa các câu hỏi: công cụ giải quyết việc gì, cần dữ liệu gì, kết quả kiểm tra ra sao, giới hạn/chi phí/truy cập thế nào, và có cách đơn giản hơn không. Dùng cùng nội dung ở trang HTML và cẩm nang Markdown.

- [ ] **Step 3: Bổ sung thẻ giới hạn và kiểm chứng cho các bài thực hành**

Mỗi bài thực hành có một lỗi/giới hạn có thể gặp, dấu hiệu nhận biết và cách kiểm tra phù hợp. Thêm nhắc bảo vệ dữ liệu nhạy cảm ngay tại điểm người học chuẩn bị sao chép prompt.

- [ ] **Step 4: Rà soát ví dụ công cụ và nguồn**

Chỉ giữ tên, khả năng, giá hoặc điều kiện truy cập đã kiểm tra được; ghi URL nguồn chính thức và ngày kiểm tra. Nếu không xác minh được một chi tiết, diễn đạt theo nhóm chức năng thay vì khẳng định về sản phẩm.

- [ ] **Step 5: Đối chiếu nội dung HTML và Markdown**

Mở cả hai tài liệu, xác nhận nhóm AI, checklist và nguyên tắc giới hạn/kiểm chứng nhất quán, dễ hiểu cho người mới.

---

### Task 4: Kiểm tra khả năng dùng trên điện thoại và hoàn thiện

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
- Ba lĩnh vực ứng dụng: Tasks 1–2.
- Bài tập tương tác không gọi AI: Task 2.
- Bản đồ nhóm AI và đánh giá công cụ mới: Task 3.
- Giới hạn, kiểm chứng và riêng tư: Tasks 2–3.
- Hỗ trợ điện thoại và bàn phím: Task 4.
- Không thêm kiểm thử tự động hay dependency mới; kiểm tra bằng luồng trình duyệt thủ công trên trang tĩnh hiện có.
