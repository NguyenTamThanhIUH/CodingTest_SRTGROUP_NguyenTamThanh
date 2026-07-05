# TaskFlow - Ứng dụng Quản lý Công việc (Todo List)
# Ứng viên: Nguyễn Tâm Thành

TaskFlow là một ứng dụng quản lý công việc hiện đại, đẹp mắt và tối ưu hóa hiệu năng, được xây dựng trên nền tảng **React (TypeScript)**, **Vite**, và **Vanilla CSS**. Ứng dụng tích hợp đầy đủ các nghiệp vụ quản lý công việc nâng cao, hỗ trợ Light/Dark mode, Responsive, xử lý dữ liệu và Unit Tests chi tiết.

---

##  Triển khai môi trường online

- Link deployed: https://coding-test-srtgroup-nguyen-tam-tha.vercel.app

---

##  Tính năng Nổi bật

1. **Quản lý công việc cốt lõi**:
   - Thêm công việc với Tiêu đề, Mô tả, Hạn chót và Mức độ ưu tiên (Thấp, Trung bình, Cao).
   - Đánh dấu hoàn thành / chưa hoàn thành nhanh chóng bằng Checkbox.
   - Sửa thông tin trực tiếp (inline edit) với giao diện mượt mà.
   - Xóa công việc với hộp thoại xác nhận.
   
2. **Bộ lọc, Tìm kiếm và Sắp xếp nâng cao**:
   - Tìm kiếm công việc thời gian thực theo tiêu đề hoặc mô tả.
   - Lọc công việc theo trạng thái (Tất cả, Chưa hoàn thành, Đã hoàn thành).
   - Lọc công việc theo mức độ ưu tiên (Tất cả, Cao, Trung bình, Thấp).
   - Sắp xếp linh hoạt theo ngày tạo (Mới nhất/Cũ nhất), hạn chót (Sắp tới hạn), và mức độ ưu tiên.

3. **Phân trang (Pagination)**:
   - Tự động chia trang danh sách công việc (5 công việc trên một trang) giúp giao diện gọn gàng khi số lượng công việc lớn.

4. **Xử lý Dữ liệu & Validation**:
   - Xác thực đầu vào chặt chẽ: tiêu đề không để trống, giới hạn độ dài ký tự (tiêu đề ≤ 100, mô tả ≤ 500 ký tự), hạn chót không được ở quá khứ khi thêm mới/chỉnh sửa.
   - Hệ thống **Toast Notification** hiển thị thông báo phản hồi (thành công, cảnh báo, lỗi) tức thời.
   - Cảnh báo trực quan đối với các công việc đã quá hạn chót.

5. **Giao diện hiện đại & Trải nghiệm người dùng (UI/UX Premium)**:
   - Hỗ trợ **Light/Dark Mode** tự động nhận diện theo hệ điều hành hoặc tùy chỉnh thủ công.
   - Thiết kế theo phong cách **Glassmorphism** tối giản, hiện đại và sang trọng.
   - Các hiệu ứng hover và micro-animations mượt mà giúp ứng dụng trở nên sinh động.
   - Thiết kế **Responsive** tối ưu hóa trên mọi thiết bị: Mobile, Tablet và Desktop.

6. **Lưu trữ dữ liệu**:
   - Tự động lưu và đồng bộ danh sách công việc cũng như trạng thái theme vào **LocalStorage**.

---

##  Công nghệ Sử dụng

- **Frontend Core**: React 19, TypeScript
- **Bundler**: Vite
- **Icons**: Lucide React
- **Styling**: Vanilla CSS (CSS Variables)
- **Testing**: Vitest, React Testing Library, JSDOM

---

##  Hướng dẫn Cài đặt và Chạy Dự án

### Yêu cầu hệ thống
- Máy tính đã cài đặt **Node.js** (Khuyến nghị phiên bản LTS v18 trở lên).
- Trình quản lý gói **npm** (được cài đặt cùng Node.js).

### Bước 1: Cài đặt Dependencies
Mở terminal trong thư mục dự án và chạy lệnh sau để tải các gói thư viện cần thiết:
```bash
npm install
```

### Bước 2: Chạy dự án ở chế độ Phát triển (Development)
Khởi chạy dev server cục bộ:
```bash
npm run dev
```
Sau khi chạy thành công, terminal sẽ hiển thị địa chỉ local (thông thường là `http://localhost:5173`). Bạn có thể mở liên kết này trên trình duyệt.

### Bước 3: Build Production
Biên dịch dự án sang phiên bản tối ưu để triển khai thực tế:
```bash
npm run build
```
Kết quả build sẽ nằm trong thư mục `/dist`. Bạn có thể kiểm tra trước sản phẩm build bằng lệnh:
```bash
npm run preview
```

---

##  Hướng dẫn Chạy Unit Tests

Ứng dụng được viết test case bao phủ toàn diện cho logic nghiệp vụ:
- Xác thực dữ liệu (`validation.test.ts`)
- Logic quản lý state (`useTodos.test.ts`)
- Tương tác UI của form thêm mới (`TodoForm.test.tsx`)

Để chạy kiểm thử tự động, sử dụng lệnh:
```bash
npm run test
```

Hệ thống sẽ chạy Vitest và trả về báo cáo kết quả kiểm thử trên màn hình terminal.
