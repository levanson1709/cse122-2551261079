# Bài 11 – Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

## Description

Trang thư viện ảnh nền tối hiển thị 6 danh thắng tiêu biểu của Việt Nam bằng cặp thẻ ngữ nghĩa `<figure>` và `<figcaption>`:

- Nền trang `#0f172a`, chữ `#e2e8f0`, mô tả phụ `#94a3b8`; khung `.gallery` rộng tối đa 1000px căn giữa, tiêu đề trong `.page-header`.
- Lưới `.photo-grid` (thẻ `section` có `aria-label`) 3 cột × 2 hàng bằng `grid-template-columns: repeat(3, 1fr)`, khoảng cách 18px.
- Mỗi `<figure>` nền `#1e293b`, bo góc 10px, `margin: 0`, có hiệu ứng hover nhấc nhẹ lên `translateY(-3px)` kèm chuyển cảnh `0.2s ease`; ảnh rộng 100%, cao đồng đều 170px với `object-fit: cover` nên không bị méo hình dù kích thước gốc khác nhau.
- `<figcaption>` màu `#94a3b8` (cùng màu mô tả phụ `--muted` theo đặc tả), cỡ 13px, padding `10px 14px`.
- 6 ảnh danh thắng đặt tên theo quy ước thống nhất `1-vinh-ha-long.jpg`, `2-son-doong.jpg`, `3-thac-ban-gioc.jpg`, `4-fansipan.jpg`, `5-mekong.jpg`, `6-phong-nha.jpg`; mọi thẻ `<img>` đều có `loading="lazy"` và `decoding="async"` để tối ưu tốc độ tải.
- Cuối trang có `<footer class="page-footer">` cỡ nhỏ ghi nguồn ảnh Wikimedia Commons; chuyển động hover được tắt khi người dùng bật `prefers-reduced-motion: reduce`.
- Toàn bộ tên class dùng tiếng Anh, có `<meta name="description">`, responsive 2 cột dưới 800px và 1 cột dưới 540px; hỗ trợ dark mode bằng `@media (prefers-color-scheme: dark)`.

## Installation

Không cần cài thêm thư viện vì bài dùng HTML và CSS thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex11/` trên trình duyệt. Cách nhanh khác là mở trực tiếp `ex11/index.html` trong trình duyệt.

## Usage

Mở trực tiếp `ex11/index.html` bằng trình duyệt hoặc chạy static server (ví dụ `npx serve ex11`).

Cấu trúc thư mục:

```
ex11/
├── index.html
├── css/
│   └── style.css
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

- Mở trang thấy tiêu đề “Thư viện ảnh danh thắng Việt Nam”, mô tả phụ và đủ 6 thẻ `<figure>` với ảnh + `<figcaption>` “Hình 1…” đến “Hình 6…”.
- Tất cả ảnh tải thành công từ đúng 6 tệp `1-vinh-ha-long.jpg` … `6-phong-nha.jpg` (không còn tệp `6-phongnha.jpg` dư thừa), có `alt` mô tả, thuộc tính `width`/`height`, `loading="lazy"`, `decoding="async"`, hiển thị đồng đều cao 170px và không méo (nhờ `object-fit: cover`).
- Rê chuột lên một thẻ ảnh: thẻ nhấc lên 3px mượt trong 0.2 giây rồi hạ lại khi rời chuột; bật giảm chuyển động của hệ điều hành thì hiệu ứng này tắt.
- Màu chữ `<figcaption>` là `#94a3b8`, giống màu dòng mô tả phụ dưới tiêu đề trang.
- Cuối trang có dòng chữ nhỏ ghi “Nguồn ảnh: Wikimedia Commons – dùng cho mục đích học tập.” căn giữa.
- Kiểm tra đường dẫn ảnh trong DOM: không còn tham chiếu hay tệp `6-phongnha.jpg`; thư mục `ex11/images/` chỉ gồm 6 ảnh danh thắng và `preview.png`.
- Ở màn hình rộng: lưới 3 cột × 2 hàng, khoảng cách 18px, nền tối `#0f172a`, thẻ ảnh nền `#1e293b`.
- Thu nhỏ dưới 800px: lưới còn 2 cột; dưới 540px: còn 1 cột, tiêu đề giảm còn 22px, không tràn ngang.
- Kiểm tra HTML ngữ nghĩa: `main.gallery` → `header.page-header` (h1) + `section.photo-grid` chứa các `figure/figcaption` + `footer.page-footer`.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền tối hơn nhẹ (`#0B1220`), chữ và caption vẫn tương phản tốt.

## Screenshots

![Giao diện thư viện ảnh danh thắng Việt Nam](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web

## Image credits

Các ảnh danh thắng được tải từ Wikimedia Commons, giấy phép tự do, dùng cho mục đích học tập.
