# Bài 05 – Công ty Hoa tươi Nhân Ái

## Description

Trang giới thiệu công ty hoa tươi bằng HTML và CSS thuần:

- Khối `<main class="bocuc">` dùng CSS Grid 2 cột `220px 1fr`, khoảng cách 24px, căn giữa màn hình bằng flexbox.
- Cột trái là ảnh bó hoa hồng `images/1.jpg` phủ kín khung (`object-fit: cover`), có `alt`.
- Cột phải gồm `h1` “Công ty Hoa tươi Nhân Ái” màu hồng đậm `#C2185B` căn giữa; hai mục `h2.nhanmuc` nền hồng nhạt `#FFC0CB`; danh sách `.dsvuong` (bullet vuông) cho phần giới thiệu và `.dstron` (bullet tròn rỗng) cho phần liên hệ.
- Dòng bản quyền `<footer>` gạch chân, chữ xanh, căn giữa; đã sửa ký hiệu bản quyền thành `© Copyright`.
- Thẻ `<link>` CSS được đặt đúng trong `<head>`; có `<meta name="description">`, tiêu đề trang rõ ràng, CSS variables trong `:root`, `@media (max-width: 600px)` cho màn hình nhỏ (chuyển thành 1 cột, ảnh nằm trên) và `@media (prefers-color-scheme: dark)` cho dark mode.

## Installation

Không cần cài thư viện bên ngoài vì bài dùng HTML, CSS thuần và ảnh đi kèm trong thư mục `images/`. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex05/` trên trình duyệt, hoặc mở trực tiếp tệp `ex05/index.html`.

## Usage

Mở `ex05/index.html` bằng trình duyệt để xem trang giới thiệu. Trang chỉ gồm nội dung tĩnh, không có JavaScript hay thao tác người dùng.

Cấu trúc thư mục:

```
ex05/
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

- Mở trang thấy bố cục 2 cột căn giữa: ảnh bó hoa bên trái, nội dung công ty bên phải.
- Tiêu đề hồng đậm; hai nhãn “1.Giới thiệu” và “2.Liên hệ” nền hồng nhạt; danh sách giới thiệu dùng bullet vuông, danh sách liên hệ dùng bullet tròn rỗng.
- Dòng cuối “© Copyright: Công ty Hoa tươi Nhân Ái” gạch chân, chữ xanh, căn giữa.
- Thu nhỏ cửa sổ dưới 600px: bố cục chuyển thành 1 cột, ảnh nằm trên cao 220px, tiêu đề giảm còn 24px, không cuộn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền tối, nội dung chữ sáng, tiêu đề hồng sáng hơn, nhãn mục nền hồng sẫm.
- Kiểm tra DOM: thẻ `<link rel="stylesheet">` nằm trong `<head>`, có `<meta name="description">`, đúng một `h1`, đúng một `<main>`, `<img>` có `alt`.

## Screenshots

![Giao diện trang Công ty Hoa tươi Nhân Ái](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
