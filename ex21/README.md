# Bài 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Description

Trang cổng thông tin “Hệ thống bài tập Lập trình Web” chia bố cục 4 vùng rõ rệt (`banner`, `menu`, `main`, `qc`) bằng CSS Grid Areas thay thế hoàn toàn thẻ `<frameset>` lỗi thời. Giao diện tuân thủ đặc tả màu sắc đỏ – vàng – trắng, sử dụng tài nguyên ảnh cục bộ và tự động thu gọn về 1 cột trên thiết bị di động.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài sử dụng HTML5, CSS3 thuần và hình ảnh lưu cục bộ. Cần trình duyệt hiện đại; Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex21/` trên trình duyệt, hoặc mở trực tiếp `ex21/index.html`.

## Usage

Mở `ex21/index.html` trên trình duyệt hoặc qua static server (`npm start`). Sử dụng thanh điều hướng bên trái để mở các chuyên mục liên quan trong kho bài tập và thanh menu con màu vàng để di chuyển trong phần bài tập HTML cơ bản.

## Features

- **Bố cục CSS Grid Areas 4 vùng:** `.portal-grid` khai báo `grid-template-columns: 200px 1fr 160px` và `grid-template-areas: "banner banner banner" "menu main qc"`.
- **Đầy đủ 4 vùng theo đặc tả:**
  - **Banner (`grid-area: banner`):** Nền `#C62828` kết hợp ảnh `images/Nen_banner.jpg`, logo `images/LogoTT.gif` và tiêu đề `<h1>`.
  - **Menu trái (`grid-area: menu`, 200px):** Gradient `#C62828 → #8E0000`, 4 liên kết khối có viền dưới mờ, đích đến thực tế (không dùng `href="#"`).
  - **Nội dung chính (`grid-area: main`, 1fr):** Tiêu đề đỏ `<h2>`, hộp vàng `#FFE082` chứa menu con ngang và khung nội dung bài tập mẫu.
  - **Quảng cáo phải (`grid-area: qc`, 160px):** Cột dọc chứa 2 banner `images/Qcao01.gif` và `images/Qcao02.gif` (`loading="lazy"`, `decoding="async"`).
- **Responsive & Dark Mode:** Tự chuyển sang 2 cột dưới `900px` và gộp thành 1 cột dọc dưới `680px`, hỗ trợ `:hover`, `:focus-visible` và `@media (prefers-color-scheme: dark)`.

## Project Structure

```text
ex21/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   ├── Qcao02.gif
│   └── preview.png
└── README.md
```

## Testing

- Trên desktop: hiển thị đúng 4 vùng (`banner` kéo dài 3 cột, `menu` 200px trái, `main` ở giữa, `qc` 160px phải).
- Toàn bộ 4 tệp ảnh (`LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`) tồn tại và hiển thị đúng, có đầy đủ `alt`, `width`, `height`.
- Tất cả liên kết đều có đích đến thực tế (không dùng `href="#"`), có hiệu ứng `:hover` và `:focus-visible`.
- Thu nhỏ màn hình dưới `900px` và `680px`: cột quảng cáo xuống cuối và toàn bộ trang xếp gọn 1 cột, không tràn ngang.

## Screenshots

![Giao diện cổng thông tin 4 vùng CSS Grid Areas](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
