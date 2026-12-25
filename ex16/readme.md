# Bài 16 – Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Description

Trang ứng dụng quản lý việc cần làm bằng HTML, CSS và JavaScript thuần, không dùng ảnh ngoài hay thư viện bên ngoài:

- Thẻ `<article class="ung-dung">` rộng 600px, nền `#FFFFFF`, bo góc 12px, `overflow: hidden`, đổ bóng `0 14px 34px rgba(0, 0, 0, 0.1)`, đặt giữa nền tím nhạt.
- `<header>` nền tím `#6d28d9`, chữ trắng, padding `18px 24px`, gồm tiêu đề "Danh sách việc cần làm" và dòng mô tả "Thêm việc mới, đánh dấu hoàn thành hoặc xoá — tất cả bằng JavaScript."
- Biểu mẫu `<form class="thanh-nhap" novalidate>` gồm `<label class="sr-only" for="ten-viec-moi">Tên công việc mới</label>` (nhãn ẩn dành cho trình đọc màn hình), ô nhập `flex: 1` (placeholder "Hoàn thành bài tập Lập trình Web") và nút "Thêm" nền `#6d28d9`; thuộc tính `novalidate` tắt bong bóng kiểm tra mặc định để JavaScript tự bỏ qua chuỗi rỗng; bấm nút hoặc nhấn `Enter` đều thêm việc và xoá trắng ô nhập.
- Danh sách `<ul class="danh-sach">` gồm các `<li tabindex="0">` với 3 phần: ô vuông bo góc `.o-kiem` bên trái, tên việc `.ten-viec` ở giữa, nút `<button class="nut-xoa" aria-label="Xoá việc: …">Xoá</button>` bên phải (nền `#fde2e2`, chữ `#b91c1c`, bo góc 6px, padding `5px 12px`; `aria-label` nêu rõ tên công việc để trình đọc màn hình phân biệt từng nút).
- Mỗi dòng có viền dưới `1px dashed #ede9fe`; khi hoàn thành thêm class `.done`: `.o-kiem` tô kín màu `#6d28d9` kèm dấu tích trắng, `.ten-viec` gạch ngang và chuyển màu xám `#9ca3af`.
- Dòng `.chan-trang` tự cập nhật số việc chưa hoàn thành theo mẫu "Còn X việc chưa hoàn thành".
- Dữ liệu khởi tạo gồm 3 việc: "Đọc chương HTML5 cơ bản" (đã hoàn thành), "Làm bài tập CSS Grid", "Quay video OBS nộp bài".
- JavaScript dùng mảng trạng thái `danhSachCongViec`, hàm `taoMucCongViec()` và `veDanhSach()` (dùng `DocumentFragment` + `replaceChildren`) để vẽ lại danh sách; ủy quyền sự kiện `click` trên `<ul>` để phân biệt bấm nút `.nut-xoa` (xoá việc) hay bấm vào dòng/ô kiểm (đảo trạng thái `hoanThanh`). Người dùng bàn phím `Tab` tới từng dòng (`tabindex="0"`, có viền `:focus-visible` tím) rồi nhấn `Enter` hoặc `Space` để đảo trạng thái hoàn thành mà vẫn giữ focus ở dòng đó. Ô nhập được `trim()`, bỏ qua chuỗi rỗng và giới hạn `maxlength="120"`.
- Có `<meta name="description">`, script nạp bằng `defer`, CSS variables trong `:root`, `@media (max-width: 520px)` cho màn hình nhỏ và `@media (prefers-color-scheme: dark)` cho dark mode; danh sách và chân trang dùng `aria-live="polite"`, ô kiểm trang trí có `aria-hidden="true"`, nút xoá có `aria-label` kèm tên việc.
- Tên thư mục/tệp đặt bằng tiếng Anh theo quy định nộp bài; riêng tên class CSS tuân theo đúng đề bài (`.ung-dung`, `.thanh-nhap`, `.o-kiem`, `.ten-viec`, `.nut-xoa`, `.chan-trang`, `li.done`), bổ sung thêm `.danh-sach` cho thẻ `<ul>`.

## Installation

Không cần cài thư viện bên ngoài vì bài dùng HTML, CSS và JavaScript thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js nếu muốn dùng static server qua `package.json` ở thư mục gốc.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex16/` trên trình duyệt, hoặc mở trực tiếp tệp `ex16/index.html`.

## Usage

Mở `ex16/index.html` bằng trình duyệt. Nhập tên việc vào ô nhập rồi bấm nút **Thêm** hoặc nhấn `Enter` để thêm việc mới; bấm vào bất kỳ dòng nào (hoặc ô vuông `.o-kiem`) để đánh dấu hoàn thành / bỏ hoàn thành; bấm nút **Xoá** ở cuối dòng để xoá việc đó. Có thể thao tác hoàn toàn bằng bàn phím: `Tab` tới một dòng rồi nhấn `Enter`/`Space` để đảo trạng thái hoàn thành, `Tab` tới nút **Xoá** rồi nhấn `Enter`/`Space` để xoá. Số việc chưa hoàn thành ở chân trang tự động cập nhật sau mỗi thao tác.

Cấu trúc thư mục:

```
ex16/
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
| Mở trang lần đầu | 3 dòng: "Đọc chương HTML5 cơ bản" (`.done`, gạch ngang), "Làm bài tập CSS Grid", "Quay video OBS nộp bài"; chân trang "Còn 2 việc chưa hoàn thành" |
| Nhập `Việc mới thử` rồi bấm **Thêm** | Danh sách có 4 dòng, dòng cuối là "Việc mới thử", ô nhập được xoá trắng và giữ focus, chân trang "Còn 3 việc chưa hoàn thành" |
| Nhập toàn khoảng trắng rồi bấm **Thêm** | Không thêm dòng mới (dùng `trim()`), không hiện bong bóng kiểm tra mặc định (`novalidate`), danh sách giữ nguyên |
| Nhấn `Enter` trong ô nhập | Thêm việc y như bấm nút **Thêm** (sự kiện `submit` của form) |
| `Tab` tới dòng "Làm bài tập CSS Grid" rồi nhấn `Enter` hoặc `Space` | Dòng đảo trạng thái hoàn thành, chân trang cập nhật và focus vẫn ở đúng dòng đó; nhấn lại để bỏ hoàn thành |
| Bấm vào dòng "Làm bài tập CSS Grid" | Dòng nhận class `.done`, ô kiểm tím có dấu tích, tên việc gạch ngang và xám; chân trang giảm còn "Còn 2 việc chưa hoàn thành" |
| Bấm lại vào ô kiểm hoặc dòng đó | Bỏ class `.done`, chân trang tăng lại "Còn 3 việc chưa hoàn thành" |
| Bấm **Xoá** ở dòng "Đọc chương HTML5 cơ bản" (đang hoàn thành) | Dòng bị xoá khỏi danh sách; chân trang vẫn "Còn 3 việc chưa hoàn thành" vì việc đã hoàn thành không được đếm |
| Xoá hết tất cả các dòng | Danh sách trống, chân trang "Còn 0 việc chưa hoàn thành" |
| Nhập tên dài 120 ký tự | Ô nhập chặn tại 120 ký tự nhờ `maxlength`, thêm bình thường |

Kiểm tra thêm giao diện và mã nguồn:

- Thẻ `.ung-dung` rộng tối đa 600px, căn giữa; header tím `#6d28d9` chữ trắng; nút **Thêm** tím `#6d28d9`; nút **Xoá** nền `#fde2e2`, chữ `#b91c1c`; viền các dòng `1px dashed #ede9fe`.
- Thu nhỏ cửa sổ dưới 520px: thẻ co theo chiều ngang, padding và khoảng cách giảm, không xuất hiện thanh cuộn ngang.
- Bật chế độ tối của hệ điều hành/trình duyệt: nền trang, thẻ, ô nhập và chữ đổi sang tông tối, màu tím chủ đạo và trạng thái `.done` vẫn rõ.
- Kiểm tra DOM: script có `defer`, có `<meta name="description">`, form có `novalidate`, ô nhập có `<label for="ten-viec-moi">` ẩn bằng `.sr-only`, mỗi `<li>` có `tabindex="0"`, nút xoá có `aria-label` dạng "Xoá việc: [tên việc]", không có ảnh hay tài nguyên ngoài, không dùng `eval`/`innerHTML` để chèn tên việc (dùng `textContent`).

## Screenshots

![Giao diện ứng dụng danh sách việc cần làm](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
