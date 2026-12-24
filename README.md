# CSE122 – Kho bài tập Lập trình web

## Description

Repository chứa các bài tập HTML5/CSS3/JavaScript của học phần **CSE122 – Lập trình web**. Mỗi bài nằm trong một thư mục `exNN` với cấu trúc `index.html`, `css/style.css` và `js/script.js` (nếu có); bài nào cần ảnh thì để trong `images/` và dùng đường dẫn tương đối, không phụ thuộc ảnh ngoài.

| Thư mục | Nội dung chính | Kỹ thuật nổi bật |
| --- | --- | --- |
| `ex01` | Bài thơ “Bốn mùa” | Flexbox căn giữa, màu chữ, `hr` tùy biến |
| `ex02` | Giới thiệu tour Trung Hoa | `float` ảnh, gradient, bóng đổ |
| `ex03` | Bài viết Vịnh Hạ Long | Drop cap `::first-letter`, `.sapo` |
| `ex04` | Đà Nẵng – thành phố đáng sống | Drop cap, ảnh `object-fit: cover` |
| `ex05` | Công ty Hoa tươi Nhân Ái | Grid 2 cột, kiểu danh sách vuông/tròn |
| `ex06` | Bảng món ngon Hà Nội | Grid ảnh + bảng, dòng kẻ xen kẽ |
| `ex07` | Khuyến mãi dầu gội Double Rich | Danh sách lồng nhau, bullet `::before` |
| `ex08` | Trang tin “Ai? Cái gì? Ở đâu?” | Sidebar + main, anchor nội trang |
| `ex09` | CV online 2 cột | Grid `280px 1fr`, avatar chữ tròn, chip kỹ năng |
| `ex10` | Biểu mẫu liên hệ khách hàng | Form HTML5, label liên kết, lưới 2 cột, responsive |
| `ex11` | Thư viện ảnh danh thắng Việt Nam | `figure`/`figcaption`, lưới 3 cột, ảnh đồng cao 170px |
| `ex12` | Ứng dụng in lịch tờ | `Date`, `Intl.DateTimeFormat`, submit `preventDefault()` |
| `ex13` | Đồng hồ số điện tử thời gian thực | `setInterval`, tách hàng chục/đơn vị, ảnh GIF LED nhấp nháy |
| `ex14` | Trang chuyên đề 6 kỳ quan thiên nhiên Việt Nam | Kết xuất thẻ từ mảng đối tượng, CSS Grid 3 cột × 2 hàng |
| `ex15` | Máy tính bỏ túi đơn giản | CSS Grid 4×5, parser biểu thức an toàn không dùng `eval` |
| `ex25` | Demo navbar Bootstrap 5 | Bootstrap CDN, SVG icon |

Các bài từ `ex09` trở đi đều có `readme.md` riêng kèm ảnh chụp giao diện, dùng CSS variables và có `@media` query cho màn hình nhỏ.

## Usage

Mở trực tiếp tệp `index.html` của từng bài bằng trình duyệt, hoặc chạy static server tại thư mục gốc:

```bash
npx serve .
```

Sau đó truy cập `http://localhost:3000/ex10/`, `http://localhost:3000/ex11/`, `http://localhost:3000/ex12/`, `http://localhost:3000/ex13/`, `http://localhost:3000/ex14/`, `http://localhost:3000/ex15/`…

Ảnh xem trước:

- [ex10 – Biểu mẫu liên hệ](ex10/images/preview.png)
- [ex11 – Thư viện ảnh danh thắng](ex11/images/preview.png)
- [ex12 – Ứng dụng in lịch tờ](ex12/images/preview.png)
- [ex13 – Đồng hồ số thời gian thực](ex13/images/preview.png)
- [ex14 – 6 kỳ quan thiên nhiên Việt Nam](ex14/images/preview.png)
- [ex15 – Máy tính bỏ túi](ex15/images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Trường:** Đại học Thủy lợi (TLU)
- **Học phần:** CSE122 – Lập trình web
- **GitHub:** [levanson1709](https://github.com/levanson1709)
