# Bài 01 – Trang thơ “Bốn mùa”

## Description

Trang web tĩnh hiển thị bài thơ “Bốn mùa” bằng HTML và CSS thuần, không dùng ảnh ngoài hay thư viện bên ngoài:

- Khối nội dung `<main class="continer">` (giữ nguyên tên class theo đề) rộng tối đa 640px, nền vàng nhạt `#FFFDE7`, viền `1px solid #9E9E9E`, padding 24px, căn giữa màn hình bằng flexbox.
- Tiêu đề `h1` “BỐN MÙA” màu đỏ `#D40000` trên nền hồng nhạt `#FFD9E6`, in đậm, căn giữa.
- Ba khổ thơ đặt trong các khối `.blue` (xanh `#0033CC`) và `.red` (đỏ `#D40000`), chữ in đậm in nghiêng, `line-height: 1.7`; các câu thơ ngắt dòng bằng `<br>`, giữa các khổ có đường kẻ ngang `<hr>` màu xanh dương rộng 352px.
- Có `<meta name="description">`, CSS variables khai báo trong `:root`, `@media (max-width: 600px)` cho màn hình nhỏ và `@media (prefers-color-scheme: dark)` cho dark mode.

## Installation

Không cần cài thư viện bên ngoài vì bài dùng HTML và CSS thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex01/` trên trình duyệt, hoặc mở trực tiếp tệp `ex01/index.html`.

## Usage

Mở `ex01/index.html` bằng trình duyệt để xem bài thơ. Trang chỉ gồm nội dung tĩnh, không có JavaScript hay thao tác người dùng.

Cấu trúc thư mục:

```
ex01/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

- Mở trang thấy khung thơ nền vàng nhạt viền xám căn giữa màn hình; tiêu đề “BỐN MÙA” màu đỏ trên dải hồng nhạt.
- Khổ thơ 1 và 3 màu xanh `#0033CC`, khổ 2 màu đỏ `#D40000`, chữ in đậm in nghiêng; hai đường kẻ ngang màu xanh giữa các khổ.
- Thu nhỏ cửa sổ dưới 600px: khung co theo chiều ngang, padding và cỡ tiêu đề giảm, không xuất hiện thanh cuộn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền trang, khung thơ đổi sang tông tối, chữ xanh/đỏ chuyển tông sáng, vẫn rõ ràng.
- Kiểm tra DOM: có `<meta name="description">`, đúng một `h1`, đúng một `<main>`, không có ảnh hay tài nguyên ngoài, CSS có CSS variables trong `:root`.

## Screenshots

![Giao diện trang thơ Bốn mùa](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
