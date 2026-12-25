# Bài 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Description

Trang thư viện ảnh giới thiệu 6 danh thắng Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) bằng HTML5 và CSS3 thuần. Mỗi ô ảnh có lớp phủ chú thích gradient ở đáy và hiệu ứng phóng to mượt mà (Hover Zoom) giữ trọn trong khung bo góc nhờ `overflow: hidden`.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài dùng HTML5, CSS3 thuần và bộ ảnh lưu cục bộ. Cần trình duyệt hiện đại; Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex23/` trên trình duyệt, hoặc mở trực tiếp `ex23/index.html`.

## Usage

Mở `ex23/index.html` trên trình duyệt. Rê chuột lên từng ô ảnh (hoặc di chuyển bằng phím `Tab`) để quan sát hiệu ứng phóng to mượt mà (`scale(1.02)` → `scale(1.12)`) mà không tràn ra ngoài đường viền bo góc.

## Features

- **Lưới CSS Grid 3 cột × 2 hàng:** `.photo-grid` dùng `repeat(3, 1fr)`, `gap: 16px`, khung tối đa `1000px`.
- **Hiệu ứng Hover Zoom không tràn viền:** `<figure class="photo-card">` bo góc `12px`, `position: relative`, `overflow: hidden`; ảnh cao `180px`, `object-fit: cover`, mặc định `scale(1.02)` và phóng to `scale(1.12)` trong `0.4s ease` khi hover hoặc focus.
- **Lớp phủ chú thích Gradient:** `<figcaption class="photo-overlay">` định vị tuyệt đối sát đáy (`inset: auto 0 0 0`), nền `linear-gradient(transparent, rgba(0, 0, 0, 0.75))`, chữ `#FFFFFF`.
- **Accessibility, Hiệu năng, Responsive & Dark Mode:** Đầy đủ `alt`, `width`, `height`, `loading="lazy"`, `decoding="async"`, footer ghi nguồn ảnh Wikimedia Commons, hỗ trợ `:focus-visible`, `prefers-reduced-motion`, tự chuyển 2 cột (`≤ 820px`) và 1 cột (`≤ 540px`), kèm `@media (prefers-color-scheme: dark)`.

## Project Structure

```text
ex23/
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
└── README.md
```

## Testing

- Hiển thị đủ 6 ảnh danh thắng với tên địa danh đúng đặc tả trên lớp phủ gradient chữ trắng ở đáy mỗi thẻ.
- Rê chuột vào từng ô ảnh: ảnh phóng to mượt mà (`1.12×`) và không tràn ra khỏi góc bo tròn `12px`.
- Điều hướng bằng phím `Tab`: từng thẻ nhận viền `:focus-visible` và kích hoạt hiệu ứng zoom tương ứng.
- Thu nhỏ màn hình qua `820px` và `540px`: lưới thu về 2 cột rồi 1 cột, không tràn ngang.
- Bật dark mode hệ điều hành: nền trang và bóng thẻ chuyển tông tối hài hòa.

## Screenshots

![Giao diện thư viện ảnh hiệu ứng Hover Zoom](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
