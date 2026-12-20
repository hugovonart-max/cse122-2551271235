# CSE122 — Thực Hành Lập Trình Web (2551271235)

Kho lưu trữ bài tập thực hành học phần **Phát triển ứng dụng Web cơ bản (CSE122)**, được tổ chức chuẩn hóa theo quy chuẩn nộp bài trên hệ thống **KTZSmartLMS**.

---

## 1. Giới thiệu (Description)

Dự án bao gồm hệ thống các bài thực hành từ cơ bản đến nâng cao về **HTML5**, **JavaScript tương tác (DOM, Events, Timers, Form Validation)**, **CSS3 Hiện Đại (CSS Grid, Grid Template Areas, Custom Properties, Filters, Transitions)** và **Bootstrap 6 Responsive UI**.

Mỗi bài tập được đặt độc lập trong một thư mục `exNN/` tuân thủ nghiêm ngặt cấu trúc chuẩn:
- `index.html`: Cấu trúc ngữ nghĩa HTML5 (`lang="vi"`, hỗ trợ trợ năng `aria-*`).
- `css/style.css`: Định dạng giao diện với biến CSS (`:root`), hiệu ứng chuyển trạng thái mượt và thiết kế đáp ứng (`@media`).
- `js/script.js`: Xử lý nghiệp vụ tương tác phía trình duyệt bằng Vanilla JavaScript (`'use strict'`).
- `images/`: Tài nguyên hình ảnh tĩnh tối ưu kèm thuộc tính kích thước tường minh (`width`, `height`).

---

## 2. Danh mục bài tập theo chương (Project Structure)

### Chương 2 — Lập trình tương tác với JavaScript (`ex12` – `ex17`)

| Thư mục | Bài tập | Kỹ thuật trọng tâm |
| :--- | :--- | :--- |
| `ex12` | **Ứng dụng In lịch tờ** | `Date`, `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, lời chào theo giờ hệ thống, `event.preventDefault()`. |
| `ex13` | **Đồng hồ số điện tử LED** | Tách chữ số hàng chục/đơn vị, cập nhật ảnh GIF thời gian thực mỗi giây với `setInterval`. |
| `ex14` | **6 Kỳ quan thiên nhiên Việt Nam** | Kết xuất thẻ `<article class="the">` từ mảng đối tượng JavaScript kết hợp lưới `CSS Grid` 3 cột. |
| `ex15` | **Máy tính bỏ túi (Calculator)** | Bàn phím `CSS Grid` 4×5 (`grid-column: span 2`), bộ phân tích cú pháp biểu thức toán học an toàn. |
| `ex16` | **Quản lý việc cần làm (To-do List)** | Quản lý mảng trạng thái công việc, thêm/xóa/đánh dấu hoàn thành (`done`) và bộ đếm tự động. |
| `ex17` | **Kiểm tra dữ liệu biểu mẫu** | Client-side Form Validation thời gian thực (`input` & `submit`), Regex Email và đối chiếu mật khẩu. |

### Chương 3 — CSS3 Hiện Đại: Bố cục & Hiệu ứng nâng cao (`ex18` – `ex24`)

| Thư mục | Bài tập | Kỹ thuật trọng tâm |
| :--- | :--- | :--- |
| `ex18` | **Bài viết “Bông điên điển”** | Bố cục báo chí `grid-template-columns: 2fr 1fr`, chữ rơi `p:first-of-type::first-letter`, danh sách `<aside>` 2 cột (`columns: 2`). |
| `ex19` | **Địa danh “Mũi Né”** | Bố cục 2 cột `300px 1fr`, tiêu đề đổ bóng nổi khối (`text-shadow`), hộp nội dung viền nét đứt (`2px dashed`). |
| `ex20` | **Phòng thí nghiệm hiệu ứng ảnh** | 13 hiệu ứng `CSS3 Filter`, `Transform` (`scaleX`/`scaleY`), bộ lọc `<svg><filter id="song">` và chữ ánh kim `background-clip: text`. |
| `ex21` | **Cổng thông tin 4 vùng** | Bản đồ vùng `grid-template-areas: "banner banner banner" "menu main qc"` và quy tắc `@media` đáp ứng 1 cột. |
| `ex22` | **Giao diện Sáng / Tối (Dark/Light)** | Hệ thống biến màu `:root` & `body.toi`, công tắc gạt `.cong-gat` điều khiển bằng JavaScript kèm `transition` mượt. |
| `ex23` | **Thư viện ảnh Hover Zoom** | Lưới 3 cột, cắt tràn `overflow: hidden`, phóng to `.o-anh:hover img { transform: scale(1.12); }` và lớp phủ gradient đáy. |
| `ex24` | **Bảng giá dịch vụ 3 gói (Pricing)** | CSS thuần `repeat(3, 1fr)`, thẻ Flexbox đồng chiều cao, làm nổi bật `.plan.hot` với `translateY(-10px)` và responsive `≤ 768px`. |

### Chương 4 — Thiết kế giao diện Responsive với Bootstrap 6 (`ex25` – `ex30`)

| Thư mục | Bài tập | Kỹ thuật trọng tâm |
| :--- | :--- | :--- |
| `ex25` | **Trang du lịch Navbar & Grid** | Bootstrap `6.0.0-alpha.2` (ES Module), Navbar co giãn với `<dialog class="drawer drawer-end">`, Hero tiện ích và lưới `row g-7` + `md:col-4`. |
| `ex26` | **Form đăng ký CLB Lập trình Web** | Lưới biểu mẫu `form.row.g-5` + `md:col-6`, trường `.form-field`, `<select class="form-control">`, `.radio` / `.check`, `data-bs-validate` và xử lý `.alert.theme-success` bằng JavaScript. |
| `ex27` | **Trang sản phẩm du lịch (Card, Dialog & Accordion)** | Lưới thẻ `sm:col-6 lg:col-4`, hộp thoại `<dialog class="dialog">` cập nhật động qua sự kiện `show.bs.dialog` và Accordion native `<details name="ac">`. |
| `ex28` | **Trình chiếu ảnh Carousel & Tabs** | `div.carousel.carousel-overlay.slide` kèm chú thích định vị tuyệt đối, thanh `.carousel-overlay-controls` và `ul.nav.nav-pills` + `.tab-content`. |
| `ex29` | **Bảng dữ liệu sinh viên & Phân trang** | Bảng đáp ứng `.table-responsive`, `<thead data-bs-theme="dark">`, huy hiệu `.badge.theme-*` và thanh phân trang `.pagination` tương tác chuyển trang. |
| `ex30` | **Bảng điều khiển quản trị Admin Dashboard** | Khung toàn màn hình `.container-fluid.px-0 > .row.g-0.min-vh-100`, sidebar cố định `230px` (`.bg-inverse`), 4 thẻ KPI kèm `.progress` và `.list-group-flush`. |

---

## 3. Hướng dẫn cài đặt & Chạy thử (Installation & Usage)

1. Sao chép kho mã nguồn về máy:
   ```bash
   git clone https://github.com/hugovonart-max/cse122-2551271235.git
   cd cse122-2551271235
   ```
2. Mở trực tiếp tệp `index.html` trong thư mục bài tập bất kỳ (ví dụ `ex22/index.html` – `ex30/index.html`) bằng trình duyệt hiện đại hoặc tiện ích **Live Server** trên VS Code.

---

## 4. Thông tin tác giả (Author & Contact)

- **Mã sinh viên**: `2551271235`
- **Học phần**: CSE122 — Phát triển ứng dụng Web cơ bản
- **GitHub**: [@hugovonart-max](https://github.com/hugovonart-max)
- **Repository**: [https://github.com/hugovonart-max/cse122-2551271235](https://github.com/hugovonart-max/cse122-2551271235)
