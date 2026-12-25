# Bài 13 – Đồng hồ số điện tử thời gian thực

## Description

Ứng dụng đồng hồ số LED hiển thị thời gian thực theo định dạng `hh:mm:ss` bằng bộ ảnh GIF LED (`00.gif`–`09.gif`, `haicham.gif`), tự cập nhật mỗi giây với `setInterval` và hiển thị lời chào theo khung giờ hệ thống.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài dùng HTML, CSS, JavaScript thuần và bộ ảnh GIF cục bộ. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex13/` trên trình duyệt, hoặc mở trực tiếp `ex13/index.html`.

## Usage

Mở trực tiếp `ex13/index.html` bằng trình duyệt hoặc chạy static server (`npm start`). Đồng hồ tự chạy ngay khi tải trang và cập nhật mỗi giây theo giờ máy tính.

## Features

- **Hiển thị giờ LED `hh:mm:ss`:** Khung đồng hồ `.digital-clock#dong-ho` nền đen `#000000`, bo góc 8px, ghép 8 ảnh GIF (`40×52`, hiển thị cao `52px`) với `decoding="async"`.
- **Tách chữ số chính xác:** Dùng `Math.floor(n / 10)` và `n % 10` ánh xạ sang `images/00.gif` – `images/09.gif`.
- **Dấu hai chấm nhấp nháy:** Ẩn ở giây lẻ bằng class `colon is-hidden` (`visibility: hidden`), tránh nhảy bố cục.
- **Lời chào theo giờ hệ thống:** Hộp `.greeting#loi-chao` nền trắng `#FFFFFF`, chữ đỏ `#C62828`, in nghiêng, cỡ `22px` (“Chào buổi sáng!” < 12h, “Chào buổi chiều!” 12h–17h, “Chào buổi tối!” ≥ 18h).
- **Accessibility, Responsive & Dark Mode:** `role="timer"` cùng `aria-label` cập nhật mỗi giây, `aria-live="polite"`, thu nhỏ hợp lý dưới 420px và hỗ trợ `@media (prefers-color-scheme: dark)`.

## Project Structure

```text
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
└── README.md
```

## Testing

- Mở trang thấy 8 ảnh GIF (6 chữ số + 2 dấu hai chấm) hiển thị đúng giờ hệ thống dạng `hh:mm:ss`.
- Quan sát 3–4 giây: giây tăng đều; dấu hai chấm hiện ở giây chẵn, ẩn ở giây lẻ (`colon is-hidden`).
- Khi phút hoặc giây chuyển từ `09` sang `10`, hai ảnh chữ số chuyển đúng từ `00.gif` + `09.gif` sang `01.gif` + `00.gif`.
- `aria-label` của `#dong-ho` cập nhật đúng `Đồng hồ điện tử hh:mm:ss`.
- Lời chào hiển thị đúng khung giờ hệ thống; dưới 420px không tràn ngang; bật dark mode vẫn giữ độ tương phản rõ.

## Screenshots

![Giao diện đồng hồ số điện tử thời gian thực](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
