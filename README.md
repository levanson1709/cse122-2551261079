# CSE122 – Kho bài tập Lập trình web

## Description

Repository chứa các bài tập HTML5/CSS3/JavaScript của học phần **CSE122 – Lập trình web**. Mỗi bài nằm trong một thư mục `exNN` với cấu trúc `index.html`, `css/style.css` và `js/script.js` (nếu có); bài nào cần ảnh thì để trong `images/` và dùng đường dẫn tương đối, không phụ thuộc ảnh ngoài.

| Thư mục | Nội dung chính | Kỹ thuật nổi bật |
| --- | --- | --- |
| `ex01` | Bài thơ “Bốn mùa” | Flexbox căn giữa, màu chữ, `hr` tùy biến, dark mode |
| `ex02` | Giới thiệu tour Trung Hoa | Ảnh Vạn Lý Trường Thành lưu cục bộ, `float` ảnh, gradient, bóng đổ, dark mode |
| `ex03` | Bài viết Vịnh Hạ Long | Ảnh lưu cục bộ, drop cap `::first-letter`, `.sapo`, dark mode |
| `ex04` | Đà Nẵng – thành phố đáng sống | Drop cap, ảnh `object-fit: cover`, dark mode |
| `ex05` | Công ty Hoa tươi Nhân Ái | Grid 2 cột, kiểu danh sách vuông/tròn, dark mode |
| `ex06` | Bảng món ngon Hà Nội | Grid ảnh + bảng, dòng kẻ xen kẽ, dark mode |
| `ex07` | Khuyến mãi dầu gội Double Rich | Danh sách lồng nhau, bullet `::before`, dark mode |
| `ex08` | Trang tin “Ai? Cái gì? Ở đâu?” | Sidebar + main, anchor nội trang, dark mode |
| `ex09` | CV online 2 cột | Grid `280px 1fr`, avatar chữ tròn, chip kỹ năng, dark mode |
| `ex10` | Biểu mẫu liên hệ khách hàng | Form HTML5, label liên kết, lưới 2 cột, responsive, dark mode |
| `ex11` | Thư viện ảnh danh thắng Việt Nam | `figure`/`figcaption`, lưới 3 cột, ảnh đồng cao 170px, `loading="lazy"`, hover nhấc thẻ, footer nguồn ảnh, dark mode |
| `ex12` | Ứng dụng in lịch tờ | `Date`, `Intl.DateTimeFormat`, kiểm tra ngày, lỗi nội tuyến, dark mode |
| `ex13` | Đồng hồ số điện tử thời gian thực | `setInterval`, tách hàng chục/đơn vị, ảnh GIF LED nhấp nháy |
| `ex14` | Trang chuyên đề 6 kỳ quan thiên nhiên Việt Nam | Kết xuất thẻ từ mảng đối tượng, CSS Grid 3 cột × 2 hàng |
| `ex15` | Máy tính bỏ túi đơn giản | CSS Grid 4×5, parser biểu thức an toàn không dùng `eval` |
| `ex16` | Ứng dụng quản lý việc cần làm (To-do List) | DOM động với `DocumentFragment`, ủy quyền sự kiện, trạng thái `.done`, đếm việc chưa hoàn thành, dark mode |
| `ex17` | Biểu mẫu đăng ký tài khoản có kiểm tra dữ liệu | Kiểm tra phía trình duyệt theo thời gian thực, thông báo lỗi nội tuyến `✗`/`✓`, trạng thái `.loi`/`.ok`, dark mode |
| `ex18` | Bài viết “Bông điên điển” | Bố cục 2 cột CSS Grid, drop cap `::first-letter`, hộp phụ chia cột `columns: 2`, dark mode |
| `ex19` | Trang giới thiệu Mũi Né | Lưới ảnh 300px + nội dung, tiêu đề đổ bóng, khung viền nét đứt, từ nhấn mạnh, dark mode |
| `ex20` | Phòng thí nghiệm hiệu ứng ảnh | Radio ẩn + `:has()`, 13 hiệu ứng `filter`/`transform`, SVG `feTurbulence` + `feDisplacementMap`, GIF động, dark mode |
| `ex25` | Demo navbar Bootstrap 5 | Bootstrap CDN, SVG icon |

Tất cả các bài `ex01`–`ex20` đều có `readme.md` riêng gồm các mục Description, Installation, Usage, Testing, Screenshots, Author kèm ảnh chụp trong `images/preview.png`; dùng CSS variables, `@media` responsive và `@media (prefers-color-scheme: dark)` cho dark mode, đồng thời có `<meta name="description">`, tiêu đề trang mô tả đúng nội dung và ảnh có `alt`. Các bài `ex01`–`ex08` giữ tên class tiếng Việt theo đề gốc (`.continer`, `.banner`, `.baiviet`, `.bocuc`, `.khung`…), ảnh đều lưu cục bộ trong `images/`. Từ `ex10` đến `ex15`, toàn bộ tên class CSS dùng tiếng Anh, script (nếu có) nạp bằng `defer`; riêng `ex12` có nhãn hiển thị trực quan, khối `section` ngữ nghĩa, vùng thông báo lỗi nội tuyến và kiểm tra chặt Ngày/Tháng/Năm. Các bài `ex16`–`ex20` dùng đúng tên class tiếng Việt theo yêu cầu của đề (`ex16`: `.ung-dung`, `.thanh-nhap`, `.o-kiem`, `.ten-viec`, `.nut-xoa`, `.chan-trang`, `li.done`; `ex17`: `.the-dk`, `.tb`, `.loi`, `.ok`; `ex18`: `.post`, `.cot-bai`, `.left-column`, `.article-image`, `.hop-phu`; `ex19`: `.bai-viet`, `.hero-image`, `.right-column`, `.noi-dung`, `.nhan-do`; `ex20`: `.phong-thi-nghiem`, `.khung-anh`, `.stage-image`, `.tagline`, `.thanh-nut`, `.effect-radio`, `.effect-btn`) nhưng tên thư mục/tệp vẫn đặt bằng tiếng Anh; `ex18`–`ex20` không dùng JavaScript.

## Installation

Không cần cài thư viện bên ngoài vì toàn repo là HTML/CSS/JS thuần. Cần trình duyệt hiện đại (Chrome, Edge, Firefox, Safari); cài Node.js (khuyến nghị 18+) nếu muốn dùng static server qua `package.json`.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Lệnh `npm start` chạy `npx --yes serve .` và phục vụ repo tại `http://localhost:3000`. Nếu không muốn dùng Node.js, chỉ cần mở trực tiếp `exNN/index.html` trong trình duyệt.

Cấu trúc tệp cấu hình ở gốc repo:

```
cse122-2551261079/
├── package.json     # metadata + script start/serve
├── .gitignore       # bỏ qua node_modules/, .env, dist/, .vscode/...
├── README.md
└── ex01/ ... ex20/, ex25/
```

## Usage

Mở trực tiếp tệp `index.html` của từng bài bằng trình duyệt, hoặc chạy static server từ thư mục gốc:

```bash
npm start
# hoặc: npx serve .
```

Sau đó truy cập `http://localhost:3000/ex01/`, `http://localhost:3000/ex02/`, `http://localhost:3000/ex03/`, `http://localhost:3000/ex04/`, `http://localhost:3000/ex05/`, `http://localhost:3000/ex06/`, `http://localhost:3000/ex07/`, `http://localhost:3000/ex08/`, `http://localhost:3000/ex09/`, `http://localhost:3000/ex10/`, `http://localhost:3000/ex11/`, `http://localhost:3000/ex12/`, `http://localhost:3000/ex13/`, `http://localhost:3000/ex14/`, `http://localhost:3000/ex15/`, `http://localhost:3000/ex16/`, `http://localhost:3000/ex17/`, `http://localhost:3000/ex18/`, `http://localhost:3000/ex19/`, `http://localhost:3000/ex20/`.

Ảnh xem trước:

- [ex01 – Bài thơ Bốn mùa](ex01/images/preview.png)
- [ex02 – Tour du lịch Trung Hoa](ex02/images/preview.png)
- [ex03 – Bài viết Vịnh Hạ Long](ex03/images/preview.png)
- [ex04 – Đà Nẵng thành phố đáng sống](ex04/images/preview.png)
- [ex05 – Công ty Hoa tươi Nhân Ái](ex05/images/preview.png)
- [ex06 – Các món ngon Hà Nội](ex06/images/preview.png)
- [ex07 – Khuyến mãi dầu gội Double Rich](ex07/images/preview.png)
- [ex08 – Trang tin Ai? Cái gì? Ở đâu?](ex08/images/preview.png)
- [ex09 – CV online](ex09/images/preview.png)
- [ex10 – Biểu mẫu liên hệ](ex10/images/preview.png)
- [ex11 – Thư viện ảnh danh thắng](ex11/images/preview.png)
- [ex12 – Ứng dụng in lịch tờ](ex12/images/preview.png)
- [ex13 – Đồng hồ số thời gian thực](ex13/images/preview.png)
- [ex14 – 6 kỳ quan thiên nhiên Việt Nam](ex14/images/preview.png)
- [ex15 – Máy tính bỏ túi](ex15/images/preview.png)
- [ex16 – Danh sách việc cần làm](ex16/images/preview.png)
- [ex17 – Biểu mẫu đăng ký có kiểm tra dữ liệu](ex17/images/preview.png)
- [ex18 – Bài viết Bông điên điển](ex18/images/preview.png)
- [ex19 – Trang giới thiệu Mũi Né](ex19/images/preview.png)
- [ex20 – Phòng thí nghiệm hiệu ứng ảnh](ex20/images/preview.png)

## Testing

Mỗi bài có mục **Testing** chi tiết trong `exNN/readme.md`. Một số trường hợp kiểm thử chính:

| Bài | Kiểm thử tiêu biểu |
| --- | --- |
| `ex01` | Khung thơ nền vàng nhạt căn giữa; tiêu đề đỏ trên dải hồng; khổ 1/3 xanh, khổ 2 đỏ; dưới 600px co theo màn hình; dark mode hoạt động |
| `ex02` | Ảnh Vạn Lý Trường Thành tải từ `images/bac-kinh.jpg` (không cần mạng); ảnh float phải; dưới 640px ảnh bỏ float, rộng 100% |
| `ex03` | Thẻ bài viết căn giữa 2 chiều; sapo nền xanh; drop cap chữ V, H; ảnh tải từ `images/vinh-ha-long.jpg`; dưới 720px ảnh căn giữa phía trên |
| `ex04` | Tiêu đề xanh căn giữa; drop cap chữ Đ, M màu đỏ; chú thích ảnh nền xanh căn phải; dưới 720px nội dung co theo màn hình |
| `ex05` | Grid 2 cột ảnh + nội dung; bullet vuông/tròn; dòng © Copyright; dưới 600px còn 1 cột |
| `ex06` | Bảng đủ 8 món, hàng đầu nền cam, dòng chẵn nền kem; dưới 640px ảnh và bảng xếp 1 cột |
| `ex07` | Hai cột cách nhau bằng đường kẻ dọc; bullet `□` bằng `::before`; ảnh float phải; chính tả “phiếu trúng thưởng”; dưới 640px còn 1 cột |
| `ex08` | 5 liên kết chuyên mục cuộn tới đúng `id` (có cả `#dulich`); ảnh 140px bo góc; dưới 720px chuyên mục dàn ngang phía trên |
| `ex09` | Bố cục 2 cột → 1 cột dưới 720px; 5 chip kỹ năng; focus/hover liên kết; dark mode |
| `ex10` | Bỏ trống trường bắt buộc bị chặn; email sai định dạng; điện thoại `0987 654 321`/`+84 987 654 321` hợp lệ, `abc`/`12345`/`+84987` bị chặn bởi `pattern="(\+84|0)[0-9\s]{8,14}"`; form có `aria-labelledby`/`aria-describedby`, ô bắt buộc có `aria-required`; vùng `role="status" aria-live="polite"`; nút Nhập lại xóa sạch; 2 cột → 1 cột dưới 640px |
| `ex11` | Đủ 6 `figure/figcaption`, ảnh đúng tên `1-vinh-ha-long.jpg` … `6-phong-nha.jpg`, có `alt`, `loading="lazy"`, `decoding="async"`, cao 170px; `<figcaption>` màu `#94a3b8`; hover nhấc thẻ; footer nguồn ảnh; lưới 3 → 2 cột (<800px) → 1 cột (<540px) |
| `ex12` | Mặc định 24/12/2026 → Thứ Năm; `29/02/2024` hợp lệ; `29/02/2025`, `31/02/2026`, `31/04/2026` báo lỗi nội tuyến; tháng `13` báo “Tháng phải là số nguyên từ 1 đến 12.”; năm `1899`/`2101` báo ngoài miền 1900–2100; bỏ trống báo nhập thiếu; lỗi tự xóa khi sửa; submit không tải lại trang |
| `ex13` | 8 ảnh GIF hiển thị đúng `hh:mm:ss`; giây tăng mỗi giây; dấu hai chấm ẩn ở giây lẻ (class `colon is-hidden`); lời chào đúng khung giờ; responsive <420px |
| `ex14` | Sinh đủ 6 thẻ `article.wonder-card`; tiêu đề là `h2` (không còn `h3`); ảnh có `alt`, `width`/`height`; lưới 3 → 2 → 1 cột; hover nâng thẻ |
| `ex15` | `12 + 8 × 3 = 36`; `(2 + 3) × 4 = 20`; `2 × (3 + 4) = 14`; `10 % 3 = 1`; `0.1 + 0.2 = 0.3`; `1 ÷ 0 = Lỗi`; `C`/`Esc` xóa sạch; `Backspace` xóa ký tự cuối; bàn phím vật lý hoạt động |
| `ex16` | Khởi tạo 3 việc, việc đầu `.done`, chân trang "Còn 2 việc chưa hoàn thành"; thêm việc xóa trắng ô nhập; nhập toàn khoảng trắng bị bỏ qua; bấm dòng/ô kiểm đảo `.done`; nút Xoá xóa đúng việc; chân trang cập nhật theo số việc chưa xong |
| `ex17` | Submit rỗng báo lỗi cả 4 trường và focus Họ tên; email `an.nv@` báo “thiếu tên miền”, `an.nv` báo “thiếu ký tự @”, `an.nv@tlu.edu.vn` hợp lệ; mật khẩu `123` báo “ít nhất 6 ký tự”; xác nhận lệch báo không khớp; sửa mật khẩu tự kiểm lại xác nhận; submit hợp lệ không tải lại trang |
| `ex18` | Bố cục 2 cột (2fr/1fr), drop cap chữ M màu `#E65100`, hộp phụ viền `#2E7D32` chia 2 cột 4/3; dưới 640px còn 1 cột; dưới 420px danh sách còn 1 cột |
| `ex19` | Ảnh 300px bên trái, tiêu đề vàng `#C9A227` có bóng chữ, khung viền nét đứt `#E07B00`, “Phan Thiết”/“Hòn Rơm” đỏ đậm; dưới 760px còn 1 cột; dưới 420px tiêu đề 21px |
| `ex20` | Mặc định chọn Gray; đủ 13 hiệu ứng đổi `filter`/`transform`/`opacity` qua `:has()`; Wave dùng SVG filter `#song`; mỗi lúc chỉ 1 radio được chọn; GIF động tự chạy; điều khiển được bằng bàn phím |
| Toàn repo | Không còn class tiếng Việt ở `ex10`–`ex15` (`ex01`–`ex08` giữ tên class tiếng Việt theo đề gốc, `ex16`–`ex20` dùng tên class tiếng Việt theo đúng yêu cầu của đề); mọi bài có `<meta name="description">`, ảnh có `alt`, không còn URL ảnh ngoài, không còn `href="#"`; script có `defer`; bật dark mode hệ điều hành không làm mất màu đặc trưng của đề bài |

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Trường:** Đại học Thủy lợi (TLU)
- **Học phần:** CSE122 – Lập trình web
- **GitHub:** [levanson1709](https://github.com/levanson1709)
