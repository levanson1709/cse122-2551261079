# Bài 24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Description

Trang bảng giá khoá học gồm 3 gói dịch vụ (**Starter**, **Pro**, **Team**) xây dựng hoàn toàn bằng HTML5 và CSS3 thuần (không sử dụng Bootstrap). Ba thẻ có chiều cao bằng nhau với nút hành động thẳng hàng ở đáy, trong đó gói **Pro** ở giữa được làm nổi bật bằng viền chàm, đổ bóng màu và nâng cao bằng `translateY(-10px)`.

## Installation

Không cần cài đặt thư viện bên ngoài vì bài chỉ dùng HTML5 và CSS3 thuần. Cần trình duyệt hiện đại; Node.js chỉ cần nếu muốn chạy static server.

```bash
git clone https://github.com/levanson1709/cse122-2551261079.git
cd cse122-2551261079
npm install
npm start
```

Sau đó mở `http://localhost:3000/ex24/` trên trình duyệt, hoặc mở trực tiếp `ex24/index.html`.

## Usage

Mở `ex24/index.html` trên trình duyệt hoặc chạy `npm start`. Rê chuột vào từng thẻ để thấy hiệu ứng chuyển động mượt mà; các nút hành động (“Bắt đầu”, “Đăng ký ngay”, “Liên hệ”) liên kết trực tiếp tới các trang thực hành tương ứng trong kho bài tập.

## Features

- **Lưới CSS Grid 3 cột đều cao:** `.plans` dùng `grid-template-columns: repeat(3, 1fr)`, `gap: 20px`, `align-items: stretch`; mỗi thẻ `.plan` dùng Flexbox dọc với `.feature-list { flex: 1; }` giúp các nút ở đáy thẳng hàng tuyệt đối.
- **Làm nổi bật gói phổ biến (`.plan.hot`):** Viền `2px solid #4F46E5`, nâng thẻ `transform: translateY(-10px)`, đổ bóng `0 18px 40px rgba(79, 70, 229, 0.22)` và nút chính màu `#4F46E5` chữ trắng.
- **Đúng nội dung cập nhật đề bài:** Đủ 3 gói Starter (`0 đ`), Pro (`499 k/tháng`, gồm **Bootstrap 6**), Team (`1.2 tr/tháng`), badge `.tag` bo tròn `999px` (`#EEF2FF` / `#4338CA`), mức giá `36px` đậm `800`.
- **Accessibility, Responsive & Dark Mode:** Liên kết có đích thực tế (không `href="#"`), `:hover`, `:focus-visible`, `prefers-reduced-motion`, chuyển về 1 cột và bỏ `translateY` khi `≤ 768px`, hỗ trợ `@media (prefers-color-scheme: dark)`.

## Project Structure

```text
ex24/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── preview.png
└── README.md
```

## Testing

- Trên desktop: 3 thẻ cao bằng nhau, nút ở đáy thẳng hàng; gói Pro nổi bật với viền `#4F46E5`, đổ bóng màu chàm và nhô cao `10px`.
- Gói Pro liệt kê đủ 4 quyền lợi gồm `Bootstrap 6`; giá và đơn vị nhỏ đúng định dạng.
- Rê chuột hoặc nhấn `Tab` qua các nút: hiển thị trạng thái `:hover` và `:focus-visible`.
- Thu nhỏ màn hình `≤ 768px`: lưới chuyển sang 1 cột, gói Pro bỏ `translateY`, không tràn ngang.
- Bật dark mode hệ điều hành: bảng giá chuyển tông tối dễ đọc, không có lỗi console.

## Screenshots

![Giao diện bảng giá khoá học 3 gói](images/preview.png)

## Author

- **Họ tên:** Lê Văn Sơn
- **Mã sinh viên:** 2551261079
- **Học phần:** CSE122 – Lập trình web
