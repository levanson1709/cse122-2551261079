# Bài 10 – Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

## Description

Biểu mẫu “Liên hệ với chúng tôi” xây dựng bằng HTML5 thuần và CSS:

- `article.the-form` rộng tối đa 660px, bo góc 12px, nền trắng, có bóng đổ.
- Header nền xanh cổ vịt `#0f766e`, chữ trắng, gồm tiêu đề và mô tả thời gian phản hồi.
- Hàng 1 và hàng 2 chia lưới 2 cột (`1fr 1fr`, `gap: 16px`): Họ và tên, Email, Số điện thoại, Chủ đề.
- Ô nhập Nội dung dạng `textarea rows="4"`, hộp kiểm đồng ý nhận email và cặp nút submit/reset.
- Mọi trường đều có `<label for="...">` liên kết với `<input id="...">`; dùng CSS variables, trạng thái focus/hover và responsive dưới 640px.

## Usage

Mở trực tiếp `ex10/index.html` bằng trình duyệt hoặc chạy static server (ví dụ `npx serve ex10`).

Cấu trúc thư mục:

```
ex10/
├── index.html
├── css/
│   └── style.css
├── screenshots/
│   └── preview.png
└── readme.md
```

## Screenshots

![Giao diện biểu mẫu liên hệ khách hàng](screenshots/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
