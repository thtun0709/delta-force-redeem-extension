# Delta Force – Trạm Đổi Mã (Auto Redeem Extension)

Tiện ích mở rộng cho trình duyệt **Google Chrome / Edge / Cốc Cốc / Brave** (Manifest V3), hỗ trợ nhập danh sách giftcode tự động trên trang đổi quà chính thức của **Delta Force Garena** (`https://redeem.df.garena.sg/`).

> **Lưu ý:** Đây là tiện ích cộng đồng (*Community Utility*), không trực thuộc hay liên kết với Garena. Mọi dữ liệu (kho code, lịch sử, cài đặt) đều lưu cục bộ trên trình duyệt của từng máy bằng `chrome.storage.local`.

---

## Tính năng chính

* **Giao diện Trạm Đổi Mã nổi (Shadow DOM):** Nút mở nhanh `DELTA FORCE / MỞ TRẠM REDEEM` ở góc dưới bên phải trang đổi quà, không xung đột giao diện web gốc.
* **Nhận diện đăng nhập tự động:** Kiểm tra trực tiếp trạng thái đăng nhập Garena (`.state.state-after.show`) để hiển thị *Garena đã kết nối* hoặc *Chưa đăng nhập Garena*.
* **Đổi giftcode hàng loạt:**
  * Dán nhiều mã cùng lúc (mỗi dòng 1 mã hoặc cách nhau bằng dấu phẩy).
  * Tự động lọc mã trùng và tùy chọn bỏ qua mã đã đổi thành công trong lịch sử.
  * Tùy chỉnh thời gian nghỉ giữa mỗi mã (mặc định `1.5 giây/mã`).
  * Theo dõi tiến độ trực tiếp (`X / Y code`, thanh tiến độ phân đoạn, bộ đếm *Thành công / Thất bại / Còn lại* và *Nhật ký xử lý*).
  * Tự động đọc phản hồi và tự đóng popup kết quả trên trang.
* **Kho code (Code Vault):** Lưu trữ danh sách mã trên máy, phân biệt trạng thái *Chưa dùng / Đã đổi*, 1-click đẩy toàn bộ mã chưa dùng sang tab **Đổi mã**.
* **Lịch sử & Xuất báo cáo:** Lưu lại lịch sử các lượt đổi, hỗ trợ **Sao chép mã thành công** và **Xuất file CSV**.
* **Song ngữ VI / EN:** Chuyển đổi nhanh tiếng Việt và tiếng Anh ngay trên thanh tiêu đề.

---

## Cấu trúc thư mục

```text
delta-force-redeem-extension/
├── manifest.json          # Cấu hình Chrome Extension (Manifest V3)
├── content.js             # Giao diện Trạm Đổi Mã & bộ xử lý tự động nhập giftcode
├── network-hook.js        # Lắng nghe thụ động phản hồi mạng từ trang đổi quà
├── popup.html             # Giao diện popup khi bấm biểu tượng extension
├── popup.js               # Logic popup trên thanh công cụ trình duyệt
├── icons/                 # Biểu tượng extension (16px, 48px, 128px)
├── HUONG_DAN_CAI_DAT.txt  # Hướng dẫn cài đặt nhanh dạng văn bản
└── README.md              # Tài liệu hướng dẫn
```

---

## Hướng dẫn cài đặt lên Chrome (dành cho từng máy)

### Cách 1: Tải file ZIP từ GitHub
1. Bấm nút xanh **Code** $\rightarrow$ chọn **Download ZIP** (hoặc dùng file `delta-force-redeem-extension.zip` được chia sẻ).
2. **Giải nén** file `.zip` ra một thư mục cố định trên máy (ví dụ: `D:\delta-force-redeem-extension`).  
   *(Không xóa thư mục này sau khi cài vì Chrome chạy trực tiếp từ đó).*
3. Mở Chrome, nhập vào thanh địa chỉ:
   ```text
   chrome://extensions
   ```
4. Bật công tắc **Chế độ dành cho nhà phát triển (Developer mode)** ở góc trên bên phải.
5. Bấm nút **Tải tiện ích đã giải nén (Load unpacked)** ở góc trên bên trái.
6. Chọn thư mục vừa giải nén (thư mục có chứa file `manifest.json`) $\rightarrow$ bấm **Select Folder**.

### Cách 2: Clone bằng Git
```bash
git clone https://github.com/thtun0709/delta-force-redeem-extension.git
```
Sau đó thực hiện các bước 3 $\rightarrow$ 6 như Cách 1 và chọn thư mục `delta-force-redeem-extension` vừa clone.

---

## Cách sử dụng

1. Truy cập trang đổi giftcode Delta Force Garena:  
   `https://redeem.df.garena.sg/vi/cdkgarena.html`
2. **Đăng nhập** tài khoản Garena trên trang.
3. Bấm nút **DELTA FORCE / MỞ TRẠM REDEEM** ở góc dưới bên phải màn hình (hoặc bấm vào biểu tượng tiện ích trên thanh công cụ Chrome).
4. Dán danh sách giftcode vào ô nhập (mỗi dòng 1 mã) $\rightarrow$ bấm **Bắt đầu đổi mã**.
5. Khi hoàn tất, bạn có thể bấm **Sao chép mã thành công** hoặc **Xuất CSV** để lưu báo cáo.
