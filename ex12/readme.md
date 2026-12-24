# Bài 12 – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Description

Trang mô phỏng tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu, xử lý hoàn toàn bằng JavaScript thuần:

- Tờ lịch `.tolich#ketqua` gồm 4 dòng: năm (đỏ, 14px), tháng (xanh, 18px), số ngày (đỏ, 52px, in đậm) và thứ trong tuần (xanh, 18px).
- Thứ trong tuần được tính tự động bằng `new Date(year, monthIndex, day)` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- Lời chào `#loi-chao` in nghiêng màu đỏ, lấy giờ thực tế bằng `new Date().getHours()`: “Chào buổi sáng!” trước 12h, “Chào buổi chiều!” từ 12h đến 17h, “Chào buổi tối!” từ 18h.
- Biểu mẫu `#formlich` viền xanh `2px solid #1565C0` gồm 3 ô nhập Ngày, Tháng, Năm và nút “In lịch”; sự kiện `submit` được chặn bằng `event.preventDefault()` nên lịch cập nhật ngay, không tải lại trang.
- Có kiểm tra ngày hợp lệ (ví dụ chặn 31/02), khởi tạo sẵn theo ngày hiện tại và responsive dưới 440px.

## Usage

Mở trực tiếp `ex12/index.html` bằng trình duyệt hoặc chạy static server (ví dụ `npx serve ex12`). Trang dùng ảnh nền lặp `images/Nen.gif`.

Cấu trúc thư mục:

```
ex12/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── Nen.gif
├── screenshots/
│   └── preview.png
└── readme.md
```

## Screenshots

![Giao diện ứng dụng in lịch tờ](screenshots/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
