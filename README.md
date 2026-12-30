# Học AI Cùng Gia Đình

Website học AI bằng tiếng Việt, gồm 9 chương từ khái niệm, cách chọn công cụ và viết yêu cầu đến ứng dụng văn phòng, học tập, kinh doanh, kiểm chứng và an toàn. Có phần hỏi Gemini để thực hành.

## Chạy trên máy cá nhân

Yêu cầu Node.js 22.9 trở lên.

1. Tạo khóa mới trong [Google AI Studio](https://aistudio.google.com/app/apikey). Nếu bạn đã từng gửi khóa qua chat, hãy thu hồi khóa đó và tạo khóa mới.
2. Sao chép `.env.example` thành `.env.local`.
3. Mở `.env.local` trên máy và thay giá trị mẫu bằng khóa mới. Không chia sẻ tệp này và không đưa khóa vào mã nguồn.
4. Chạy:

   ```sh
   npm start
   ```

5. Mở http://127.0.0.1:4173.

GitHub Pages phục vụ bản tĩnh của bài học. Phần Gemini cần máy chủ Node local theo hướng dẫn bên trên vì Pages không chạy endpoint API. Khóa chỉ được gửi từ máy chủ local tới Gemini, không nhúng trong trang. Không nhập dữ liệu nhạy cảm vào phần thực hành. Máy chủ local chỉ lắng nghe trên máy bạn; GitHub lưu mã nguồn, chưa chạy API công khai.

## Kiểm tra

```sh
npm test
```

Test API dùng phản hồi giả lập và không cần khóa thật.
