# Bài 09 – Trang Hồ sơ cá nhân trực tuyến (CV Online)

## Description

Trang CV cá nhân 2 cột của sinh viên **Nguyễn Văn An** (TLU – K67), xây dựng bằng HTML5 ngữ nghĩa và CSS thuần:

- Cột trái (`aside.cot-trai`): nền chuyển sắc `#1565C0 → #0d3f7a`, avatar chữ viết tắt **NA** vẽ hoàn toàn bằng CSS (hình tròn 110px), họ tên, chức danh và thông tin liên hệ.
- Cột phải (`div.cot-phai`): các mục Giới thiệu, Kỹ năng (chip bo tròn `border-radius: 999px`), Học vấn và Liên kết.
- Không dùng ảnh ngoài; bố cục `display: grid` với `grid-template-columns: 280px 1fr`.
- Có CSS variables cho bảng màu và responsive: dưới 720px chuyển thành 1 cột.

## Usage

Mở trực tiếp `ex09/index.html` bằng trình duyệt, hoặc chạy một static server bất kỳ (ví dụ `npx serve ex09`).

Cấu trúc thư mục:

```
ex09/
├── index.html
├── css/
│   └── style.css
└── README.md
```

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
