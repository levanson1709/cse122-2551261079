# Bài 03 – Bài viết “Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới”

## Description

Trang bài viết giới thiệu Vịnh Hạ Long bằng HTML và CSS thuần:

- Nền trang gradient xanh da trời `#7ec8e3 → #0a5c8a`; thẻ `<article class="baiviet">` nền trắng trong mờ, rộng 700px, bo góc 10px, đổ bóng đậm, căn giữa cả chiều ngang và chiều dọc.
- Tiêu đề `h1` màu xanh đậm `#0b3d5c`.
- Đoạn `.sapo` nền xanh đậm `#0b3d5c`, chữ trắng in nghiêng, bo góc 6px.
- Ảnh minh họa lưu cục bộ tại `images/vinh-ha-long.jpg` (không còn phụ thuộc URL ngoài), `float: right`, rộng 200px, bo góc 8px, có `alt`.
- Hai đoạn `.thanbai` có hiệu ứng chữ cái đầu lớn (drop cap) bằng `::first-letter`, chữ căn đều hai bên; thẻ `<link>` CSS được đặt đúng trong `<head>`.
- Có `<meta name="description">`, tiêu đề trang rõ ràng, CSS variables trong `:root`, `@media (max-width: 720px)` cho màn hình nhỏ (ảnh bỏ float, nằm giữa phía trên) và `@media (prefers-color-scheme: dark)` cho dark mode.

## Installation

Không cần cài thư viện bên ngoài vì bài dùng HTML, CSS thuần và ảnh đi kèm trong thư mục `images/`. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex03/` trên trình duyệt, hoặc mở trực tiếp tệp `ex03/index.html`.

## Usage

Mở `ex03/index.html` bằng trình duyệt để đọc bài viết. Trang chỉ gồm nội dung tĩnh, không có JavaScript hay thao tác người dùng.

Cấu trúc thư mục:

```
ex03/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── vinh-ha-long.jpg
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

- Mở trang thấy nền gradient xanh, thẻ bài viết trắng căn giữa cả ngang lẫn dọc; tiêu đề xanh đậm, đoạn sapo nền xanh chữ trắng nghiêng.
- Hai đoạn thân bài có chữ cái đầu “V” và “H” phóng to màu xanh đậm; ảnh nằm bên phải và chữ chảy quanh ảnh.
- Ảnh tải thành công từ đường dẫn nội bộ `images/vinh-ha-long.jpg`; không có yêu cầu mạng ra ngoài.
- Thu nhỏ cửa sổ dưới 720px: thẻ co theo chiều ngang, ảnh bỏ float và căn giữa phía trên, không xuất hiện thanh cuộn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền gradient chuyển xanh tối, thẻ bài viết tối, chữ và tiêu đề chuyển tông sáng dễ đọc.
- Kiểm tra DOM: thẻ `<link rel="stylesheet">` nằm trong `<head>`, có `<meta name="description">`, đúng một `h1`, `<img>` có `alt`, `width`, `height`, không còn URL ảnh ngoài.

## Screenshots

![Giao diện bài viết Vịnh Hạ Long](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
