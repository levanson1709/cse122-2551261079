# Bài 18 – Bông điên điển (Bố cục bài viết hai cột)

## Description

Trang bài viết tĩnh về hoa bông điên điển, dùng HTML5 và CSS3 thuần, không dùng JavaScript hay tài nguyên ngoài:

- `<article class="post">` rộng tối đa 760px, nền trắng, bo góc 12px, padding `32px 36px 36px`, đổ bóng nhẹ, đặt giữa nền kem ấm.
- Tiêu đề `<h1>Bông điên điển<span>Món ngon mùa nước nổi</span></h1>`: dòng chính cỡ 30px, đậm, màu cam đất `#E65100`, font sans-serif; dòng phụ `span` hiển thị dạng khối, cỡ `0.6em`, chữ thường.
- Bố cục hai cột `.cot-bai` dùng CSS Grid `grid-template-columns: 2fr 1fr; gap: 24px; align-items: start`: cột trái `.left-column` chứa 2 đoạn văn, cột phải là ảnh minh họa `.article-image`.
- Đoạn văn dùng font serif (Palatino), cỡ 16px, `line-height: 1.75`, căn đều hai bên; chữ cái đầu đoạn đầu tiên dùng `::first-letter` làm drop cap màu `#E65100`, cỡ `3rem`, đậm, thả nổi bên trái.
- Ảnh minh họa `images/Dienien.jpg` (800×600) luôn có `alt="Bông điên điển"`, `width="600"`, `height="400"`, `decoding="async"`, bo góc 8px, đổ bóng.
- Hộp phụ `<aside class="hop-phu">` với `<h2>Hương vị miền Nam</h2>`: `margin-top: 20px`, nền xanh nhạt `#f4fbf4`, viền `2px solid #2E7D32`, bo góc 8px, padding `16px 20px`; tiêu đề in nghiêng màu xanh `#2E7D32`, cỡ `1.05rem`.
- Danh sách 7 món trong `.hop-phu ul` chia hai cột bằng `columns: 2; column-gap: 32px;`, `line-height: 1.9`, mỗi `li` có `break-inside: avoid` để không bị cắt dòng (4 mục cột trái, 3 mục cột phải).
- Nội dung giữ đúng nguyên văn hai đoạn văn và 7 mục "Hương vị miền Nam" theo đề bài.
- CSS variables khai báo trong `:root`; có `<meta name="description">` và `<title>` mô tả rõ nội dung.
- Responsive: `@media (max-width: 640px)` chuyển `.cot-bai` về một cột, ảnh nằm dưới phần chữ; `@media (max-width: 420px)` danh sách trong hộp phụ về một cột.
- Dark mode bằng `@media (prefers-color-scheme: dark)` kèm `color-scheme: dark`, giữ độ tương phản cho tiêu đề cam `#fb923c`, hộp phụ xanh và chữ.
- Tên thư mục/tệp đặt bằng tiếng Anh theo quy định nộp bài; riêng tên class CSS tuân theo đúng đề bài (`.post`, `.cot-bai`, `.left-column`, `.article-image`, `.hop-phu`).

## Installation

Không cần cài thư viện bên ngoài vì bài chỉ dùng HTML và CSS thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex18/` trên trình duyệt, hoặc mở trực tiếp tệp `ex18/index.html`.

## Usage

Mở `ex18/index.html` bằng trình duyệt để xem bài viết. Không có thao tác tương tác: trang chỉ trình bày tiêu đề, hai cột nội dung (chữ và ảnh) rồi đến hộp phụ "Hương vị miền Nam" ở bên dưới. Thu nhỏ cửa sổ để xem bố cục chuyển sang một cột.

Cấu trúc thư mục:

```
ex18/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── Dienien.jpg
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Mở trang lần đầu | Tiêu đề "Bông điên điển" màu cam `#E65100`, dòng phụ "Món ngon mùa nước nổi" cỡ nhỏ hơn; bài viết bố cục hai cột: chữ bên trái, ảnh hoa điên điển bên phải |
| Quan sát đoạn văn đầu | Chữ "M" đầu tiên phóng to cỡ `3rem`, màu `#E65100`, thả nổi bên trái; các dòng chữ căn đều hai bên |
| Quan sát hộp "Hương vị miền Nam" | Hộp nền xanh nhạt, viền xanh `#2E7D32`, tiêu đề in nghiêng màu xanh; 7 mục chia 2 cột (4 mục trái, 3 mục phải), không mục nào bị cắt ngang |
| Cuộn hết trang | Không có thanh cuộn ngang, không có ảnh hoặc phông chữ tải từ mạng ngoài |
| Thu nhỏ cửa sổ dưới 640px | Bố cục chuyển về một cột: đoạn văn phía trên, ảnh nằm dưới phần chữ, hộp phụ vẫn đủ rộng |
| Thu nhỏ cửa sổ dưới 420px | Danh sách "Hương vị miền Nam" chuyển về một cột, chữ không tràn ra ngoài thẻ |
| Bật chế độ tối của hệ điều hành/trình duyệt | Nền trang chuyển tối, thẻ bài viết nền nâu đen, tiêu đề cam sáng `#fb923c`, hộp phụ nền xanh đen, chữ vẫn đọc rõ |

Kiểm tra thêm mã nguồn:

- Tệp CSS nạp trong `<head>` bằng `<link rel="stylesheet" href="css/style.css">`; ảnh nằm trong `ex18/images/` và dùng đường dẫn tương đối.
- Có `<meta name="description">`, `<html lang="vi">`, đúng thứ bậc tiêu đề `h1` → `h2`; ảnh có `alt`, `width`, `height`.
- Không có `href="#"` hay liên kết ngoài; các biến màu khai báo tập trung trong `:root`.

## Screenshots

![Giao diện bài viết Bông điên điển hai cột](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
