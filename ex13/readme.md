# Bài 13 – Đồng hồ số điện tử thời gian thực

## Description

Trang đồng hồ số LED chạy theo giờ hệ thống và tự cập nhật mỗi giây bằng JavaScript thuần:

- Khung đồng hồ `.digital-clock#dong-ho` nền đen `#000000`, bo góc 8px, hiển thị 6 chữ số theo định dạng `hh:mm:ss` ghép từ 8 ảnh GIF: 6 ảnh số trong `images/00.gif` – `images/09.gif` và 2 ảnh dấu hai chấm `images/haicham.gif`.
- Mỗi chữ số được tách hàng chục bằng `Math.floor(n / 10)` và hàng đơn vị bằng `n % 10` để ánh xạ tới đúng tệp ảnh `00.gif` – `09.gif`.
- Hai dấu hai chấm nhấp nháy theo giây: ảnh có class `colon`, ẩn ở giây lẻ bằng class `is-hidden` (`visibility: hidden`).
- Hàm `capNhat()` chạy ngay khi tải trang và lặp lại mỗi giây nhờ `setInterval(capNhat, 1000)`; script được nạp bằng `defer`.
- Hộp lời chào `.greeting#loi-chao` nền trắng, chữ đỏ `#C62828`, in nghiêng, cỡ 22px: “Chào buổi sáng!” trước 12h, “Chào buổi chiều!” từ 12h đến 17h, “Chào buổi tối!” từ 18h.
- Tên class dùng tiếng Anh (`clock-wrapper`, `digital-clock`, `greeting`, `colon`, `is-hidden`), có `<meta name="description">`, giao diện responsive dưới 420px, dark mode qua `@media (prefers-color-scheme: dark)`; ảnh chữ số có `alt=""` và đồng hồ có `aria-label` cập nhật theo giờ thực.

## Installation

Không cần cài thêm thư viện vì bài dùng HTML, CSS, JavaScript thuần và ảnh GIF đi kèm. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex13/` trên trình duyệt. Cách nhanh khác là mở trực tiếp `ex13/index.html` trong trình duyệt.

## Usage

Mở trực tiếp `ex13/index.html` bằng trình duyệt hoặc chạy static server (ví dụ `npx serve ex13`). Đồng hồ tự chạy theo giờ máy, không cần bấm nút.

Cấu trúc thư mục:

```
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 00.gif
│   ├── ...
│   ├── 09.gif
│   ├── haicham.gif
│   └── preview.png
└── readme.md
```

## Testing

Kiểm tra thủ công trên trình duyệt:

- Mở trang thấy đồng hồ nền đen với 8 ảnh GIF (6 chữ số + 2 dấu hai chấm) hiển thị đúng giờ hiện tại dạng `hh:mm:ss`.
- Quan sát 3–4 giây: giây tăng đều mỗi giây; dấu hai chấm hiện ở giây chẵn và ẩn ở giây lẻ (kiểm tra class `colon is-hidden`).
- Kiểm tra hàng chục/đơn vị: khi phút hoặc giây qua `09 → 10` ảnh đổi đúng từ `00.gif`/`09.gif` sang `10.gif`.
- `aria-label` của `#dong-ho` cập nhật đúng `Đồng hồ điện tử hh:mm:ss` theo từng giây.
- Hộp lời chào hiển thị đúng theo giờ hệ thống: trước 12h “Chào buổi sáng!”, 12h–17h “Chào buổi chiều!”, từ 18h “Chào buổi tối!”; chữ đỏ, nền trắng, in nghiêng, tiếng Việt không lỗi dấu.
- Thu nhỏ cửa sổ dưới 420px: ảnh chữ số cao 40px, hộp lời chào thu gọn, không tràn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền trang tối hơn, đồng hồ và hộp lời chào giữ đúng màu theo đề bài.
- Kiểm tra DOM: script có thuộc tính `defer`, có `<meta name="description">`, không còn class tiếng Việt cũ (`khung-dong-ho`, `dong-ho`, `chao`, `hai-cham`, `an`).

## Screenshots

![Giao diện đồng hồ số điện tử thời gian thực](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
