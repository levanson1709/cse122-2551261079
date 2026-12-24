# Bài 15 – Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Description

Trang mô phỏng máy tính bỏ túi hoạt động thực tế bằng HTML, CSS Grid và JavaScript thuần, không dùng ảnh ngoài:

- Vỏ `.may-tinh` rộng 320px, nền `#111827`, bo góc 16px, đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`.
- Màn hình `.man-hinh` nền `#022c22`, chữ `#4ade80`, phông `"Courier New", monospace`, căn phải, gồm 2 dòng: `.phep-tinh` hiển thị biểu thức đang nhập (ví dụ `12 + 8 × 3`) và `.ket-qua` hiển thị kết quả cỡ lớn 34px (ví dụ `36`).
- Bàn phím `.luoi-phim` là lưới 4 cột × 5 hàng (`grid-template-columns: repeat(4, 1fr)`, `gap: 9px`) gồm 19 phím: số 0–9 và dấu `.` nền `#25313F` (phím `0` dùng `.rong` với `grid-column: span 2`), phép tính `+ − × ÷ % ( )` nền `#0D6EFD`, nút `C` xoá sạch nền `#DC2626`, nút `=` tính kết quả nền `#16A34A`.
- Nút `( )` thông minh: tự mở ngoặc khi bắt đầu hoặc sau toán tử, tự đóng ngoặc khi còn ngoặc chưa đóng, và thêm `×(` khi đặt sau một giá trị.
- Biểu thức được tính bằng bộ phân tích đệ quy tự viết (`docBieuThuc`, `docHang`, `docNhan`, `docNguyenTo`), không dùng `eval`; hỗ trợ ưu tiên nhân/chia/chia lấy dư trước cộng/trừ, dấu ngoặc, số thập phân và dấu âm; chia cho 0 hoặc biểu thức sai hiển thị “Lỗi”.
- Kết quả được làm tròn 12 chữ số có nghĩa để tránh sai số dấu phẩy động (ví dụ `0.1 + 0.2 = 0.3`), có xem trước kết quả khi đang nhập và hỗ trợ cả bàn phím vật lý (số, `+ - * / % ( )`, `Enter`/`=`, `Backspace`, `Esc`/`C`).
- Responsive dưới 360px; các phím có `aria-label` và trạng thái `:hover`, `:active`, `:focus-visible`.

## Usage

Mở trực tiếp `ex15/index.html` bằng trình duyệt hoặc chạy static server (ví dụ `npx serve ex15`). Bấm các phím trên màn hình hoặc dùng bàn phím vật lý để nhập biểu thức, nhấn `=` (hoặc `Enter`) để tính kết quả, nhấn `C` (hoặc `Esc`) để xoá sạch.

Cấu trúc thư mục:

```
ex15/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── preview.png
└── readme.md
```

## Screenshots

![Giao diện ứng dụng máy tính bỏ túi](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
