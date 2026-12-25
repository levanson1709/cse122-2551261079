# Bài 10 – Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

## Description

Biểu mẫu “Liên hệ với chúng tôi” xây dựng bằng HTML5 thuần và CSS:

- `article.contact-card` rộng tối đa 660px, bo góc 12px, nền trắng, có bóng đổ; toàn bộ tên class dùng tiếng Anh.
- Header nền xanh cổ vịt `#0f766e`, chữ trắng, gồm tiêu đề và mô tả thời gian phản hồi.
- Hàng 1 và hàng 2 chia lưới 2 cột (`1fr 1fr`, `gap: 16px`): Họ và tên, Email, Số điện thoại, Chủ đề.
- Ô nhập Nội dung dạng `textarea rows="4"`, hộp kiểm đồng ý nhận email và cặp nút submit/reset; cuối biểu mẫu có vùng `<p class="form-status" role="status" aria-live="polite"></p>` để thông báo kết quả sau khi gửi/nhập lại (ẩn khi rỗng).
- Số điện thoại dùng `type="tel"` với `pattern="(\+84|0)[0-9\s]{8,14}"` (bắt đầu bằng `0` hoặc `+84`, tổng 10–15 chữ số, cho phép khoảng trắng) kèm `title` hướng dẫn định dạng.
- Mọi trường đều có `<label for="...">` liên kết với `<input id="...">`; biểu mẫu có `aria-labelledby="tieu-de-lien-he"` trỏ tới `<h1>` và `aria-describedby="mo-ta-lien-he"` trỏ tới dòng mô tả trong header; các trường bắt buộc (Họ và tên, Email, Nội dung) có thêm `aria-required="true"`; dùng CSS variables, trạng thái focus/hover, responsive dưới 640px và dark mode qua `@media (prefers-color-scheme: dark)`.

## Installation

Không cần cài thêm thư viện vì bài dùng HTML và CSS thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex10/` trên trình duyệt. Cách nhanh khác là mở trực tiếp `ex10/index.html` trong trình duyệt.

## Usage

Mở trực tiếp `ex10/index.html` bằng trình duyệt hoặc chạy static server (ví dụ `npx serve ex10`).

Cấu trúc thư mục:

```
ex10/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

- Mở trang thấy tiêu đề “Liên hệ với chúng tôi”, mô tả phản hồi trong 24 giờ và form chia 2 cột ở hàng Họ tên/Email, Số điện thoại/Chủ đề.
- Mỗi nhãn nằm phía trên ô nhập tương ứng và bấm vào nhãn thì con trỏ nhảy đúng vào ô.
- Bỏ trống Họ và tên, Email hoặc Nội dung rồi bấm **Gửi liên hệ**: trình duyệt chặn và báo trường bắt buộc.
- Nhập Email sai định dạng (ví dụ `abc`) → trình duyệt báo lỗi `type="email"`; nhập email hợp lệ qua được.
- Nhập Số điện thoại `0987 654 321` hoặc `+84 987 654 321` hợp lệ; nhập chữ `abc`, `12345` hoặc `+84987` (quá ngắn) bị chặn bởi `pattern="(\+84|0)[0-9\s]{8,14}"`.
- Nhập đủ dữ liệu hợp lệ rồi bấm **Gửi liên hệ** → form gửi đến `action="#"` và phương thức `post` của trang hiện tại.
- Bấm **Nhập lại** → toàn bộ ô nhập, select, textarea và checkbox trở về giá trị mặc định.
- Dùng phím Tab di chuyển qua các trường: thấy rõ vòng focus màu xanh cổ vịt; nút có hover đổi màu.
- Thu nhỏ cửa sổ dưới 640px: 2 cột gộp thành 1 cột, hai nút tự xuống dòng và giãn đều, không tràn ngang.
- Kiểm tra trợ năng: `<form>` có `aria-labelledby` trỏ tới tiêu đề và `aria-describedby` trỏ tới mô tả; các ô bắt buộc có `aria-required="true"`; vùng `role="status" aria-live="polite"` tồn tại trong form và không chiếm chỗ khi rỗng.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền, thẻ form, ô nhập và nút đổi sang tông tối, chữ vẫn rõ.

## Screenshots

![Giao diện biểu mẫu liên hệ khách hàng](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
