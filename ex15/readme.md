# Bài 15 – Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Description

Trang mô phỏng máy tính bỏ túi hoạt động thực tế bằng HTML, CSS Grid và JavaScript thuần, không dùng ảnh ngoài:

- Vỏ `.calculator` rộng 320px, nền `#111827`, bo góc 16px, đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`.
- Màn hình `.screen` nền `#022c22`, chữ `#4ade80`, phông `"Courier New", monospace`, căn phải, gồm 2 dòng: `.expression` hiển thị biểu thức đang nhập (ví dụ `12 + 8 × 3`) và `.result` hiển thị kết quả cỡ lớn 34px (ví dụ `36`).
- Bàn phím `.keypad` là lưới 4 cột × 5 hàng (`grid-template-columns: repeat(4, 1fr)`, `gap: 9px`) gồm 19 phím: số 0–9 và dấu `.` dùng `.btn-number` nền `#25313F` (phím `0` thêm class `.span-two` với `grid-column: span 2`), phép tính `+ − × ÷ % ( )` dùng `.btn-operator` nền `#0D6EFD`, nút `C` xoá sạch dùng `.btn-clear` nền `#DC2626`, nút `=` tính kết quả dùng `.btn-equals` nền `#16A34A`.
- Nút `( )` thông minh: tự mở ngoặc khi bắt đầu hoặc sau toán tử, tự đóng ngoặc khi còn ngoặc chưa đóng, và thêm `×(` khi đặt sau một giá trị.
- Biểu thức được tính bằng bộ phân tích đệ quy tự viết (`docBieuThuc`, `docHang`, `docNhan`, `docNguyenTo`), không dùng `eval`; hỗ trợ ưu tiên nhân/chia/chia lấy dư trước cộng/trừ, dấu ngoặc, số thập phân và dấu âm; chia cho 0 hoặc biểu thức sai hiển thị “Lỗi”.
- Kết quả được làm tròn 12 chữ số có nghĩa để tránh sai số dấu phẩy động (ví dụ `0.1 + 0.2 = 0.3`), có xem trước kết quả khi đang nhập và hỗ trợ cả bàn phím vật lý (số, `+ - * / % ( )`, `Enter`/`=`, `Backspace`, `Esc`/`C`).
- Tên class dùng tiếng Anh (`page-wrapper`, `calculator`, `screen`, `expression`, `result`, `keypad`, `btn-number`, `btn-operator`, `btn-equals`, `btn-clear`, `span-two`), có `<meta name="description">`, script nạp bằng `defer`, responsive dưới 360px, dark mode qua `@media (prefers-color-scheme: dark)`; các phím có `aria-label` và trạng thái `:hover`, `:active`, `:focus-visible`.

## Installation

Không cần cài thêm thư viện vì bài dùng HTML, CSS và JavaScript thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex15/` trên trình duyệt. Cách nhanh khác là mở trực tiếp `ex15/index.html` trong trình duyệt.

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

## Testing

Kiểm tra thủ công trên trình duyệt (bấm phím trên giao diện hoặc gõ bàn phím):

| Biểu thức nhập | Kết quả mong đợi |
| --- | --- |
| `12 + 8 × 3` rồi `=` | `36` (ưu tiên nhân trước cộng) |
| `(2 + 3) × 4` rồi `=` | `20` |
| `2 × (3 + 4)` rồi `=` | `14` (nút `( )` tự thêm `×(`, tự đóng ngoặc) |
| `10 % 3` rồi `=` | `1` (chia lấy dư) |
| `0.1 + 0.2` rồi `=` | `0.3` (làm tròn 12 chữ số có nghĩa) |
| `1 ÷ 0` rồi `=` | `Lỗi` |
| `−5 × −3` rồi `=` | `15` (dấu âm đầu biểu thức và sau toán tử) |
| Bấm `C` hoặc `Esc` | Xóa sạch biểu thức, màn hình kết quả về `0` |
| `Backspace` | Xóa ký tự cuối của biểu thức đang nhập |
| Gõ bàn phím `7 * ( 2 + 1 )` rồi `Enter` | Biểu thức `7 × (2 + 1)`, kết quả `21` |
| Nhập `1..2` | Chỉ nhận một dấu chấm cho mỗi số |

Kiểm tra thêm giao diện và mã nguồn:

- Mở trang thấy bàn phím 19 phím, lưới 4 cột × 5 hàng, phím `0` chiếm 2 cột, màu phím số/operator/clear/equal đúng mô tả.
- Ở màn rộng quan sát kết quả xem trước ngay khi nhập; hover/active/focus-visible hoạt động rõ.
- Thu nhỏ dưới 360px: vỏ máy tính co trong khung, phím cao 46px, không tràn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền trang tối hơn, màu vỏ/màn hình/phím giữ đúng thiết kế.
- Kiểm tra DOM: script có `defer`, có `<meta name="description">`, không còn class tiếng Việt cũ (`khung-trang`, `may-tinh`, `man-hinh`, `phep-tinh`, `ket-qua`, `luoi-phim`, `so`, `op`, `bang`, `xoa`, `rong`).

## Screenshots

![Giao diện ứng dụng máy tính bỏ túi](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
