# Bài 20 – Phòng thí nghiệm hiệu ứng ảnh (CSS3 & SVG Filter)

## Description

Trang thử nghiệm 13 hiệu ứng ảnh bằng CSS3 thuần kết hợp SVG Filter, không dùng JavaScript hay tài nguyên ngoài:

- `<main class="phong-thi-nghiem">` đặt giữa nền tối `#101418` kèm quầng sáng radial xanh xám.
- SVG inline `.filter-defs` (0×0, `aria-hidden="true"`) định nghĩa bộ lọc `<filter id="song">` gồm `feTurbulence` kiểu `fractalNoise` (`baseFrequency="0.012 0.02"`, `numOctaves="2"`, `seed="3"`) và `feDisplacementMap` (`scale="18"`, kênh R/G) tạo hiệu ứng sóng uốn ảnh.
- Khung trưng bày `.khung-anh` rộng tối đa 520px, nền `#1c2226`, padding `22px 24px 18px`, bo góc 12px, đổ bóng; bên trong là ảnh `.stage-image` `images/hoahong.gif` (GIF động 480×280, 16 khung hình, 150ms/khung, lặp vô hạn, 64 màu) bo góc 8px và dòng chữ `.tagline` "Special For You".
- Dòng chữ "Special For You" dùng Georgia in nghiêng, đậm 600, cỡ 28px, tô chữ bằng gradient vàng ánh kim `linear-gradient(100deg, #f7e08a 0%, #ffd700 35%, #b8860b 65%, #ffe680 100%)` cắt qua `-webkit-background-clip: text` / `background-clip: text` với `color: transparent`.
- Thanh nút `.thanh-nut` rộng tối đa 560px, căn giữa, dùng Flexbox `flex-wrap: wrap` với `gap: 8px`, gồm 13 cặp `<input type="radio" name="hieu-ung" class="effect-radio">` (ẩn khỏi giao diện nhưng vẫn nhận bàn phím) và `<label class="effect-btn">` tương ứng.
- Nút `.effect-btn` nền `#2b3238`, chữ `#e5e7eb`, padding `6px 12px`, cỡ 13px, bo góc 4px; rê chuột đổi nền `#3a444c`; radio đang chọn (`:checked + .effect-btn`) đổi nền xanh `#0d6efd`, chữ trắng; trạng thái `:focus-visible` có viền sáng `#93c5fd`.
- Tương tác hoàn toàn bằng CSS với `:has()`: `#hieu-ung-<tên>:checked` đổi `filter` / `transform` / `opacity` của `.stage-image` kèm `transition: filter 0.35s ease, transform 0.35s ease, opacity 0.35s ease`; mặc định chọn sẵn **Gray**.
- Danh sách 13 hiệu ứng: **Gray** `grayscale(1)`; **Xray** `invert(1) grayscale(1)`; **Invert** `invert(1)`; **FlipH** `scaleX(-1)`; **FlipV** `scaleY(-1)`; **Glow** `drop-shadow(0 0 14px #ffd700)`; **Shadow** `drop-shadow(4px 8px 6px rgba(0, 0, 0, 0.6))`; **Bold Shadow** `drop-shadow(8px 12px 3px rgba(0, 0, 0, 0.85))`; **DropShadow** `drop-shadow(0 12px 10px rgba(0, 0, 0, 0.75))`; **Blur** `blur(3px)`; **Wave** `url(#song)` kèm `skewX(6deg)`; **Mask** `contrast(1.8) brightness(0.85)`; **Alpha** `opacity: 0.4`.
- CSS variables khai báo trong `:root`; có `<meta name="description">`, `<title>`, `aria-label` cho từng `<section>`.
- Responsive: `@media (max-width: 600px)` thu gọn padding khung ảnh, chữ tagline còn 22px và nút gọn hơn; dark mode `@media (prefers-color-scheme: dark)` tinh chỉnh nền tối hơn kèm `color-scheme: dark`.
- Tên thư mục/tệp đặt bằng tiếng Anh theo quy định nộp bài; riêng tên class CSS tuân theo đúng đề bài (`.phong-thi-nghiem`, `.khung-anh`, `.stage-image`, `.tagline`, `.thanh-nut`, `.effect-radio`, `.effect-btn`).

## Installation

Không cần cài thư viện bên ngoài vì bài chỉ dùng HTML, CSS và SVG inline. Cần trình duyệt hiện đại có hỗ trợ `:has()` (Chrome/Edge 105+, Firefox 121+, Safari 15.4+); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex20/` trên trình duyệt, hoặc mở trực tiếp tệp `ex20/index.html`.

## Usage

Mở `ex20/index.html` bằng trình duyệt. Ảnh hoa hồng động hiển thị trong khung cùng dòng chữ "Special For You". Bấm vào bất kỳ nút nào trong 13 nút bên dưới khung (Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha) để áp dụng hiệu ứng tương ứng; nút đang chọn có nền xanh `#0d6efd`. Có thể dùng phím `Tab` để di chuyển tới nhóm nút và phím mũi tên hoặc `Space` để đổi hiệu ứng.

Cấu trúc thư mục:

```
ex20/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── hoahong.gif
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Mở trang lần đầu | Nút **Gray** sáng xanh `#0d6efd` với chữ trắng; ảnh hoa hồng chuyển xám; dòng "Special For You" màu vàng ánh kim; 13 nút xếp hai hàng (8 nút trên, 5 nút dưới) |
| Quan sát ảnh sau vài giây | Ảnh GIF tự chuyển động nhẹ (phóng to và dịch chuyển tuần hoàn) mà không cần thao tác |
| Bấm lần lượt từng nút | Chỉ một nút sáng xanh tại mỗi thời điểm; ảnh đổi hiệu ứng tương ứng, chuyển cảnh mượt khoảng 0.35 giây |
| Bấm **FlipH** / **FlipV** | Ảnh lật ngang / lật dọc; bấm lại nút khác thì ảnh trở về đúng chiều |
| Bấm **Wave** | Ảnh bị uốn sóng và nghiêng nhẹ nhờ bộ lọc SVG `#song` kết hợp `skewX(6deg)` |
| Bấm **Glow**, **Shadow**, **Bold Shadow**, **DropShadow** | Ảnh có quầng sáng vàng / bóng đổ tương ứng, bóng đậm dần theo tên nút |
| Bấm **Blur**, **Mask**, **Alpha** | Ảnh mờ nhẹ / tăng tương phản và tối đi / mờ dần còn 40% độ hiển thị |
| Bấm **Xray**, **Invert** | Xray cho ảnh âm bản trắng đen, Invert cho ảnh âm bản màu |
| Dùng `Tab` rồi mũi tên/`Space` | Chuyển được giữa các hiệu ứng bằng bàn phím; vòng focus màu xanh sáng `#93c5fd` hiện quanh nút đang chọn |
| Thu nhỏ cửa sổ dưới 600px | Khung ảnh, chữ và nút co gọn theo màn hình, không xuất hiện thanh cuộn ngang |
| Bật chế độ tối của hệ điều hành/trình duyệt | Nền và khung ảnh tối hơn nhẹ, nút vẫn đủ tương phản, màu xanh nút đang chọn giữ nguyên |

Kiểm tra thêm mã nguồn và DOM:

- Tệp CSS nạp trong `<head>` bằng `<link rel="stylesheet" href="css/style.css">`; thư mục bài không có tệp JavaScript.
- Có `<meta name="description">`, `<html lang="vi">`, SVG lọc có `aria-hidden="true"`, hai `<section>` có `aria-label`.
- 13 radio cùng `name="hieu-ung"` và mỗi radio có `label for` trỏ đúng `id`; ảnh có `alt`, `width`, `height`; không có `href="#"` hay tài nguyên ngoài.

## Screenshots

![Giao diện phòng thí nghiệm hiệu ứng ảnh](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
