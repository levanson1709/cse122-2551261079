# Bài 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Description

Ứng dụng minh họa kỹ thuật chuyển đổi giao diện Sáng / Tối (Light / Dark Mode) bằng hệ thống biến CSS (CSS Custom Properties) kết hợp nút gạt (Toggle Switch) viết bằng JavaScript thuần. Toàn bộ màu nền, màu chữ, thẻ nội dung và viền tự động chuyển mượt nhờ thuộc tính `transition`.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài dùng HTML5, CSS3 và JavaScript thuần. Cần trình duyệt hiện đại; Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex22/` trên trình duyệt, hoặc mở trực tiếp `ex22/index.html`.

## Usage

Mở `ex22/index.html` trên trình duyệt. Nhấn nút gạt ở góc phải thanh đầu trang (hoặc dùng `Tab` + `Enter`/`Space`) để chuyển qua lại giữa chế độ Sáng và chế độ Tối; trạng thái được tự động cập nhật ở dòng cuối trang và ghi nhớ trong `localStorage`.

## Features

- **Hệ thống 5 biến màu ngữ nghĩa đúng đặc tả:**
  - Chế độ Sáng (`:root`): `--bg: #ffffff`, `--text: #0f172a`, `--card-bg: #f1f5f9`, `--border: #e2e8f0`, `--accent: #2563eb`.
  - Chế độ Tối (`body.dark-theme`): `--bg: #0f172a`, `--text: #e2e8f0`, `--card-bg: #1e293b`, `--border: #334155`, `--accent: #60a5fa`.
- **Nút gạt chuẩn Accessibility:** `<button role="switch" aria-checked="true|false">` kích thước `64px × 32px`, bo tròn `999px`, chấm tròn trắng `::after` trượt mượt bằng `transform: translateX(32px)`.
- **3 thẻ thông tin & dòng trạng thái động:** Giải thích nguyên lý Biến CSS, Chuyển đổi bằng JavaScript, Chuyển màu mượt; dòng trạng thái cuối trang dùng `role="status"` và `aria-live="polite"`.
- **Tôn trọng cấu hình hệ thống & Responsive:** Nhận diện `prefers-color-scheme: dark` khi chưa có lựa chọn lưu sẵn, hỗ trợ `prefers-reduced-motion: reduce`, `:hover`, `:focus-visible` và thu gọn hợp lý dưới `540px`.

## Project Structure

```text
ex22/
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

- Khi mở trang: tự đồng bộ theo `localStorage` hoặc chế độ hệ điều hành, cập nhật đúng `aria-checked` và dòng trạng thái cuối trang.
- Bấm nút gạt: thêm/bỏ `body.dark-theme`, chấm tròn trắng trượt mượt sang phải/trái, toàn bộ màu nền/chữ/thẻ đổi mượt trong `0.3s`.
- Tải lại trang: giữ nguyên chế độ người dùng vừa chọn.
- Điều hướng bằng bàn phím `Tab` + `Space`/`Enter`: nút gạt hiện viền `:focus-visible` rõ ràng và chuyển chế độ đúng.
- Thu nhỏ màn hình dưới `540px`: bố cục co gọn, không tràn ngang.

## Screenshots

![Giao diện chuyển đổi chế độ Sáng Tối](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
