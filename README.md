# Ứng Dụng Bảng Kiểm Đánh Giá Đồng Đẳng - Ngữ Văn THPT (Khối 10 & 12)

Ứng dụng Web dành cho học sinh THPT thực hiện chấm điểm và đánh giá đồng đẳng (Peer Review) cho bài viết môn Ngữ văn theo chương trình Giáo dục phổ thông 2018.

---

## 🌟 Tính Năng Nổi Bật

1. **Chuẩn hóa 15 tiêu chí đánh giá theo SGK:**
   - **Khối 12:** Kiểu bài *Viết bài văn nghị luận về một vấn đề liên quan đến tuổi trẻ*.
   - **Khối 10:** Kiểu bài *Viết bài luận thuyết phục người khác từ bỏ một thói quen hay quan niệm*.
2. **Quy đổi điểm tự động theo thang 10 chuẩn:**
   - **Nhóm 1 (Cấu trúc Mở – Thân – Kết):** 10 tiêu chí chi tiết $\times$ 10 điểm = 100 điểm $\rightarrow$ Quy đổi tối đa **5,0 điểm**.
   - **Nhóm 2 (Kĩ năng viết, thực hiện hướng dẫn & chữ viết):** 5 tiêu chí chi tiết $\times$ 10 điểm = 50 điểm $\rightarrow$ Quy đổi tối đa **5,0 điểm**.
   - **Tổng điểm chung cuộc:** $\text{Nhóm 1} + \text{Nhóm 2} = \mathbf{10,0\text{ điểm}}$.
3. **Quản lý danh sách học sinh theo Số thứ tự (STT):**
   - Đã đồng bộ sẵn dữ liệu **288 học sinh** từ 6 lớp học: `10A01`, `10A17`, `10A18`, `12A08`, `12A13`, `12A21`.
   - Hiển thị danh sách chọn tên dạng `01. Nguyễn Văn An`, tự động chống chọn trùng tên chính mình.
4. **Phản hồi rút kinh nghiệm chuyên sâu:**
   - Bắt buộc điền 4 mục: Điểm sáng học hỏi được, Yêu cầu cần cải thiện, Phần làm tốt nhất, Bài học rút ra.
5. **Giao diện tối ưu di động:**
   - Nút bấm chạm thang điểm 1–10 to rõ, dễ thao tác trên màn hình điện thoại thông minh.
   - Thanh tổng hợp điểm cố định ở đáy màn hình (Sticky Bottom Bar) hiển thị điểm số và tiến độ chấm theo thời gian thực.
   - Màn hình biên lai xác nhận thành công sau khi gửi để học sinh chụp ảnh minh chứng.
6. **Đồng bộ đám mây:**
   - Kết nối trực tiếp qua Google Apps Script Web App và lưu trữ vào Google Sheets.

---

## 🚀 Kích Hoạt GitHub Pages Miễn Phí (Dành cho Giáo viên)

Sau khi đưa repository này lên GitHub:
1. Vào mục **Settings** của repository trên GitHub.
2. Tại thanh điều hướng bên trái, chọn **Pages**.
3. Tại phần **Build and deployment** $\rightarrow$ **Branch**:
   - Chọn nhánh **`main`** (hoặc `master`).
   - Thư mục chọn **`/(root)`**.
   - Bấm **Save**.
4. Chờ 1–2 phút, GitHub Pages sẽ cấp cho bạn một đường link dạng:
   `https://duyban86-svg.github.io/<ten-repo>/`
5. Tạo mã QR từ đường link này để học sinh quét và làm bài trực tiếp trên điện thoại.

---

## 📁 Cấu Trúc Dự Án

- `index.html`: Giao diện ứng dụng web một trang (Single Page App).
- `Code.gs`: Mã nguồn Google Apps Script xử lý cơ sở dữ liệu trên Google Sheets.
- `DanhSach_HocSinh_CacLop.csv`: Bảng danh sách 288 học sinh kèm STT của 6 lớp.
- `danhSachHocSinh.json`: Dữ liệu JSON học sinh phân theo lớp.
- `HUONG_DAN_TRIEN_KHAI.md`: Tài liệu hướng dẫn thiết lập hệ thống từ A - Z.
