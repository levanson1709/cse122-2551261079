# Bài 09 – Trang Hồ sơ cá nhân trực tuyến (CV Online)

## Description

Trang CV cá nhân 2 cột của sinh viên **Nguyễn Văn An** (TLU – K67), xây dựng bằng HTML5 ngữ nghĩa và CSS thuần:

- Cột trái (`aside.cot-trai`): nền chuyển sắc `#1565C0 → #0d3f7a`, avatar chữ viết tắt **NA** vẽ hoàn toàn bằng CSS (hình tròn 110px), họ tên, chức danh và thông tin liên hệ.
- Cột phải (`div.cot-phai`): các mục Giới thiệu, Kỹ năng (chip bo tròn `border-radius: 999px`), Học vấn và Liên kết.
- Không dùng ảnh ngoài; bố cục `display: grid` với `grid-template-columns: 280px 1fr`.
- Có `<meta name="description">`, cây tiêu đề liên tục `h1 → h2` (4 mục bên phải đều dùng `h2`), CSS variables cho bảng màu, responsive dưới 720px chuyển thành 1 cột và hỗ trợ dark mode bằng `@media (prefers-color-scheme: dark)`.
- Các liên kết ngoài (GitHub, Portfolio, Facebook, LinkedIn) dùng `target="_blank"` kèm `rel="noopener noreferrer"`, không còn liên kết giữ chỗ `href="#"`.

## Installation

Không cần cài thêm thư viện vì bài dùng HTML và CSS thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex09/` trên trình duyệt. Cách nhanh khác là mở trực tiếp `ex09/index.html` trong trình duyệt.

## Usage

Mở trực tiếp `ex09/index.html` bằng trình duyệt, hoặc chạy một static server bất kỳ (ví dụ `npx serve ex09`).

Cấu trúc thư mục:

```
ex09/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

- Mở trang thấy đủ 2 cột: cột trái nền xanh gradient, avatar tròn chữ **NA**, họ tên **Nguyễn Văn An**, 4 dòng liên hệ.
- Cột phải có đủ 4 mục Giới thiệu, Kỹ năng, Học vấn, Liên kết; 5 chip kỹ năng bo tròn đúng kiểu `border-radius: 999px`.
- Các liên kết `mailto:`, `tel:`, GitHub và 3 link Portfolio/Facebook/LinkedIn nhận focus bằng phím Tab, có outline rõ ràng; không có liên kết nào dùng `href="#"`, các link ngoài mở tab mới với `rel="noopener noreferrer"`.
- Thu nhỏ cửa sổ dưới 720px: bố cục chuyển thành 1 cột, cột trái nằm trên cột phải, không tràn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền trang và cột phải chuyển tông tối, chữ và liên kết vẫn đọc rõ.
- Kiểm tra HTML không lỗi cấu trúc: chỉ một thẻ `main`, `article.the-cv` chứa `aside.cot-trai` và `div.cot-phai`; có `<meta name="description">`; các mục bên phải là `h2` (không nhảy bậc từ `h1` xuống `h3`).

## Screenshots

![Giao diện trang hồ sơ cá nhân trực tuyến](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
