# Đổi code Delta Force

## Hướng dẫn cài đặt lên Chrome

### Cách 1: Tải file ZIP từ GitHub

1. Bấm nút **Code** → chọn **Download ZIP**.
2. Giải nén file `.zip` ra một thư mục cố định trên máy (ví dụ: `D:\delta-force-redeem-extension`).
   - Lưu ý: Không xóa thư mục này sau khi cài vì Chrome sẽ chạy trực tiếp từ đó.
3. Mở trình duyệt **Chrome** (hoặc Edge / Cốc Cốc / Brave), nhập vào thanh địa chỉ:

```text
chrome://extensions
```

4. Bật công tắc **Chế độ dành cho nhà phát triển (Developer mode)** ở góc trên bên phải.
5. Bấm nút **Tải tiện ích đã giải nén (Load unpacked)** ở góc trên bên trái.
6. Chọn thư mục vừa giải nén (thư mục có chứa file `manifest.json`) → bấm **Select Folder**.

### Cách 2: Clone bằng Git

1. Chạy lệnh sau để tải mã nguồn về máy:

```bash
git clone https://github.com/thtun0709/delta-force-redeem-extension.git
```

2. Thực hiện các bước từ **3 → 6** ở **Cách 1** và chọn thư mục `delta-force-redeem-extension` vừa clone.
