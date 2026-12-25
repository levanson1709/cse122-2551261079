# Bài 14 – Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Description

Trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên Việt Nam, kết xuất giao diện thẻ từ mảng dữ liệu đối tượng JavaScript:

- Dải `<header>` nền xanh lá `#2E7D32`, tiêu đề “6 Kỳ quan thiên nhiên Việt Nam” (`h1`) màu vàng `#FFEB3B`, căn giữa, padding 18px.
- Đoạn dẫn nhập `.intro` màu xanh đậm `#1B5E20`, in nghiêng, có viền dưới `#E0E6DF`, padding 14px 24px.
- Lưới `section.wonder-grid` dùng CSS Grid 3 cột × 2 hàng (`repeat(3, 1fr)`), `gap: 18px`, padding 20px 24px.
- JavaScript khai báo mảng `kyQuan` gồm 6 đối tượng (tên, ảnh, mô tả) và dùng DOM API tạo 6 `<article class="wonder-card">`: ảnh cao 150px (`object-fit: cover`), có `decoding="async"`, viền dưới ảnh `3px solid #2E7D32`, tiêu đề đánh số 1–6 dùng `h2` (cây tiêu đề liên tục `h1 → h2`) và đoạn mô tả trong `.card-content`.
- Mỗi thẻ có viền `1px solid #E0E6DF`, bo góc 8px; tên class dùng tiếng Anh, có `<meta name="description">`, script nạp bằng `defer`, responsive 2 cột dưới 820px và 1 cột dưới 560px, dark mode qua `@media (prefers-color-scheme: dark)`.

## Installation

Không cần cài thêm thư viện vì bài dùng HTML, CSS, JavaScript thuần và ảnh đi kèm. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex14/` trên trình duyệt. Cách nhanh khác là mở trực tiếp `ex14/index.html` trong trình duyệt.

## Usage

Mở trực tiếp `ex14/index.html` bằng trình duyệt hoặc chạy static server (ví dụ `npx serve ex14`). Nội dung 6 thẻ được sinh tự động từ `js/script.js` khi trang tải xong.

Cấu trúc thư mục:

```
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

- Mở trang thấy dải header xanh lá, tiêu đề vàng và đoạn dẫn nhập in nghiêng đúng nội dung.
- Sau khi tải xong, lưới sinh đủ 6 thẻ `article.wonder-card` đánh số 1–6: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha.
- Kiểm tra DOM: mỗi thẻ có `img` (đủ `alt`, `width="640"`, `height="420"`, `decoding="async"`, ảnh tải thành công), `h2` tiêu đề và `<p>` mô tả; không còn thẻ `h3` nào (không nhảy bậc tiêu đề).
- Ảnh trong thẻ cao đúng 150px, phủ kín khung (`object-fit: cover`), viền dưới `3px solid rgb(46, 125, 50)`; thẻ có viền mảnh, bo góc 8px và hiệu ứng nâng lên khi hover.
- Ở màn hình rộng: lưới 3 cột × 2 hàng, `gap: 18px`; dưới 820px còn 2 cột; dưới 560px còn 1 cột, tiêu đề giảm còn 20px.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền, khung trang và thẻ chuyển tông tối, chữ dẫn nhập/tiêu đề thẻ đổi sang xanh sáng, header vẫn giữ xanh lá – chữ vàng.
- Kiểm tra DOM: script có `defer`, có `<meta name="description">`, không còn class tiếng Việt cũ (`khung-trang`, `dan-nhap`, `luoi-ky-quan`, `the`, `noi-dung-the`).

## Screenshots

![Giao diện trang chuyên đề 6 kỳ quan thiên nhiên Việt Nam](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
