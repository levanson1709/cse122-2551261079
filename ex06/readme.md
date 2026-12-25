# Bài 06 – Các món ngon Hà Nội

## Description

Trang giới thiệu 8 món ngon Hà Nội bằng HTML và CSS thuần:

- Nền trang màu kem `#FAF3E0`; tiêu đề `h1` “Các món ngon Hà Nội” màu cam `#E65100` căn giữa.
- Khối `.bocuc` dùng CSS Grid 2 cột `220px 1fr`, khoảng cách 24px: cột trái là ảnh minh họa `images/1.jpg` (có `alt`), cột phải là bảng danh sách món ăn.
- Bảng gồm `<thead>` hai cột “STT” và “Tên món ăn” nền cam `#E65100` chữ trắng; 8 dòng `<tbody>` đánh số từ 1 đến 8; cột số thứ tự căn giữa, cột tên món ăn căn trái; các dòng chẵn nền `#FDF8EF`, đường kẻ dưới màu `#E0D6C2`.
- Có `<meta name="description">`, tiêu đề trang rõ ràng, CSS variables trong `:root`, `@media (max-width: 640px)` cho màn hình nhỏ (bố cục 1 cột, ảnh nhỏ lại, cỡ chữ bảng giảm) và `@media (prefers-color-scheme: dark)` cho dark mode.

## Installation

Không cần cài thư viện bên ngoài vì bài dùng HTML, CSS thuần và ảnh đi kèm trong thư mục `images/`. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex06/` trên trình duyệt, hoặc mở trực tiếp tệp `ex06/index.html`.

## Usage

Mở `ex06/index.html` bằng trình duyệt để xem danh sách món ăn. Trang chỉ gồm nội dung tĩnh, không có JavaScript hay thao tác người dùng.

Cấu trúc thư mục:

```
ex06/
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

- Mở trang thấy tiêu đề cam căn giữa; bên trái là ảnh minh họa, bên phải là bảng 2 cột nền trắng có đổ bóng.
- Hàng tiêu đề bảng nền cam chữ trắng; đủ 8 món từ “Bánh cuốn Thanh Trì” đến “Vịt quay Lạng Sơn”; các dòng chẵn nền kem nhạt, số thứ tự căn giữa.
- Thu nhỏ cửa sổ dưới 640px: ảnh và bảng xếp thành 1 cột, ảnh thu còn 180px, chữ bảng nhỏ hơn, không cuộn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền tối, bảng nền xám đậm chữ sáng, tiêu đề và hàng đầu bảng màu cam sẫm.
- Kiểm tra DOM: có `<meta name="description">`, đúng một `h1`, đúng một `<main>`, bảng có `<thead>` và `<tbody>`, `<img>` có `alt`.

## Screenshots

![Giao diện trang Các món ngon Hà Nội](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
