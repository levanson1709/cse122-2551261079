# Bài 15 – Ứng dụng Máy tính bỏ túi đơn giản

## Description

Ứng dụng máy tính bỏ túi xây dựng bằng HTML5, CSS Grid 4×5 và JavaScript thuần. Ứng dụng sử dụng bộ phân tích biểu thức đệ quy an toàn (không dùng `eval`), hỗ trợ thứ tự ưu tiên phép toán, dấu ngoặc đơn thông minh, xem trước kết quả và nhập trực tiếp từ bàn phím vật lý.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài chỉ dùng HTML, CSS và JavaScript thuần. Cần trình duyệt hiện đại; Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex15/` trên trình duyệt, hoặc mở trực tiếp `ex15/index.html`.

## Usage

Mở `ex15/index.html` trên trình duyệt. Nhấn trực tiếp các nút trên bàn phím máy tính hoặc gõ bằng bàn phím vật lý (`0–9`, `.`, `,`, `+`, `-`, `*`, `/`, `%`, `(`, `)`, `Enter`/`=`, `Backspace`, `C`/`Escape`).

## Features

- **Bố cục chuẩn đặc tả:** Vỏ máy tính rộng `320px`, nền `#111827`, bo góc `16px`; màn hình `#022c22`, chữ `#4ade80`, font monospace; lưới bàn phím `4 × 5` với nút `0` rộng 2 cột, toán tử `#0d6efd`, nút `C` `#dc2626`, nút `=` `#16a34a`.
- **Parser biểu thức an toàn:** Không sử dụng `eval` hay `new Function`; xử lý đúng độ ưu tiên `()` → dấu âm đơn nguyên → `×`, `÷`, `%` → `+`, `−`; chặn chia 0 và số thập phân sai.
- **Xử lý edge case mượt mà:** Chống nối hai toán tử xung đột (như `12+−` đổi sang `×` → `12×`), giữ nhất quán dấu `−` Unicode khi tính tiếp từ kết quả âm, làm tròn sai số dấu phẩy động (`0.1 + 0.2 = 0.3`).
- **Accessibility, Responsive & Dark Mode:** Màn hình kết quả có `aria-live="polite"` và `aria-atomic="true"`, đầy đủ `aria-label` cho nút toán tử/chức năng, `:focus-visible`, responsive dưới 360px và dark mode.

## Project Structure

```text
ex15/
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

| Biểu thức / thao tác | Kết quả mong đợi |
| --- | --- |
| `12 + 8 × 3 =` | `36` |
| `(2 + 3) × 4 =` | `20` |
| `2(3 + 4) =` | Tự chèn `×(` → `14` |
| `10 % 3 =` | `1` |
| `0.1 + 0.2 =` | `0.3` |
| `1 ÷ 0 =` | `Lỗi` |
| `12 + −` rồi bấm `×` | Chuyển thành `12 ×` (không sinh `12 + ×`) |
| `0 − 5 =` rồi `+ 2 =` | Hiển thị `−5 + 2`, kết quả `-3` |
| `C` / `Escape` / `Backspace` | Xóa sạch hoặc xóa từng ký tự |

## Screenshots

![Giao diện ứng dụng máy tính bỏ túi](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
