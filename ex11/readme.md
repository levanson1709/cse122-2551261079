# Bài 11 – Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

## Description

Trang thư viện ảnh nền tối hiển thị 6 danh thắng tiêu biểu của Việt Nam bằng cặp thẻ ngữ nghĩa `<figure>` và `<figcaption>`:

- Nền trang `#0f172a`, chữ `#e2e8f0`, mô tả phụ `#94a3b8`; khung `.thu-vien` rộng tối đa 1000px căn giữa.
- Lưới `.luoianh` 3 cột × 2 hàng bằng `grid-template-columns: repeat(3, 1fr)`, khoảng cách 18px.
- Mỗi `<figure>` nền `#1e293b`, bo góc 10px, `margin: 0`; ảnh rộng 100%, cao đồng đều 170px với `object-fit: cover` nên không bị méo hình dù kích thước gốc khác nhau.
- `<figcaption>` màu `#cbd5e1`, cỡ 13px, padding `10px 14px`.
- Responsive: 2 cột dưới 800px và 1 cột dưới 540px.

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
│   ├── 6-phongnha.jpg
│   └── 6-phong-nha.jpg
├── screenshots/
│   └── preview.png
└── readme.md
```

## Screenshots

![Giao diện thư viện ảnh danh thắng Việt Nam](screenshots/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web

## Image credits

Các ảnh danh thắng được tải từ Wikimedia Commons, giấy phép tự do, dùng cho mục đích học tập.
