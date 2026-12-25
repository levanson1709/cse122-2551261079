# Bài 07 – Khuyến mãi dầu gội Double Rich

## Description

Trang thông tin chương trình khuyến mãi dầu gội Double Rich bằng HTML và CSS thuần:

- Thẻ `<article class="khung">` rộng tối đa 860px căn giữa, nền trắng, đổ bóng `0 12px 30px rgba(0,0,0,0.15)`.
- Phần `<header>` gồm `h1` “Công nghệ dầu gội dưỡng tóc mới” nền đỏ `#C8102E` chữ trắng căn giữa, và dải `.daiphu` “TỎA SÁNG CÙNG DOUBLE RICH” nền hồng nhạt `#FBE3E8` chữ đỏ.
- Phần `.bocuc` chia 2 cột đều nhau bằng CSS Grid (`minmax(0, 1fr)`), `line-height: 1.8`; cột trái có đường kẻ dọc phân cách.
- Danh sách lồng nhau: mục lớn `li.tieude` in đậm màu đỏ, có bullet `□` tạo bằng `::before`; danh sách con `list-style-type: disc`, chữ thường; các nhãn như “Giải khuyến khích:” được in đậm bằng `<span>`.
- Ảnh sản phẩm `images/2.jpg` nằm bên phải cột phải (`float: right`, 150×180px), có `alt`; đã sửa lỗi chính tả “phiếu trúng thưởng”, “dấu bưu điện”.
- Có `<meta name="description">`, tiêu đề trang rõ ràng, CSS variables trong `:root`, `@media (max-width: 640px)` cho màn hình nhỏ (chuyển 1 cột, đường kẻ chuyển thành ngang) và `@media (prefers-color-scheme: dark)` cho dark mode.

## Installation

Không cần cài thư viện bên ngoài vì bài dùng HTML, CSS thuần và ảnh đi kèm trong thư mục `images/`. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex07/` trên trình duyệt, hoặc mở trực tiếp tệp `ex07/index.html`.

## Usage

Mở `ex07/index.html` bằng trình duyệt để xem chương trình khuyến mãi. Trang chỉ gồm nội dung tĩnh, không có JavaScript hay thao tác người dùng.

Cấu trúc thư mục:

```
ex07/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1.jpg
│   ├── 2.jpg
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

- Mở trang thấy khung nội dung căn giữa; tiêu đề đỏ chữ trắng, dải phụ nền hồng chữ đỏ.
- Hai cột nội dung ngăn nhau bằng đường kẻ dọc; các mục lớn in đậm màu đỏ có ký hiệu `□` phía trước, danh sách con thụt lề với bullet tròn.
- Ảnh chai dầu gội Double Rich nằm bên phải phần “Sản phẩm khuyến mãi”, chữ chảy quanh ảnh.
- Nội dung hiển thị đúng chính tả “phiếu trúng thưởng”, “dấu bưu điện”.
- Thu nhỏ cửa sổ dưới 640px: hai cột xếp thành 1 cột, đường kẻ chuyển thành ngang, tiêu đề nhỏ hơn, không cuộn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền tối, khung xám đậm chữ sáng, tiêu đề đỏ sẫm, dải phụ hồng sẫm.
- Kiểm tra DOM: có `<meta name="description">`, đúng một `h1`, đúng một `<main>`, `<img>` có `alt`.

## Screenshots

![Giao diện trang khuyến mãi dầu gội Double Rich](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
