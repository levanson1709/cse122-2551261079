# Bài 16 – Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Description

Ứng dụng quản lý danh sách việc cần làm (To-do List) viết bằng HTML5, CSS3 và JavaScript thuần. Người dùng có thể thêm công việc mới, đánh dấu hoàn thành/chưa hoàn thành, xóa công việc và theo dõi số việc còn lại theo thời gian thực.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài chỉ sử dụng HTML, CSS và JavaScript thuần. Cần trình duyệt hiện đại; Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex16/` trên trình duyệt, hoặc mở trực tiếp `ex16/index.html`.

## Usage

1. Mở `ex16/index.html` trên trình duyệt (trang khởi tạo sẵn 3 công việc mẫu).
2. Nhập tên việc mới vào ô nhập rồi bấm **Thêm** hoặc nhấn `Enter`.
3. Nhấn vào dòng công việc (hoặc dùng `Tab` + `Enter`/`Space`) để bật/tắt trạng thái hoàn thành.
4. Nhấn nút **Xoá** để xóa công việc tương ứng khỏi danh sách.

## Features

- **Quản lý trạng thái bằng mảng & DOM động:** Kết xuất danh sách bằng `DocumentFragment` + `replaceChildren` và gán nội dung bằng `textContent` (an toàn XSS).
- **Ủy quyền sự kiện (Event Delegation):** Xử lý nhấn bật/tắt `.done` và xóa công việc ngay trên `.todo-list`, đồng thời cập nhật bộ đếm `"Còn X việc chưa hoàn thành"`.
- **Accessibility chuẩn hóa:** Mỗi mục tách riêng nút bật/tắt `.todo-toggle` (`aria-pressed="true|false"`) và nút `.delete-btn` (`aria-label` nêu rõ tên việc), không lồng phần tử tương tác trong `<li>`; nhãn ẩn `.sr-only` cho ô nhập và `role="status"` cho chân trang.
- **CSS tổ chức & giao diện chuẩn đặc tả:** Toàn bộ tên class bằng tiếng Anh (`.todo-app`, `.todo-form`, `.todo-list`, `.todo-toggle`, `.todo-checkbox`, `.todo-text`, `.delete-btn`, `.todo-footer`, `li.done`), dùng CSS variables kể cả `--shadow`, responsive dưới 520px và hỗ trợ dark mode.

## Project Structure

```text
ex16/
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

- Khởi tạo sẵn 3 công việc mẫu (việc đầu có `.done`, chân trang hiển thị `"Còn 2 việc chưa hoàn thành"`).
- Thêm việc mới: xuất hiện ở cuối danh sách, ô nhập tự xóa trắng và giữ focus; nhập toàn khoảng trắng bị bỏ qua.
- Bấm vào tên việc hoặc ô kiểm: đảo class `.done` và thuộc tính `aria-pressed`, cập nhật số việc chưa hoàn thành.
- Bấm nút **Xoá**: xóa đúng mục và cập nhật lại chỉ số cũng như bộ đếm.
- Điều hướng bằng bàn phím `Tab`, `Enter`, `Space` hoạt động mượt với viền `:focus-visible`.
- Thu nhỏ màn hình dưới 520px và bật dark mode: giao diện cân đối, dễ đọc.

## Screenshots

![Giao diện ứng dụng danh sách việc cần làm](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
