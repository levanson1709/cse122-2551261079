# Bài 14 – Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Description

Trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên Việt Nam, kết xuất giao diện thẻ từ mảng dữ liệu đối tượng JavaScript:

- Dải `<header>` nền xanh lá `#2E7D32`, tiêu đề “6 Kỳ quan thiên nhiên Việt Nam” màu vàng `#FFEB3B`, căn giữa, padding 18px.
- Đoạn dẫn nhập `.dan-nhap` màu xanh đậm `#1B5E20`, in nghiêng, có viền dưới `#E0E6DF`, padding 14px 24px.
- Lưới `.luoi-ky-quan` dùng CSS Grid 3 cột × 2 hàng (`repeat(3, 1fr)`), `gap: 18px`, padding 20px 24px.
- JavaScript khai báo mảng `kyQuan` gồm 6 đối tượng (tên, ảnh, mô tả) và dùng DOM API tạo 6 `<article class="the">`: ảnh cao 150px (`object-fit: cover`), viền dưới ảnh `3px solid #2E7D32`, tiêu đề đánh số 1–6 và đoạn mô tả.
- Mỗi thẻ có viền `1px solid #E0E6DF`, bo góc 8px; responsive 2 cột dưới 820px và 1 cột dưới 560px.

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

## Screenshots

![Giao diện trang chuyên đề 6 kỳ quan thiên nhiên Việt Nam](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
