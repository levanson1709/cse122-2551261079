# Bài 12 – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Description

Trang mô phỏng tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu, xử lý hoàn toàn bằng JavaScript thuần:

- Tờ lịch `section.calendar-sheet#ketqua` (có `aria-label`, `aria-live="polite"`) gồm 4 dòng: năm (đỏ, 14px), tháng (xanh, 18px), số ngày (đỏ, 52px, in đậm) và thứ trong tuần (xanh, 18px).
- Thứ trong tuần được tính tự động bằng `new Date(year, monthIndex, day)` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- Lời chào `p.greeting#loi-chao` in nghiêng màu đỏ, lấy giờ thực tế bằng `new Date().getHours()`: “Chào buổi sáng!” trước 12h, “Chào buổi chiều!” từ 12h đến 17h, “Chào buổi tối!” từ 18h.
- Biểu mẫu `#formlich` (đặt trong `section.form-section` có `aria-label`, gắn `aria-labelledby` tới tiêu đề ẩn “Tra cứu lịch”) viền xanh `2px solid #1565C0`, gồm 3 ô nhập Ngày, Tháng, Năm đều có nhãn hiển thị trực quan, `aria-required="true"` và nút “In lịch”; sự kiện `submit` được chặn bằng `event.preventDefault()` nên lịch cập nhật ngay, không tải lại trang.
- Kiểm tra dữ liệu ngày, tháng, năm chặt chẽ: bắt buộc nhập đủ, đúng số nguyên trong miền Ngày 1–31, Tháng 1–12, Năm 1900–2100 và kiểm tra ngày có thật (chặn 31/02, 29/02 năm không nhuận…).
- Thông báo lỗi hiển thị nội tuyến tại `#error-message` (`role="alert"`, `aria-live="polite"`) ngay dưới biểu mẫu; ô nhập lỗi được đánh dấu `aria-invalid="true"`, viền đỏ và tự focus, thông báo tự xóa khi người dùng nhập lại.
- Tên class dùng tiếng Anh (`app-card`, `calendar-sheet`, `form-field`, `error-message`…), có `h1`/`h2` ẩn cho cây tiêu đề liên tục, `<meta name="description">` và nạp script bằng `defer`.
- Khởi tạo sẵn theo ngày hiện tại, responsive dưới 440px và hỗ trợ dark mode bằng `@media (prefers-color-scheme: dark)`.

## Installation

Không cần cài thêm thư viện vì bài dùng HTML, CSS và JavaScript thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex12/` trên trình duyệt. Cách nhanh khác là mở trực tiếp `ex12/index.html` trong trình duyệt.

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
│   ├── Nen.gif
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt (nhập giá trị vào 3 ô rồi bấm **In lịch**):

| Trường hợp | Dữ liệu nhập (Ngày/Tháng/Năm) | Kết quả mong đợi |
| --- | --- | --- |
| Ngày mặc định | 24/12/2026 | Tờ lịch hiển thị 2026 – Tháng 12 – 24 – Thứ Năm |
| Ngày hợp lệ | 01/01/2025 | Tờ lịch hiển thị Thứ Tư, không có thông báo lỗi |
| Ngày cuối năm | 31/12/2026 | Tờ lịch hiển thị Thứ Năm |
| Năm nhuận | 29/02/2024 | Hợp lệ, tờ lịch hiển thị 29 – Tháng 2 – Thứ Năm |
| Năm không nhuận | 29/02/2025 | Lỗi nội tuyến: “Ngày 29/2/2025 không tồn tại. Vui lòng kiểm tra lại.” |
| Ngày không tồn tại | 31/02/2026 | Lỗi nội tuyến: “Ngày 31/2/2026 không tồn tại. Vui lòng kiểm tra lại.” |
| Tháng 30 ngày | 31/04/2026 | Lỗi nội tuyến: “Ngày 31/4/2026 không tồn tại. Vui lòng kiểm tra lại.” |
| Ngày ngoài miền | 32/01/2026 | Lỗi: “Ngày phải là số nguyên từ 1 đến 31.”, ô Ngày có `aria-invalid` |
| Tháng ngoài miền | 15/13/2026 | Lỗi: “Tháng phải là số nguyên từ 1 đến 12.”, ô Tháng được focus |
| Năm ngoài miền | 15/01/1899 hoặc 15/01/2101 | Lỗi: “Năm phải là số nguyên từ 1900 đến 2100.” |
| Bỏ trống | để trống Ngày/Tháng/Năm | Lỗi “Vui lòng nhập Ngày/Tháng/Năm.” tương ứng |
| Xóa lỗi khi sửa | Nhập lại sau khi báo lỗi | Thông báo lỗi biến mất và `aria-invalid` được gỡ |
| Không tải lại trang | Bấm In lịch nhiều lần | URL không đổi, lịch cập nhật ngay |
| Lời chào | Đổi giờ hệ thống qua 6h, 12h, 18h | Hiển thị đúng “Chào buổi sáng/chiều/tối!” |
| Responsive | Thu nhỏ dưới 440px | Nút “In lịch” tự xuống dòng, không tràn ngang |
| Dark mode | Bật chế độ tối của hệ điều hành/trình duyệt | Nền, tờ lịch, ô nhập và thông báo lỗi chuyển tông tối dễ đọc |

## Screenshots

![Giao diện ứng dụng in lịch tờ](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
