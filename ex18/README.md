# Bài 18 – Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Description

Trang bài viết ẩm thực “Bông điên điển – Món ngon mùa nước nổi” sử dụng HTML5 và CSS3 thuần (không dùng JavaScript). Giao diện kết hợp bố cục CSS Grid 2 cột (nội dung + ảnh minh họa), chữ cái đầu phóng lớn (drop cap) và hộp phụ “Hương vị miền Nam” chia 2 cột bằng CSS Multi-column Layout.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài dùng HTML5, CSS3 thuần và ảnh lưu cục bộ. Cần trình duyệt hiện đại; Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex18/` trên trình duyệt, hoặc mở trực tiếp `ex18/index.html`.

## Usage

Mở `ex18/index.html` trên trình duyệt hoặc chạy static server (`npm start`). Trang tự thích ứng bố cục 2 cột trên desktop và xếp chồng 1 cột trên thiết bị nhỏ.

## Features

- **Tiêu đề 2 dòng chuẩn ngữ nghĩa:** `<h1>Bông điên điển<span>Món ngon mùa nước nổi</span></h1>` màu `#E65100`, giữ cây heading liên tục `h1` → `h2`.
- **Bố cục CSS Grid 2 cột & Drop Cap:** `.article-layout` chia `2fr 1fr`, `gap: 24px`; chữ đầu đoạn 1 phóng lớn `3rem` màu `#E65100`; ảnh `images/Diendien.jpg` đúng tên đề bài, tỷ lệ chuẩn `800×600` với `decoding="async"`.
- **Hộp phụ đa cột:** `<aside class="specialty-box">` viền `2px solid #2E7D32`, nền `#f4fbf4`, danh sách 7 món đặc sản chia 2 cột (`columns: 2`, `break-inside: avoid`).
- **CSS sạch, Responsive & Dark Mode:** Class 100% tiếng Anh (`.post`, `.article-layout`, `.left-column`, `.article-image`, `.specialty-box`), tự thu về 1 cột dưới `640px` và `420px`, hỗ trợ `@media (prefers-color-scheme: dark)`.

## Project Structure

```text
ex18/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── Diendien.jpg
│   └── preview.png
└── README.md
```

## Testing

- Ảnh `images/Diendien.jpg` tải thành công, khớp tỷ lệ `800×600`, không méo và có `alt="Bông điên điển"`.
- Đoạn văn đúng nguyên văn đề bài (gồm cụm “dĩa dưa chua giòn”), chữ `M` đầu đoạn 1 phóng to màu `#E65100`.
- Hộp “Hương vị miền Nam” hiển thị đủ 7 món chia 2 cột (4 trái / 3 phải), không bị tách dòng giữa một mục.
- Thu nhỏ màn hình dưới `640px` và `420px`: bố cục và danh sách xếp gọn về 1 cột; bật dark mode vẫn giữ độ tương phản tốt.

## Screenshots

![Giao diện bài viết Bông điên điển](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
