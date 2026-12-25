# Bài 19 – Mũi Né: Huyền bí và quyến rũ (Bố cục ảnh và chữ)

## Description

Trang giới thiệu du lịch Mũi Né, dùng HTML5 và CSS3 thuần, không dùng JavaScript hay tài nguyên ngoài:

- `<article class="bai-viet">` dùng CSS Grid `grid-template-columns: 300px 1fr; gap: 28px; align-items: start`, max-width 880px, đặt giữa nền kem nhạt kèm quầng sáng radial màu vàng rất nhẹ.
- Cột trái là ảnh `.hero-image` `images/muine.jpg` (600×800, hiển thị đúng tỷ lệ 300×400), `alt="Đồi cát Mũi Né"`, `decoding="async"`, bo góc 8px, đổ bóng.
- Cột phải `.right-column` gồm tiêu đề `<h1>Mũi Né – Huyền bí và quyến rũ</h1>` và khung nội dung `.noi-dung`.
- Tiêu đề dùng font serif (Palatino), cỡ 28px, đậm, màu vàng đồng `#C9A227`, đổ bóng chữ `text-shadow: 1px 1px 0 #ffffff, 2px 2px 4px rgba(0, 0, 0, 0.25)`.
- Khung `.noi-dung` có nền trắng, padding 20px, viền `2px dashed #E07B00`, bo góc 8px; hai đoạn văn cỡ 15px, `line-height: 1.85`, căn đều hai bên.
- Các cụm từ nhấn mạnh `.nhan-do` ("Phan Thiết", "Hòn Rơm") in đậm màu đỏ `#C62828`; thẻ `<strong>` cũng được dùng cho "Phan Thiết" ở câu tiếp theo.
- Nội dung giữ đúng nguyên văn hai đoạn văn theo đề bài, kể cả các ký tự đặc biệt (dấu gạch ngang, khoảng số `800–1.150 mm`).
- CSS variables khai báo trong `:root`; có `<meta name="description">` và `<title>` mô tả rõ nội dung.
- Responsive: `@media (max-width: 760px)` chuyển `.bai-viet` về một cột, ảnh co tối đa 300px và căn giữa, tiêu đề giảm còn 24px; `@media (max-width: 420px)` tiêu đề giảm còn 21px để không bị gãy dòng xấu.
- Dark mode bằng `@media (prefers-color-scheme: dark)` kèm `color-scheme: dark`: nền tối, vàng tiêu đề sáng hơn `#e2c15a`, viền nét đứt `#f59e0b`, màu nhấn đỏ sáng `#f87171`.
- Tên thư mục/tệp đặt bằng tiếng Anh theo quy định nộp bài; riêng tên class CSS tuân theo đúng đề bài (`.bai-viet`, `.hero-image`, `.right-column`, `.noi-dung`, `.nhan-do`).

## Installation

Không cần cài thư viện bên ngoài vì bài chỉ dùng HTML và CSS thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex19/` trên trình duyệt, hoặc mở trực tiếp tệp `ex19/index.html`.

## Usage

Mở `ex19/index.html` bằng trình duyệt để xem trang giới thiệu. Không có thao tác tương tác: trang hiển thị ảnh đồi cát Mũi Né bên trái, tiêu đề và khung nội dung viền nét đứt bên phải. Thu nhỏ cửa sổ để xem bố cục chuyển sang một cột.

Cấu trúc thư mục:

```
ex19/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── muine.jpg
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Mở trang lần đầu | Hai cột: ảnh đồi cát rộng 300px bên trái, bên phải là tiêu đề "Mũi Né – Huyền bí và quyến rũ" màu vàng đồng có bóng chữ và khung nội dung viền nét đứt màu cam |
| Quan sát các từ nhấn mạnh | "Phan Thiết" và "Hòn Rơm" trong hai đoạn văn in đậm màu đỏ `#C62828`; "Phan Thiết" ở câu thứ hai là chữ đậm thường |
| Cuộn hết trang | Chỉ có một ảnh và hai đoạn văn đúng nguyên văn đề bài; không có thanh cuộn ngang, không tải tài nguyên ngoài |
| Thu nhỏ cửa sổ dưới 760px | Bố cục chuyển một cột: ảnh nằm trên, căn giữa, rộng tối đa 300px; tiêu đề và khung nội dung xuống dưới, tiêu đề còn 24px |
| Thu nhỏ cửa sổ dưới 420px | Tiêu đề còn 21px, khung nội dung và chữ vẫn vừa màn hình, không tràn ngang |
| Bật chế độ tối của hệ điều hành/trình duyệt | Nền trang chuyển tối, khung nội dung nền nâu đen, tiêu đề vàng sáng `#e2c15a`, viền nét đứt cam sáng, chữ trắng ngà dễ đọc |

Kiểm tra thêm mã nguồn:

- Tệp CSS nạp trong `<head>` bằng `<link rel="stylesheet" href="css/style.css">`; ảnh nằm trong `ex19/images/` và dùng đường dẫn tương đối.
- Có `<meta name="description">`, `<html lang="vi">`, trang chỉ có một `h1`; ảnh có `alt`, `width`, `height`.
- Không có `href="#"` hay liên kết ngoài; các biến màu khai báo tập trung trong `:root`.

## Screenshots

![Giao diện trang giới thiệu Mũi Né](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
