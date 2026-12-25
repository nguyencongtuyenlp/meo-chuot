# Cat Cursor — Mèo đuổi chuột

Bản web tương tác và **Extension trình duyệt (Chrome / Edge / Brave / Cốc Cốc / Arc)** biến con trỏ chuột trên mọi trang web thành chú mèo hoạt hình chạy theo chuột, vồ khi click, phản ứng khi cuộn trang và nằm ngủ khi để yên.

## 1. Cài đặt Extension cho trình duyệt (dùng trên mọi trang web)

Hỗ trợ **Chrome, Microsoft Edge, Brave, Cốc Cốc, Arc, Opera**.

1. Tải repo này về máy (**Code -> Download ZIP** rồi giải nén) hoặc tải trực tiếp file `cat-cursor-extension.zip` và giải nén.
2. Mở trình duyệt và truy cập trang quản lý tiện ích:
   - Chrome / Cốc Cốc: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
3. Bật **Chế độ cho nhà phát triển (Developer mode)** ở góc trên bên phải.
4. Bấm **Tải tiện ích đã giải nén (Load unpacked)** và chọn thư mục `extension/` (hoặc thư mục vừa giải nén từ `cat-cursor-extension.zip`).
5. Mở bất kỳ trang web nào và di chuột — chú mèo sẽ xuất hiện ngay!

### Tuỳ chỉnh trong Popup Extension
Bấm vào icon chú mèo trên thanh công cụ trình duyệt để:
- **Bật / Tắt** nhanh toàn bộ extension
- **Chọn mèo**: Mèo đen hoặc Mèo cam vằn
- **Kích thước**: Nhỏ / Vừa / Lớn
- **Ẩn con trỏ gốc**: Bật để dùng chú mèo thay mũi tên chuột, hoặc tắt nếu muốn hiện cả mũi tên lẫn mèo
- **Tắt riêng theo trang web**: Tạm tắt trên 1 trang cụ thể (ví dụ Figma, game web...) mà không ảnh hưởng các tab khác

## 2. Chạy bản Web Playground

- Mở trực tiếp file `index.html` bằng trình duyệt (không cần cài thêm gì), hoặc
- Deploy thư mục gốc lên **Vercel / Netlify / GitHub Pages**.

## Cấu trúc thư mục

- `index.html`, `app.js`, `assetrs/` — Bản web playground đầy đủ (chế độ Play + Sprite sheet + cuộn len + âm thanh)
- `extension/` — Mã nguồn Chrome Extension Manifest V3
- `cat-cursor-extension.zip` — File đóng gói sẵn của thư mục `extension/` để gửi trực tiếp cho người khác
