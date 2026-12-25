# Bài 14 – Trang chuyên đề 6 Kỳ quan thiên nhiên Việt Nam

## Description

Trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên tiêu biểu của Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha). Danh sách thẻ nội dung được sinh động hoàn toàn bằng JavaScript từ mảng đối tượng dữ liệu kết hợp bố cục CSS Grid 3 cột × 2 hàng.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài dùng HTML5, CSS3, JavaScript thuần và ảnh lưu cục bộ. Cần trình duyệt hiện đại; Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex14/` trên trình duyệt, hoặc mở trực tiếp `ex14/index.html`.

## Usage

Mở `ex14/index.html` bằng trình duyệt hoặc chạy `npm start`. Trang tự động kết xuất 6 thẻ kỳ quan từ mảng dữ liệu trong `js/script.js` và hiển thị dưới dạng lưới 3 cột trên desktop.

## Features

- **Sinh thẻ động an toàn:** Dùng `document.createElement`, `textContent` và `DocumentFragment` để chèn đồng loạt 6 thẻ `<article class="wonder-card">` (không dùng `innerHTML`).
- **HTML ngữ nghĩa chuẩn:** Tách riêng `<header>` (banner) và `<main>` bên trong `.page-card`, cây tiêu đề liên tục `h1` → `h2`, ảnh có `alt`, `width`, `height`, `loading="lazy"` và `decoding="async"`.
- **Giao diện đúng đặc tả:** Tiêu đề nền `#2E7D32`, chữ `#FFEB3B`; đoạn dẫn nhập màu `#1B5E20` in nghiêng; lưới `repeat(3, 1fr)`, `gap: 18px`; ảnh cao `150px` (`object-fit: cover`) viền dưới `3px solid #2E7D32`, hiệu ứng nâng thẻ khi hover.
- **Responsive & Dark Mode:** Tự co từ 3 cột xuống 2 cột (`≤ 820px`) và 1 cột (`≤ 560px`), hỗ trợ `@media (prefers-color-scheme: dark)`.

## Project Structure

```text
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── preview.png
└── README.md
```

## Testing

- Mở trang thấy đủ 6 thẻ `<article class="wonder-card">` với thứ tự 1 → 6, tiêu đề `h2` và mô tả đúng nguyên văn.
- Toàn bộ 6 ảnh tải từ `images/` thành công, có `alt`, `width="640"`, `height="420"`, `loading="lazy"`, `decoding="async"`.
- Rê chuột vào từng thẻ thấy hiệu ứng nâng nhẹ và đổ bóng.
- Thu nhỏ màn hình qua `820px` và `560px`: lưới đổi sang 2 cột rồi 1 cột, không tràn ngang.
- Bật dark mode hệ điều hành: nền và thẻ đổi sang tông tối dễ đọc.

## Screenshots

![Giao diện trang 6 kỳ quan thiên nhiên Việt Nam](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
