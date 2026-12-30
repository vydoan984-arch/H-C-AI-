# Kế hoạch: Mở rộng lộ trình học AI thành 9 chương

## Phạm vi

Trang chủ hiện có 5 bài. Thêm lộ trình 9 chương riêng biệt và liên kết mỗi chương đến nội dung học cụ thể, đồng thời tách bài thực hành văn phòng, học tập và kinh doanh thành các điểm đến dễ tìm. Giữ giao diện một trang và các tab hiện tại.

## Tệp

- `site-content.js`: khai báo danh sách 9 chương, mục tiêu và tab/anchor đích.
- `h_c_ai_c_ng_gia_nh.html`: render 9 thẻ chương và bổ sung anchor/đoạn kiểm chứng cần thiết; hỗ trợ mở tab rồi cuộn tới đúng phần.
- `tests/site.test.cjs`: xác nhận đủ 9 chương, tiêu đề/thứ tự/điểm đến hợp lệ và thao tác mở chương nhắm đúng nội dung.
- `THIET_KE_WEB_HOC_AI_CUNG_GIA_DINH.md`: ghi nhận cấu trúc được duyệt.

## Các bước

1. Thêm test cho danh sách chín chương, thứ tự, trường bắt buộc và anchor/tab đích; chạy để xác nhận test đỏ.
2. Khai báo nội dung 9 chương và helper điều hướng; chạy test để xác nhận xanh.
3. Thay lộ trình 5 thẻ trên trang chủ bằng lộ trình 9 chương, gắn anchor vào nội dung liên quan và bổ sung phần kiểm chứng; chạy toàn bộ kiểm tra hiện có.
4. Rà soát thay đổi, chạy `node --test`, `node --check site-content.js`, kiểm tra cú pháp script nội tuyến và `git diff --check`; ghi kết quả review.

## Hoàn tất và kiểm tra

- Đã xác nhận RED cho test dữ liệu chương trước khi thêm danh sách chương; sau đó hoàn thành giao diện và điều hướng theo GREEN.
- `node --test`: 27/27 pass.
- `node --check site-content.js` và `node --check tests/site.test.cjs`: pass.
- Đã kiểm tra cú pháp hai script nội tuyến HTML bằng `vm.Script`; `git diff --check` sạch.
- Review cuối: không còn finding cần xử lý.
