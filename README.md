# CSE122 — Thực Hành Lập Trình Web (2551271235)

Kho lưu trữ bài tập thực hành học phần **Lập trình Web (CSE122)**, được tổ chức chuẩn hóa theo quy chuẩn nộp bài trên hệ thống **KTZSmartLMS**.

---

## 1. Giới thiệu (Description)

Dự án bao gồm hệ thống các bài thực hành từ cơ bản đến nâng cao về **HTML5**, **CSS3** (Flexbox, CSS Grid, Custom Properties, Responsive Design) và **JavaScript tương tác (DOM, Events, Timers, Form Validation)**.

Mỗi bài tập được đặt độc lập trong một thư mục `exNN/` tuân thủ nghiêm ngặt cấu trúc tách biệt 3 tầng:
- `index.html`: Cấu trúc ngữ nghĩa HTML5 (`lang="vi"`, hỗ trợ trợ năng `aria-*`).
- `css/style.css`: Định dạng giao diện với biến CSS (`:root`), hiệu ứng chuyển trạng thái mượt và thiết kế đáp ứng.
- `js/script.js`: Xử lý nghiệp vụ tương tác phía trình duyệt bằng Vanilla JavaScript (`'use strict'`).
- `images/`: Tài nguyên hình ảnh tĩnh tối ưu kèm thuộc tính kích thước tường minh (`width`, `height`).

---

## 2. Cấu trúc thư mục & Danh mục bài tập (Project Structure)

```text
cse122-2551271235/
├── ex01/ ... ex11/          # Chương 1: HTML5 & CSS3 nền tảng - bố cục giao diện
├── ex12/                    # Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/Nen.gif
├── ex13/                    # Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/ (00.gif..09.gif, haicham.gif)
├── ex14/                    # Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/ (1-vinh-ha-long.jpg .. 6-phong-nha.jpg)
├── ex15/                    # Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex16/                    # Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex17/                    # Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── .gitignore
└── README.md
```

### Chi tiết Chương 2 — Lập trình tương tác với JavaScript (`ex12` – `ex17`)

| Thư mục | Bài tập | Kỹ thuật trọng tâm |
| :--- | :--- | :--- |
| `ex12` | **Ứng dụng In lịch tờ** | `Date`, `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, lời chào theo giờ hệ thống, xử lý `submit` với `event.preventDefault()`. |
| `ex13` | **Đồng hồ số điện tử LED** | Tách chữ số hàng chục (`Math.floor(n / 10)`) và đơn vị (`n % 10`), cập nhật ảnh GIF thời gian thực mỗi giây với `setInterval`. |
| `ex14` | **6 Kỳ quan thiên nhiên Việt Nam** | Kết xuất danh sách thẻ `<article class="the">` từ mảng đối tượng JavaScript kết hợp bố cục `CSS Grid` 3 cột đáp ứng. |
| `ex15` | **Máy tính bỏ túi (Calculator)** | Bàn phím `CSS Grid` 4×5 (`grid-column: span 2`), bộ phân tích cú pháp biểu thức toán học an toàn (không dùng `eval`). |
| `ex16` | **Quản lý việc cần làm (To-do List)** | Quản lý mảng trạng thái công việc, thêm/xóa/đánh dấu hoàn thành (`done`) và bộ đếm tự động công việc còn lại. |
| `ex17` | **Kiểm tra dữ liệu biểu mẫu** | Client-side Form Validation thời gian thực (`input` & `submit`), kiểm tra Email bằng Regex, đối chiếu mật khẩu và phản hồi trực quan. |

---

## 3. Hướng dẫn cài đặt & Chạy thử (Installation & Usage)

### Yêu cầu
- Trình duyệt web hiện đại (Google Chrome, Microsoft Edge, Firefox hoặc Safari).
- Không yêu cầu cài đặt thư viện ngoài hay trình biên dịch.

### Cách cài đặt
1. Sao chép kho mã nguồn về máy:
   ```bash
   git clone https://github.com/hugovonart-max/cse122-2551271235.git
   cd cse122-2551271235
   ```
2. Mở trực tiếp tệp `index.html` trong thư mục bài tập bất kỳ (ví dụ `ex12/index.html`) bằng trình duyệt, hoặc khởi chạy qua tiện ích **Live Server** trên VS Code để trải nghiệm.

---

## 4. Thông tin tác giả (Author & Contact)

- **Mã sinh viên**: `2551271235`
- **Học phần**: CSE122 — Lập trình Web
- **GitHub**: [@hugovonart-max](https://github.com/hugovonart-max)
- **Repository**: [https://github.com/hugovonart-max/cse122-2551271235](https://github.com/hugovonart-max/cse122-2551271235)
