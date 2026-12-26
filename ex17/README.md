# Bài 17 – Biểu mẫu đăng ký tài khoản có kiểm tra dữ liệu

## Description

Biểu mẫu đăng ký tài khoản (Họ và tên, Email, Mật khẩu, Xác nhận mật khẩu) tích hợp kiểm tra dữ liệu phía trình duyệt bằng JavaScript thuần. Ứng dụng phản hồi tức thì khi gõ sửa (`input`), khi rời ô (`blur`) và khi gửi biểu mẫu (`submit`), hiển thị trạng thái hợp lệ (`✓`) hoặc lý do lỗi cụ thể (`✗`).

## Installation

Không cần cài đặt thư viện bên ngoài vì bài dùng HTML5, CSS3 và JavaScript thuần. Cần trình duyệt hiện đại; Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex17/` trên trình duyệt, hoặc mở trực tiếp `ex17/index.html`.

## Usage

1. Mở `ex17/index.html` trên trình duyệt.
2. Nhập đầy đủ 4 trường bắt buộc: Họ và tên (≥ 2 ký tự), Email hợp lệ, Mật khẩu (≥ 6 ký tự) và Xác nhận mật khẩu trùng khớp.
3. Bấm **Đăng ký** để xác nhận; nếu có trường lỗi, con trỏ tự động focus về trường lỗi đầu tiên; nếu toàn bộ hợp lệ, biểu mẫu hiển thị thông báo `✓ Đăng ký thành công!` mà không tải lại trang.

## Features

- **Kiểm tra dữ liệu chi tiết theo thời gian thực:** Kiểm tra khi `submit`, `input` và `blur`; khi sửa Mật khẩu sẽ tự động kiểm tra lại Xác nhận mật khẩu nếu đã có giá trị.
- **Phản hồi trực quan rõ ràng:** Trạng thái lỗi `.is-invalid` (viền `#dc2626`, nền `#fef2f2`, thông báo `✗ ...`); trạng thái hợp lệ `.is-valid` (viền `#16a34a`, thông báo `✓ Hợp lệ`); vùng `.form-result` hiển thị xác nhận đăng ký thành công.
- **Accessibility & HTML5 Validation:** Có dấu `*` chỉ báo bắt buộc, `minlength="2"` / `minlength="6"`, `autocomplete`, `inputmode`, `autocapitalize`, `spellcheck`, `aria-labelledby`, `aria-describedby`, `aria-required`, `aria-invalid`, `role="status"` và `aria-live="polite"`.
- **CSS sạch, Responsive & Dark Mode:** Tên class 100% tiếng Anh (`.register-form`, `.form-subtitle`, `.field`, `.field-message`, `.is-invalid`, `.is-valid`, `.form-result`), responsive dưới 520px và hỗ trợ `@media (prefers-color-scheme: dark)`.

## Project Structure

```text
ex17/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── preview.png
└── README.md
```

## Testing

| Trường hợp | Thao tác | Kết quả mong đợi |
| --- | --- | --- |
| Gửi rỗng | Bấm Đăng ký khi cả 4 ô trống | Báo lỗi cả 4 trường, focus về Họ và tên |
| Họ tên < 2 ký tự | Nhập `A` | Báo `✗ Họ và tên phải có ít nhất 2 ký tự` |
| Email thiếu `@` / tên miền | Nhập `an.nv` hoặc `an.nv@` | Báo rõ thiếu `@` hoặc thiếu tên miền |
| Email sai cấu trúc | Nhập `an..nv@tlu.edu.vn`, `an.nv@tlu..vn`, `an.nv@tlu.12` | Bị chặn bởi regex chặt, báo lỗi định dạng cụ thể |
| Mật khẩu < 6 ký tự / toàn khoảng trắng | Nhập `12345` hoặc 6 dấu cách | Báo `✗ Mật khẩu phải có ít nhất 6 ký tự` hoặc không được chỉ gồm khoảng trắng |
| Xác nhận lệch | Nhập khác Mật khẩu hoặc sửa lại Mật khẩu | Tự động cập nhật lỗi không khớp |
| Hợp lệ toàn bộ | Điền đúng cả 4 trường và bấm Đăng ký | Hiện `✓ Đăng ký thành công!`, không tải lại trang |

## Screenshots

![Giao diện biểu mẫu đăng ký có kiểm tra dữ liệu](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
