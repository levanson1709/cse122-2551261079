# Bài 13 – Đồng hồ số điện tử thời gian thực

## Description

Trang đồng hồ số LED chạy theo giờ hệ thống và tự cập nhật mỗi giây bằng JavaScript thuần:

- Khung đồng hồ `.dong-ho#dong-ho` nền đen `#000000`, bo góc 8px, hiển thị 6 chữ số theo định dạng `hh:mm:ss` ghép từ 8 ảnh GIF: 6 ảnh số trong `images/00.gif` – `images/09.gif` và 2 ảnh dấu hai chấm `images/haicham.gif`.
- Mỗi chữ số được tách hàng chục bằng `Math.floor(n / 10)` và hàng đơn vị bằng `n % 10` để ánh xạ tới đúng tệp ảnh `00.gif` – `09.gif`.
- Hai dấu hai chấm nhấp nháy theo giây: hiển thị ở giây chẵn, ẩn ở giây lẻ.
- Hàm `capNhat()` chạy ngay khi tải trang và lặp lại mỗi giây nhờ `setInterval(capNhat, 1000)`.
- Hộp lời chào `.chao#loi-chao` nền trắng, chữ đỏ `#C62828`, in nghiêng, cỡ 22px: “Chào buổi sáng!” trước 12h, “Chào buổi chiều!” từ 12h đến 17h, “Chào buổi tối!” từ 18h.
- Giao diện responsive dưới 420px; ảnh chữ số có `alt=""` và đồng hồ có `aria-label` cập nhật theo giờ thực.

## Usage

Mở trực tiếp `ex13/index.html` bằng trình duyệt hoặc chạy static server (ví dụ `npx serve ex13`). Đồng hồ tự chạy theo giờ máy, không cần bấm nút.

Cấu trúc thư mục:

```
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 00.gif
│   ├── ...
│   ├── 09.gif
│   ├── haicham.gif
│   └── preview.png
└── readme.md
```

## Screenshots

![Giao diện đồng hồ số điện tử thời gian thực](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
