# Bài 12 – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Description

Ứng dụng mô phỏng tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu theo Ngày – Tháng – Năm, xử lý hoàn toàn bằng HTML5, CSS3 và JavaScript thuần. Trang tự khởi tạo theo ngày hiện tại, tính thứ trong tuần tự động, hiển thị lời chào theo giờ hệ thống và kiểm tra chặt chẽ dữ liệu đầu vào trước khi cập nhật tờ lịch.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài sử dụng HTML, CSS và JavaScript thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); Node.js chỉ cần nếu muốn chạy static server cục bộ.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex12/` trên trình duyệt, hoặc mở trực tiếp tệp `ex12/index.html`.

## Usage

1. Mở `ex12/index.html` trên trình duyệt (hoặc qua static server).
2. Trang tự điền và hiển thị tờ lịch của ngày hiện tại cùng lời chào theo khung giờ.
3. Nhập Ngày (1–31), Tháng (1–12), Năm (1900–2100) vào biểu mẫu và nhấn **In lịch** (hoặc `Enter`) để cập nhật tờ lịch mà không tải lại trang.

## Features

- **Tờ lịch bloc 4 dòng:** Hiển thị năm (đỏ, 14px), tháng (xanh, 18px), ngày (đỏ, 52px, đậm) và thứ trong tuần tính bằng `Date` + `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- **Lời chào theo giờ hệ thống:** Tự động hiển thị “Chào buổi sáng!” (< 12h), “Chào buổi chiều!” (12h–17h), “Chào buổi tối!” (≥ 18h).
- **Kiểm tra dữ liệu chặt chẽ:** Chặn rỗng, ký tự không hợp lệ (`validity.badInput`), chuỗi không phải số nguyên dương (`/^\d+$/` chặn `1e2`, `+5`, `1.0`), ngoài miền 1–31 / 1–12 / 1900–2100 và ngày không tồn tại (29/02 năm không nhuận, 31/02, 31/04…).
- **Accessibility đầy đủ:** Nhãn hiển thị trực quan có dấu `*` bắt buộc, `aria-labelledby`, `aria-describedby` cho mô tả hướng dẫn và gắn động cho trường lỗi, `aria-invalid`, `role="alert"` (`aria-live="assertive"`) cho lỗi và `role="status"` (`aria-live="polite"`) cho trạng thái cập nhật lịch.
- **Responsive & Dark Mode:** Tự xuống dòng hợp lý dưới 440px và hỗ trợ `@media (prefers-color-scheme: dark)` cùng `:focus-visible`.

## Project Structure

```text
ex12/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── Nen.gif
│   └── preview.png
└── README.md
```

## Testing

| Trường hợp | Dữ liệu nhập (Ngày/Tháng/Năm) | Kết quả mong đợi |
| --- | --- | --- |
| Năm nhuận | `29/02/2024` | Hợp lệ, hiển thị Thứ Năm và công bố trạng thái ở `#status-message` |
| Năm không nhuận | `29/02/2025` | Báo lỗi nội tuyến, gắn `aria-invalid="true"` và `aria-describedby="error-message"` |
| Ký hiệu khoa học | `1e2/01/2025` | Bị chặn bởi `/^\d+$/`, báo “Ngày phải là số nguyên từ 1 đến 31.” |
| Nhập liệu lỗi (`badInput`) | Ký tự không hợp lệ | Báo đúng lỗi số nguyên thay vì báo bỏ trống |
| Bỏ trống | Để trống bất kỳ ô nào | Báo “Vui lòng nhập Ngày/Tháng/Năm.” và focus vào ô thiếu |
| Xóa lỗi khi sửa | Gõ lại vào ô bất kỳ | Xóa thông báo lỗi, gỡ `aria-invalid` và `aria-describedby` |
| Responsive & Dark mode | Thu nhỏ < 440px / bật Dark mode | Không tràn ngang, giữ độ tương phản rõ ràng |

## Screenshots

![Giao diện ứng dụng in lịch tờ](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
