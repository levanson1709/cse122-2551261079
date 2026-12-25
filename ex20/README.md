# Bài 20 – Phòng thí nghiệm hiệu ứng ảnh (CSS3 Filter & SVG Filter)

## Description

Phòng thí nghiệm hiệu ứng ảnh gồm 13 chế độ biến đổi thị giác (Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha) được xây dựng hoàn toàn bằng HTML5, CSS3 (`:has()`, `filter`, `transform`) và SVG Filter (`feTurbulence` + `feDisplacementMap`), không sử dụng JavaScript.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài dùng HTML5, CSS3 và ảnh GIF lưu cục bộ. Cần trình duyệt hiện đại hỗ trợ `:has()` (Chrome 105+, Edge 105+, Firefox 121+, Safari 15.4+).

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex20/` trên trình duyệt, hoặc mở trực tiếp `ex20/index.html`.

## Usage

Mở `ex20/index.html` trên trình duyệt. Mặc định hiệu ứng **Gray** được chọn; bấm trực tiếp vào bất kỳ nút nào trong 13 nút hiệu ứng (hoặc điều hướng bằng bàn phím `Tab` + phím mũi tên) để áp dụng ngay lên ảnh động hoa hồng.

## Features

- **13 hiệu ứng CSS3 & SVG thuần:** Áp dụng `grayscale(1)`, `invert(1) grayscale(1)`, `invert(1)`, `scaleX(-1)`, `scaleY(-1)`, `drop-shadow(...)`, `blur(3px)`, `url(#song)` + `skewX(6deg)`, `contrast(1.8) brightness(0.85)`, `filter: opacity(0.4)` mượt mà qua `transition`.
- **Khung trưng bày nghệ thuật:** Nền `#1c2226` bo góc `12px`, ảnh động `images/hoahong.gif` (`decoding="async"`) kèm dòng chữ *“Special For You”* in nghiêng ánh kim gradient (`background-clip: text`).
- **Accessibility & Semantic HTML:** Bổ sung `<h1 class="sr-only">`, bọc nhóm 13 nút radio bằng `<fieldset class="control-bar">` + `<legend class="sr-only">`, hỗ trợ `:focus-visible`.
- **CSS sạch, Responsive & Dark Mode:** Class 100% tiếng Anh (`.effect-lab`, `.image-stage`, `.stage-image`, `.tagline`, `.control-bar`, `.effect-radio`, `.effect-btn`), responsive dưới `600px` và hỗ trợ `@media (prefers-color-scheme: dark)`.

## Project Structure

```text
ex20/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── hoahong.gif
│   └── preview.png
└── README.md
```

## Testing

- Mặc định khi mở trang: nút **Gray** sáng xanh `#0d6efd`, ảnh hiển thị đen trắng `grayscale(1)`.
- Lần lượt chọn đủ 13 nút: mỗi nút áp dụng đúng hiệu ứng tương ứng, chuyển mượt nhờ `transition`; hiệu ứng **Wave** làm gợn sóng qua SVG `<filter id="song">`, hiệu ứng **Alpha** áp dụng `filter: opacity(0.4)`.
- Điều hướng bằng bàn phím (`Tab` + phím mũi tên): chuyển hiệu ứng mượt và hiển thị viền `:focus-visible`.
- Thu nhỏ màn hình dưới `600px`: thanh nút tự xuống hàng gọn gàng, không tràn ngang.

## Screenshots

![Giao diện phòng thí nghiệm hiệu ứng ảnh](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
