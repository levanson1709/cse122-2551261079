# Bài 08 – Trang tin “Ai? Cái gì? Ở đâu?”

## Description

Trang tin tổng hợp nhiều chuyên mục bằng HTML và CSS thuần:

- Đầu trang `<header>` gồm `h1` “Ai? Cái gì? Ở đâu? …” màu xanh `#1668C1` và đường kẻ ngang `<hr>`.
- Bố cục `.bocuc` dùng CSS Grid 2 cột `210px 1fr`: cột trái là `<aside class="sidebar">` nền xanh nhạt `#F5FAFF` liệt kê 5 chuyên mục, cột phải là `<main>` chứa các bài viết.
- Thanh chuyên mục `<nav aria-label="Chuyên mục">` dùng liên kết neo nội trang (`#tinhyeu`, `#suckhoe`, `#dulich`, `#amthuc`, `#amnhac`) cuộn tới đúng `<section>` tương ứng; đã bổ sung chuyên mục “Du lịch” để đủ 5 liên kết hợp lệ.
- Mỗi chuyên mục có tiêu đề `h2` nền xanh chữ trắng; mỗi bài viết `article.baiviet` gồm `h3` tiêu đề màu xanh, đoạn tóm tắt và ảnh minh họa (140px, `height: 100px`, `object-fit: cover`, bo góc 7px, đầy đủ `alt`), ngăn cách bằng đường kẻ dưới.
- Có `<meta name="description">`, tiêu đề trang rõ ràng, CSS variables trong `:root`, `@media (max-width: 720px)` cho màn hình nhỏ (thanh chuyên mục nằm trên, liên kết dàn ngang, ảnh nhỏ lại) và `@media (prefers-color-scheme: dark)` cho dark mode.

## Installation

Không cần cài thư viện bên ngoài vì bài dùng HTML, CSS thuần và ảnh đi kèm trong thư mục `images/`. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex08/` trên trình duyệt, hoặc mở trực tiếp tệp `ex08/index.html`.

## Usage

Mở `ex08/index.html` bằng trình duyệt để xem trang tin. Bấm vào các chuyên mục ở cột trái để cuộn tới phần tương ứng. Trang không dùng JavaScript.

Cấu trúc thư mục:

```
ex08/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── Am_thuc.jpg
│   ├── Nhac_dan_ca.jpg
│   ├── Suc_khoe_03.jpg
│   ├── comtrua.jpg
│   ├── nhac_thieu_nhi.jpg
│   ├── nosmoke.jpg
│   ├── preview.png
│   └── traucau.jpg
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

- Mở trang thấy tiêu đề trang màu xanh, đường kẻ ngang; cột trái “CHUYÊN MỤC” nền xanh nhạt với 5 liên kết; cột phải là các chuyên mục với thanh tiêu đề `h2` nền xanh chữ trắng.
- Bấm từng liên kết “Tình yêu và gia đình”, “Sức khỏe”, “Du lịch”, “Ẩm thực”, “Âm nhạc”: trang cuộn tới đúng tiêu đề chuyên mục (mọi `href` đều trỏ tới `id` tồn tại).
- Mỗi bài viết có tiêu đề `h3`, đoạn tóm tắt và ảnh minh họa bên phải bo góc; toàn bộ ảnh tải thành công từ thư mục `images/`.
- Thu nhỏ cửa sổ dưới 720px: thanh chuyên mục nằm phía trên và dàn ngang, ảnh nhỏ còn 110px (cao 80px), không cuộn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền tối, thanh chuyên mục xám đậm, tiêu đề và liên kết xanh nhạt, `h2` nền xanh đậm.
- Kiểm tra DOM: có `<meta name="description">`, đúng một `h1` và một `<main>`, `<nav>` có `aria-label`, mọi `<img>` có `alt`, CSS có biến `:root`.

## Screenshots

![Giao diện trang tin Ai? Cái gì? Ở đâu?](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
