# Bài 19 – Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## Description

Trang giới thiệu địa danh Mũi Né (Bình Thuận) xây dựng bằng HTML5 và CSS3 thuần (không dùng JavaScript). Giao diện gồm bố cục 2 cột (ảnh đồi cát bên trái, tiêu đề đổ bóng và khung nội dung viền nét đứt bên phải) với các cụm địa danh nổi bật được nhấn màu đỏ đậm theo đúng đặc tả đề bài.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài dùng HTML5, CSS3 thuần và ảnh lưu cục bộ. Cần trình duyệt hiện đại; Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex19/` trên trình duyệt, hoặc mở trực tiếp `ex19/index.html`.

## Usage

Mở `ex19/index.html` trên trình duyệt hoặc chạy static server (`npm start`). Trang hiển thị bố cục 2 cột trên màn hình rộng và tự xếp 1 cột trên thiết bị di động.

## Features

- **Bố cục CSS Grid 2 cột:** `.article-card` rộng tối đa `880px`, chia `300px 1fr`, `gap: 28px`; ảnh `images/muine.jpg` (`300×400`, `decoding="async"`) bo góc `8px` và đổ bóng mềm.
- **Typography & nhấn mạnh chuẩn đề:** Tiêu đề `<h1>` màu `#C9A227`, cỡ `28px`, hiệu ứng `text-shadow`; hộp `.content-box` viền `2px dashed #E07B00`, padding `20px`; chỉ nhấn đỏ đậm `.highlight-red` (`#C62828`) đúng 2 địa danh “Phan Thiết” (lần đầu) và “Hòn Rơm”.
- **CSS sạch, Responsive & Dark Mode:** Tên class 100% tiếng Anh (`.article-card`, `.hero-image`, `.right-column`, `.content-box`, `.highlight-red`), responsive tại `760px` và `420px`, hỗ trợ `@media (prefers-color-scheme: dark)`.

## Project Structure

```text
ex19/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── muine.jpg
│   └── preview.png
└── README.md
```

## Testing

- Ảnh `images/muine.jpg` hiển thị rõ nét, không méo tỷ lệ, có `alt="Đồi cát Mũi Né"` và đổ bóng mềm.
- Tiêu đề màu vàng `#C9A227` đổ bóng; khung nội dung viền nét đứt màu `#E07B00`.
- Chỉ hai từ “Phan Thiết” (lần đầu) và “Hòn Rơm” in đậm màu đỏ `#C62828`; từ “Phan Thiết” lần thứ hai hiển thị bình thường đúng ảnh mẫu.
- Thu nhỏ màn hình dưới `760px` và `420px`: bố cục thu gọn 1 cột, không tràn ngang; dark mode giữ tương phản tốt.

## Screenshots

![Giao diện trang giới thiệu Mũi Né](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
