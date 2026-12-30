# Kế hoạch: Kết nối Gemini local và đưa dự án lên GitHub

## Quyết định

- Người dùng chọn Gemini API.
- Hiện tại chỉ tải mã nguồn lên GitHub; chưa triển khai máy chủ công khai.
- Chạy demo qua máy chủ Node trên `127.0.0.1`; API key đọc từ biến môi trường hoặc `.env.local`, tệp này bị Git ignore.
- Dùng REST `generateContent` từ máy chủ; model mặc định cấu hình bằng `GEMINI_MODEL`.
- Kho GitHub đích: `vydoan984-arch/H-C-AI-`; kho đang công khai và trống.
- Trang HTML hiện được người dùng đặt tên `WEB HOC VE AI.html`; giữ nguyên tên này.

## Tệp dự kiến

- `WEB HOC VE AI.html`: menu 9 chương nhất quán; khu vực hỏi Gemini.
- `server.mjs`: phục vụ trang local và endpoint `/api/chat`, xác thực đầu vào, giới hạn kích thước, không lưu lịch sử, bind loopback.
- `package.json`: lệnh chạy và test.
- `.gitignore`, `.env.example`, `README.md`: giữ bí mật và hướng dẫn chạy.
- `tests/server.test.cjs`, `tests/site.test.cjs`: kiểm tra API bằng fetch giả lập và giao diện/điều hướng.
- `site-content.js`, `THIET_KE_WEB_HOC_AI_CUNG_GIA_DINH.md`: giữ nội dung và thiết kế đồng bộ.

## Thứ tự

1. Viết test route cho thiếu key, input lỗi, thành công và lỗi Gemini; chạy test đỏ.
2. Viết server Node built-in và chạy test xanh.
3. Viết test giao diện cho menu đủ 9 chương và Gemini form; chạy đỏ.
4. Cập nhật menu, điều hướng bàn phím, form và fetch UI; chạy toàn bộ test.
5. Thêm README, mẫu env, ignore rules; xác minh không có key trong tệp được track.
6. Commit thay đổi, thêm remote, đẩy dự án lên `main` của repo đã xác nhận, rồi mở repo để kiểm tra.

## Kiểm tra

- `node --test`
- `node --check server.mjs`, `site-content.js`, `tests/site.test.cjs`
- `git diff --check`
- Test API dùng fetch giả lập; không gửi request thật khi chưa có key.
