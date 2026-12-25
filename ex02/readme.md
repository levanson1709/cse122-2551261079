# Bài 02 – Giới thiệu tour du lịch Trung Hoa

## Description

Trang giới thiệu chương trình tour khám phá Trung Hoa của Công ty du lịch Hoàn Mỹ, dùng HTML và CSS thuần:

- Thẻ `<article class="banner">` rộng tối đa 820px căn giữa, nền gradient vàng `#C9A227 → #A8861B`, padding `28px 36px`, đổ bóng `2px 4px 10px gray`, chữ căn đều hai bên.
- Tiêu đề `h1` “Bất đáo Trường Thành phi hảo hán” màu trắng, căn giữa, có `text-shadow`.
- Ảnh minh họa Vạn Lý Trường Thành lưu cục bộ tại `images/bac-kinh.jpg` (không còn phụ thuộc URL ngoài), `float: right`, rộng 260px, cao 190px (`object-fit: cover`), viền trắng 3px bo góc 4px, có `alt`.
- Ba đoạn văn màu trắng kể về hành trình: Vạn Lý Trường Thành, Thập Tam Lăng, Cung Điện Mùa Hè, Thiên An Môn, Cố Cung, Thượng Hải và Hàng Châu.
- Có `<meta name="description">`, tiêu đề trang rõ ràng, CSS variables trong `:root`, `@media (max-width: 640px)` cho màn hình nhỏ (ảnh bỏ float, hiển thị toàn chiều rộng) và `@media (prefers-color-scheme: dark)` cho dark mode.

## Installation

Không cần cài thư viện bên ngoài vì bài dùng HTML, CSS thuần và ảnh đi kèm trong thư mục `images/`. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex02/` trên trình duyệt, hoặc mở trực tiếp tệp `ex02/index.html`.

## Usage

Mở `ex02/index.html` bằng trình duyệt để xem banner giới thiệu tour. Trang chỉ gồm nội dung tĩnh, không có JavaScript hay thao tác người dùng.

Cấu trúc thư mục:

```
ex02/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── bac-kinh.jpg
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

- Mở trang thấy banner vàng căn giữa, tiêu đề trắng in đậm; 3 đoạn văn màu trắng, ảnh Vạn Lý Trường Thành nằm bên phải và chữ chảy quanh ảnh (float).
- Ảnh tải thành công từ đường dẫn nội bộ `images/bac-kinh.jpg` khi mở ở chế độ offline; không có yêu cầu mạng ra ngoài.
- Thu nhỏ cửa sổ dưới 640px: ảnh bỏ float, hiển thị toàn chiều rộng phía trên đoạn văn, banner co theo màn hình, không cuộn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền trang chuyển tối, banner chuyển tông vàng sẫm, chữ trắng vẫn đọc rõ.
- Kiểm tra DOM: có `<meta name="description">`, `<title>` mô tả đúng nội dung, đúng một `h1`, `<img>` có `alt`, `width`, `height`, không còn URL ảnh ngoài.

## Screenshots

![Giao diện giới thiệu tour du lịch Trung Hoa](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
