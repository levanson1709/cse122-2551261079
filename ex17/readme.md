# Bài 17 – Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Description

Trang biểu mẫu đăng ký tài khoản có kiểm tra dữ liệu phía trình duyệt (client-side validation) bằng HTML, CSS và JavaScript thuần:

- `<form class="the-dk" novalidate aria-labelledby="tieu-de-dang-ky" aria-describedby="mo-ta-dang-ky">` rộng tối đa 560px, nền trắng `#FFFFFF`, viền `1px solid #fed7aa`, bo góc 12px, padding `28px 32px 32px`, đổ bóng nhẹ, đặt giữa nền kem `#fff7ed`; thuộc tính `novalidate` tắt kiểm tra mặc định của trình duyệt để JavaScript tự xử lý. Biểu mẫu được gắn nhãn bằng `aria-labelledby` trỏ tới `<h1>` và `aria-describedby` trỏ tới dòng mô tả.
- Tiêu đề `<h1>Đăng ký tài khoản</h1>` cỡ 26px, màu cam nâu `#c2410c`, kèm dòng mô tả "Dữ liệu được kiểm tra bằng JavaScript trước khi gửi."
- Bốn trường dữ liệu, mỗi trường là một `.field` gồm `<label for>`, ô `<input>` và vùng thông báo `<div class="tb" role="status" aria-live="polite">` (liên kết với ô nhập qua `aria-describedby`):
  1. **Họ và tên** (`#ho-ten`, `type="text"`): không được để trống sau khi `trim()`, tối thiểu 2 ký tự.
  2. **Email** (`#email`, `type="email"`): không trống, không chứa khoảng trắng, có đúng một ký tự `@`, đủ phần tên trước `@` và tên miền có dấu chấm theo biểu thức chính quy `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` (ví dụ đúng: `an.nv@tlu.edu.vn`).
  3. **Mật khẩu** (`#mat-khau`, `type="password"`): không trống và có ít nhất 6 ký tự.
  4. **Xác nhận mật khẩu** (`#xac-nhan-mat-khau`, `type="password"`): không trống và khớp chính xác với giá trị Mật khẩu.
- Khi trường **không hợp lệ**: `<input>` nhận class `.loi` (viền `2px solid #dc2626`, nền hồng nhạt `#fef2f2`), dòng thông báo nhận class `.tb.loi` màu đỏ `#dc2626` và hiển thị `✗ [Lý do cụ thể]` (ví dụ "✗ Email không hợp lệ (thiếu tên miền)", "✗ Mật khẩu phải có ít nhất 6 ký tự").
- Khi trường **hợp lệ**: `<input>` nhận class `.ok` (viền `2px solid #16a34a`, nền trắng `#FFFFFF`), dòng thông báo nhận class `.tb.ok` màu xanh `#16a34a` và hiển thị `✓ Hợp lệ`; ô nhập cập nhật `aria-invalid` tương ứng.
- Kiểm tra khi bấm nút **Đăng ký** (`submit` bị `preventDefault()`): kiểm tra cả 4 trường, hiển thị đầy đủ thông báo và đưa focus về ô lỗi đầu tiên; nếu tất cả hợp lệ thì cả 4 trường đều `✓ Hợp lệ` và trang không tải lại.
- Kiểm tra ngay khi người dùng gõ/sửa (`input` event) ở từng trường; khi Mật khẩu thay đổi hoặc Xác nhận mật khẩu đã có dữ liệu thì trường Xác nhận được kiểm tra lại để phát hiện lệch mật khẩu ngay lập tức.
- Nút `<button type="submit">Đăng ký</button>` rộng 100%, nền `#c2410c`, chữ trắng, bo góc 8px, padding `13px 16px`; hover nền `#9a3412`.
- CSS variables trong `:root`; `@media (max-width: 520px)` co padding và tăng cỡ chữ ô nhập/nút lên 16px; `@media (prefers-color-scheme: dark)` chuyển nền, thẻ, ô nhập và chữ sang tông tối kèm `color-scheme: dark`.
- Script nạp cuối `<body>` bằng `<script src="js/script.js" defer></script>`; có `<meta name="description">` và `<title>` rõ ràng.
- Tên thư mục/tệp đặt bằng tiếng Anh theo quy định nộp bài; riêng tên class CSS tuân theo đúng đề bài (`.the-dk`, `.tb`, `.loi`, `.ok`), bổ sung `.field`, `.mo-ta` cho bố cục.

## Installation

Không cần cài thư viện bên ngoài vì bài chỉ dùng HTML, CSS và JavaScript thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex17/` trên trình duyệt, hoặc mở trực tiếp tệp `ex17/index.html`.

## Usage

Mở `ex17/index.html` bằng trình duyệt. Nhập Họ và tên, Email, Mật khẩu, Xác nhận mật khẩu — mỗi ô được kiểm tra ngay khi gõ và hiển thị `✓ Hợp lệ` hoặc `✗ Lý do cụ thể` bên dưới. Bấm nút **Đăng ký** để kiểm tra toàn bộ biểu mẫu; nếu còn lỗi, ô lỗi đầu tiên được focus, nếu hợp lệ hết thì cả 4 ô đều báo `✓ Hợp lệ`.

Cấu trúc thư mục:

```
ex17/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Mở trang lần đầu | Biểu mẫu trống, không ô nào có viền xanh/đỏ và không có dòng thông báo nào |
| Bấm **Đăng ký** khi để trống cả 4 ô | Cả 4 ô viền đỏ nền hồng kèm `✗ ... không được để trống`; focus nhảy về ô **Họ và tên**; trang không tải lại |
| Nhập Họ và tên `A` rồi `   ` | Lần lượt báo `✗ Họ và tên phải có ít nhất 2 ký tự` và `✗ Họ và tên không được để trống` (khoảng trắng bị `trim()`) |
| Nhập Họ và tên `Nguyễn Văn An` | Ô viền xanh, dòng thông báo xanh `✓ Hợp lệ` |
| Nhập Email `an.nv` | `✗ Email không hợp lệ (thiếu ký tự @)` |
| Nhập Email `an.nv@` | `✗ Email không hợp lệ (thiếu tên miền)` — đúng như hình minh họa đề bài |
| Nhập Email `an.nv@tlu` | `✗ Email không hợp lệ (tên miền chưa đúng, ví dụ: an.nv@tlu.edu.vn)` |
| Nhập Email `an.nv@tlu.edu.vn` | Ô viền xanh `✓ Hợp lệ` |
| Nhập Mật khẩu `123` rồi `123456` | Lần lượt `✗ Mật khẩu phải có ít nhất 6 ký tự` và `✓ Hợp lệ` |
| Nhập Xác nhận mật khẩu khác với Mật khẩu | `✗ Mật khẩu xác nhận không khớp với mật khẩu` |
| Đang khớp, sửa Mật khẩu thành chuỗi khác | Ô Xác nhận tự chuyển sang `✗ Mật khẩu xác nhận không khớp với mật khẩu` dù chưa sửa lại ô này |
| Nhập đủ 4 trường hợp lệ rồi bấm **Đăng ký** | Cả 4 ô viền xanh và đều hiển thị `✓ Hợp lệ`; trang đứng yên (sự kiện `submit` đã được chặn) |
| Thu nhỏ cửa sổ dưới 520px | Thẻ co theo màn hình, padding giảm, chữ trong ô nhập và nút là 16px, không có thanh cuộn ngang |
| Bật chế độ tối của hệ điều hành/trình duyệt | Nền trang, thẻ, ô nhập và chữ chuyển tông tối; màu xanh/đỏ báo lỗi và màu cam nút vẫn rõ |

Kiểm tra thêm DOM và mã nguồn:

- Tệp CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, script nạp bằng `defer`; biểu mẫu có `novalidate`, `aria-labelledby`, `aria-describedby`; mỗi ô nhập có `label for` trùng `id`, `aria-required="true"`, vùng thông báo có `role="status"`, `aria-live="polite"`, `aria-describedby` và được JavaScript cập nhật `aria-invalid` theo kết quả kiểm tra.
- `input.loi` viền `2px solid #dc2626`, nền `#fef2f2`; `input.ok` viền `2px solid #16a34a`, nền `#ffffff`; `.tb.loi` chữ `#dc2626`; `.tb.ok` chữ `#16a34a`; nút nền `#c2410c`, chữ trắng, rộng 100%, bo góc 8px.
- Không dùng `eval`/`innerHTML`; thông báo đặt bằng `textContent`; không có `href="#"` hay tài nguyên ngoài.

## Screenshots

![Giao diện biểu mẫu đăng ký tài khoản kèm thông báo hợp lệ và báo lỗi](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
