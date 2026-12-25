# 🐱 Cat Cursor — Biến con trỏ chuột thành chú mèo dễ thương

Tiện ích nhỏ gọn cho trình duyệt (**Chrome, Cốc Cốc, Microsoft Edge, Brave, Arc, Opera**) giúp biến con trỏ chuột trên mọi trang web thành một chú mèo hoạt hình siêu dễ thương:
- Chạy theo con trỏ chuột mượt mà
- Vồ tay khi bạn bấm chuột trái / chuột phải / chuột giữa
- Phản ứng khi cuộn trang, rung chuột và tự nằm ngủ khi bạn để yên chuột
- Chọn được **Mèo đen** hoặc **Mèo cam vằn**, chỉnh kích thước và bật/tắt nhanh bất kỳ lúc nào

---

## Phần 1: Hướng dẫn cài đặt chi tiết (chỉ mất 1 phút)

> **Lưu ý quan trọng trước khi cài:** Bạn cần **giải nén** file `.zip` thành **thư mục** trước, không chọn trực tiếp file `.zip` trong trình duyệt.

### Bước 1: Tải và giải nén file
1. Tải file **`cat-cursor-extension.zip`** về máy tính (từ người gửi hoặc bấm vào file `cat-cursor-extension.zip` ở danh sách phía trên -> bấm nút **Download raw file**).
2. Tìm file `cat-cursor-extension.zip` vừa tải về (thường nằm trong thư mục **Downloads / Tải về**).
3. **Giải nén file**:
   - **Trên Windows**: Bấm chuột phải vào file `cat-cursor-extension.zip` -> chọn **Extract All... (Giải nén tất cả...)** -> bấm **Extract (Giải nén)**. Bạn sẽ thấy một thư mục mới (ví dụ `cat-cursor-extension`) bên trong có các file `manifest.json`, `content.js`, `popup.html`...
   - **Trên MacBook (macOS)**: Nháy đúp (double-click) vào file `cat-cursor-extension.zip`. Máy sẽ tự tạo ra một thư mục đã giải nén ngay bên cạnh.

> **Mẹo nhỏ:** Sau khi giải nén xong, hãy giữ nguyên thư mục đó ở một nơi cố định (đừng xóa đi), vì trình duyệt sẽ đọc tiện ích trực tiếp từ thư mục này.

---

### Bước 2: Mở trang quản lý Tiện ích (Extensions)
Mở trình duyệt bạn đang dùng, gõ dòng tương ứng vào thanh địa chỉ rồi bấm **Enter**:
- **Google Chrome / Cốc Cốc**: `chrome://extensions`
- **Microsoft Edge**: `edge://extensions`
- **Brave**: `brave://extensions`

---

### Bước 3: Bật Chế độ dành cho nhà phát triển
- Nhìn lên **góc trên bên phải** màn hình (trên Edge thì nằm ở cột bên trái).
- Gạt công tắc **Chế độ dành cho nhà phát triển (Developer mode)** sang **Bật (màu xanh)**.

---

### Bước 4: Cài tiện ích vào trình duyệt
1. Ở **góc trên bên trái**, bấm nút **Tải tiện ích đã giải nén (Load unpacked)**.
2. Cửa sổ chọn thư mục hiện ra -> tìm và bấm chọn **thư mục đã giải nén** ở Bước 1 (thư mục chứa file `manifest.json`, **không chọn file `.zip`**).
3. Bấm **Select Folder / Chọn**.
4. Nếu thấy thẻ **Cat Cursor — Mèo đuổi chuột** xuất hiện trong danh sách tiện ích là bạn đã cài thành công! 🎉

---

### Bước 5: Mở một trang web để trải nghiệm
1. Mở một trang web bình thường bất kỳ (ví dụ `google.com`, `youtube.com`, `facebook.com`...).
2. Nếu là tab đã mở sẵn từ trước khi cài, hãy bấm **`F5`** (Windows) hoặc **`Cmd + R`** (Mac) để tải lại trang 1 lần.
3. Di chuyển chuột và tận hưởng chú mèo chạy theo chuột của bạn! 🐾

---

## Phần 2: Cách tuỳ chỉnh chú mèo

1. Nhìn lên **góc trên bên phải** thanh công cụ trình duyệt, bấm vào biểu tượng **mảnh ghép 🧩 (Tiện ích)** -> bấm vào **Cat Cursor** (bạn có thể bấm biểu tượng ghim 📌 để chú mèo luôn hiện sẵn trên thanh công cụ).
2. Trong bảng điều khiển hiện ra, bạn có thể:
   - **Công tắc góc trên bên phải**: Bật hoặc tắt nhanh chú mèo trên toàn bộ trình duyệt.
   - **Chọn mèo**: Đổi giữa **Mèo đen** và **Mèo cam vằn**.
   - **Kích thước**: Chọn **Nhỏ / Vừa / Lớn** theo ý thích.
   - **Ẩn con trỏ gốc**:
     - **Bật**: Dùng chú mèo thay hoàn toàn cho mũi tên chuột.
     - **Tắt**: Hiện cả mũi tên chuột bình thường lẫn chú mèo chạy theo bên cạnh (rất tiện nếu bạn cần bấm chính xác từng dòng chữ).
   - **Tắt riêng trên trang hiện tại**: Nếu đang dùng một trang đặc thù (như vẽ thiết kế, chơi game web, chỉnh ảnh...) mà muốn tạm ẩn mèo chỉ trên trang đó, bấm nút này — các trang khác vẫn có mèo bình thường.

---

## Phần 3: Giải đáp nhanh các lỗi hay gặp

### 1. Báo lỗi *"Không tải được tiện ích / Tệp kê khai bị thiếu"*
- **Nguyên nhân**: Bạn chọn nhầm file `.zip` hoặc chọn sai thư mục (chọn nhầm thư mục cha bên ngoài thay vì thư mục chứa `manifest.json`).
- **Cách sửa**: Hãy chắc chắn bạn đã **giải nén** file `.zip`, sau đó mở vào bên trong xem thư mục nào chứa file `manifest.json` thì chọn đúng thư mục đó.

### 2. Cài xong rồi nhưng không thấy mèo đâu
- **Kiểm tra 1**: Bạn có đang đứng ở trang `chrome://extensions`, **Tab mới (New Tab)** của Chrome, hoặc Cửa hàng Chrome trực tuyến không? Chrome mặc định **chặn mọi tiện ích** trên các trang nội bộ này. Hãy thử mở `google.com` hoặc `youtube.com` nhé!
- **Kiểm tra 2**: Với các tab đã mở sẵn trước khi cài, hãy bấm **F5 / Cmd + R** để tải lại trang 1 lần.
- **Kiểm tra 3**: Bấm vào icon chú mèo trên thanh công cụ, kiểm tra xem công tắc Bật/Tắt đang ở trạng thái **Bật** chưa.

### 3. Muốn gỡ bỏ tiện ích
1. Vào lại `chrome://extensions` (hoặc `edge://extensions`).
2. Tìm ô **Cat Cursor — Mèo đuổi chuột** -> bấm **Xoá (Remove)**.

---

## Phần 4: Dùng thử bản Web (không cần cài đặt)
Nếu chỉ muốn nghịch nhanh trên trình duyệt (có thêm cuộn len để mèo chơi, âm thanh mèo kêu và xem toàn bộ sprite animation):
- Tải cả repo về và nháy đúp mở file `index.html` bằng trình duyệt.
