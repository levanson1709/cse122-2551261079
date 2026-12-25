# Bài 04 – Đà Nẵng: Thành phố đáng sống

## Description

Trang giới thiệu thành phố Đà Nẵng bằng HTML và CSS thuần:

- Nội dung đặt trong `<main>` rộng 60% căn giữa trang.
- Phần đầu `.head` gồm `h1` “ĐÀ NẴNG” và `h2` “THÀNH PHỐ ĐÁNG SỐNG” màu xanh `#1565C0`, căn giữa.
- Ảnh minh họa `images/1.jpg` rộng 100%, cao 280px (`object-fit: cover`), bo góc 8px, có `alt` mô tả thành phố về đêm.
- Hai đoạn `.noidung` cỡ chữ 18px, `line-height: 2`, có chữ cái đầu lớn màu đỏ `#C62828` bằng `::first-letter`; các cụm từ khoá được in đậm bằng `<span>`.
- Dòng chú thích ảnh `.tieude` căn phải, nền xanh `#1565C0`, chữ trắng.
- Đã bỏ khai báo `font-size` không hợp lệ trong `.head`; có `<meta name="description">`, tiêu đề trang rõ ràng, CSS variables trong `:root`, `@media (max-width: 720px)` cho màn hình nhỏ (nội dung co theo bề ngang, ảnh và chữ giảm kích thước) và `@media (prefers-color-scheme: dark)` cho dark mode.

## Installation

Không cần cài thư viện bên ngoài vì bài dùng HTML, CSS thuần và ảnh đi kèm trong thư mục `images/`. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex04/` trên trình duyệt, hoặc mở trực tiếp tệp `ex04/index.html`.

## Usage

Mở `ex04/index.html` bằng trình duyệt để xem bài giới thiệu. Trang chỉ gồm nội dung tĩnh, không có JavaScript hay thao tác người dùng.

Cấu trúc thư mục:

```
ex04/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1.jpg
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

- Mở trang thấy nội dung rộng 60% căn giữa; tiêu đề “ĐÀ NẴNG / THÀNH PHỐ ĐÁNG SỐNG” màu xanh căn giữa; ảnh thành phố về đêm bo góc.
- Hai đoạn văn có chữ cái đầu “Đ” và “M” lớn màu đỏ; cụm “Bà Nà Hills”, “bán đảo Sơn Trà” in đậm; dòng chú thích “Cầu Rồng – biểu tượng sông Hàn” căn phải trên nền xanh chữ trắng.
- Thu nhỏ cửa sổ dưới 720px: nội dung co theo bề ngang, ảnh thấp lại, chữ nhỏ hơn, không cuộn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền tối, chữ sáng, tiêu đề xanh nhạt, chữ cái đầu chuyển đỏ nhạt.
- Kiểm tra DOM: có `<meta name="description">`, đúng một `h1`, đúng một `<main>`, `<img>` có `alt`, không có ảnh ngoài.

## Screenshots

![Giao diện giới thiệu Đà Nẵng](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
