# HƯỚNG DẪN TRIỂN KHAI VÀ SỬ DỤNG ỨNG DỤNG ĐÁNH GIÁ ĐỒNG ĐẲNG NGỮ VĂN (KHỐI 10 & 12)

Tài liệu hướng dẫn chi tiết dành cho giáo viên để cài đặt, cấu hình Google Sheets và đưa ứng dụng Web vào sử dụng trên lớp học trong 3 - 5 phút.

---

## I. TỔNG QUAN HỆ THỐNG

Ứng dụng phục vụ việc chấm điểm và đánh giá đồng đẳng (bạn học chấm chéo bài viết cho nhau) theo đúng chuẩn sách giáo khoa môn Ngữ văn:
- **Ngữ văn 12:** Kiểu bài *Viết bài văn nghị luận về một vấn đề liên quan đến tuổi trẻ*.
- **Ngữ văn 10:** Kiểu bài *Viết bài luận thuyết phục người khác từ bỏ một thói quen hay quan niệm*.

### Cấu trúc thang điểm và tiêu chí:
1. **Nhóm 1 (Cấu trúc Mở – Thân – Kết):** 10 tiêu chí chi tiết (từ 1.1 đến 5.2) $\times$ thang 10 = 100 điểm $\rightarrow$ **Quy đổi tối đa 5,0 điểm** (Tổng / 20).
2. **Nhóm 2 (Kĩ năng viết, thực hiện hướng dẫn & chữ viết):** 5 tiêu chí chi tiết (từ 6.1 đến 7.2) $\times$ thang 10 = 50 điểm $\rightarrow$ **Quy đổi tối đa 5,0 điểm** (Tổng / 10).
3. **Tổng điểm chung cuộc:** $\text{Nhóm 1} + \text{Nhóm 2} = \mathbf{10,0\text{ điểm}}$.
4. **Phần II (Phản hồi rút kinh nghiệm):** 4 mục nhận xét bắt buộc (Điểm sáng, Cần cải thiện, Điểm làm tốt nhất, Bài học rút ra).

---

## II. QUY TRÌNH THIẾT LẬP 3 BƯỚC

### BƯỚC 1: CẤU HÌNH GOOGLE SHEETS & APPS SCRIPT

1. Truy cập [Google Drive](https://drive.google.com/) và tạo một tệp **Google Sheets** (Google Trang tính) mới. Đặt tên tệp ví dụ: `Danh_Gia_Dong_Dang_Ngu_Van_2026`.
2. Trên thanh thực đơn, chọn **Tiện ích mở rộng (Extensions)** $\rightarrow$ **Apps Script**.
3. Trong trình soạn thảo mã Apps Script:
   - Xóa bỏ toàn bộ nội dung mặc định trong tệp `Code.gs`.
   - Mở tệp `Code.gs` trong thư mục dự án này, sao chép toàn bộ mã nguồn và dán vào.
   - Bấm biểu tượng chiếc đĩa mềm **(Lưu dự án / Save)** hoặc nhấn tổ hợp phím `Ctrl + S`.
4. **Khởi tạo cơ sở dữ liệu:**
   - Trên thanh công cụ phía trên (bên cạnh nút Gỡ lỗi/Chạy), chọn hàm **`khoiTaoBangTinh`**.
   - Bấm nút **Chạy (Run)**.
   - Google sẽ yêu cầu cấp quyền: Bấm **Xem xét quyền (Review Permissions)** $\rightarrow$ Chọn tài khoản Google của bạn $\rightarrow$ Bấm **Nâng cao (Advanced)** $\rightarrow$ Chọn **Đi tới ... (không an toàn)** $\rightarrow$ Bấm **Cho phép (Allow)**.
   - Khi chạy xong, quay lại tab Google Sheets, bạn sẽ thấy hệ thống tự động tạo 3 trang tính chuẩn:
     + **`DanhSach_HS`:** Quản lý danh sách học sinh theo 3 cột `STT | Lop | Ho_Ten`.
     + **`KetQua_DanhGia`:** Nơi tiếp nhận toàn bộ bài nộp và phản hồi tự động từ Web App.
     + **`TongHop_Diem`:** Bảng tự động tính điểm trung bình của mỗi học sinh bằng công thức mảng.

---

### BƯỚC 2: XUẤT BẢN GOOGLE APPS SCRIPT LẤY ĐƯỜNG DẪN KẾT NỐI

1. Vẫn tại giao diện Google Apps Script, bấm nút **Triển khai (Deploy)** màu xanh ở góc trên bên phải màn hình $\rightarrow$ Chọn **Tùy chọn triển khai mới (New deployment)**.
2. Tại cửa sổ hiện ra:
   - Bấm biểu tượng bánh răng **Chọn loại (Select type)** $\rightarrow$ Chọn **Ứng dụng web (Web app)**.
   - Mục **Mô tả (Description):** Ghi chú ví dụ: `Phien ban 1.0`.
   - Mục **Thực thi dưới dạng (Execute as):** Giữ nguyên là **Tôi (Me)**.
   - Mục **Ai có quyền truy cập (Who has access):** Bắt buộc chọn **Bất kỳ ai (Anyone)** *(Nếu chọn "Chỉ mình tôi" thì học sinh sẽ không thể gửi kết quả được)*.
3. Bấm **Triển khai (Deploy)**.
4. Google sẽ cung cấp một **URL ứng dụng web (Web app URL)** có dạng:
   `https://script.google.com/macros/s/AKfycb.../exec`
5. Bấm **Sao chép (Copy)** đường dẫn URL này.

---

### BƯỚC 3: GẮN ĐƯỜNG DẪN VÀO TỆP `index.html` & PHÁT HÀNH

1. Mở tệp `index.html` bằng trình soạn thảo văn bản (Notepad, VS Code...).
2. Tìm đến dòng số khoảng 400 có đoạn:
   ```javascript
   const SCRIPT_URL = "DAN_LINK_WEB_APP_CUA_THAY_VAO_DAY";
   ```
3. Đường dẫn Web App hiện tại của hệ thống:
   ```javascript
   const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzWEaJm4DhJGJWKlHWbenS7CcNGGNupNcevPRU9yDKyf0a_jCttqTQ7mOX6vuGfV7siDA/exec";
   ```
   *(Đường dẫn trên đã được gắn sẵn vào tệp `index.html` và đã kiểm tra kết nối API thành công tới Google Sheets)*.
4. Lưu tệp `index.html`.

#### Các cách phát hành ứng dụng tới học sinh:
- **Cách 1 (Tối ưu nhất - Đưa lên GitHub Pages):**
  + Tải tệp `index.html` lên một kho lưu trữ GitHub công khai và bật tính năng GitHub Pages.
  + Bạn sẽ có đường dẫn ngắn gọn (ví dụ: `https://ten-thay.github.io/danh-gia-dong-dang/`).
  + Tạo mã QR từ đường dẫn này chiếu lên màn hình máy chiếu hoặc gửi qua Zalo lớp để học sinh mở trực tiếp trên điện thoại.
- **Cách 2 (Sử dụng trực tiếp tệp):**
  + Học sinh hoặc giáo viên có thể mở trực tiếp tệp `index.html` trên trình duyệt máy tính trong phòng tin học hoặc gửi qua thư mục chia sẻ nội bộ.

---

## III. HƯỚNG DẪN NHẬP DANH SÁCH HỌC SINH MỚI

Khi vào năm học mới hoặc có danh sách lớp mới từ sổ điểm Excel:
1. Mở trang tính Google Sheets của bạn $\rightarrow$ Chọn trang **`DanhSach_HS`**.
2. Xóa các dòng dữ liệu mẫu ban đầu (từ dòng 2 trở xuống).
3. Sao chép trực tiếp 3 cột từ bảng Excel của trường theo đúng thứ tự:
   - **Cột A:** Số thứ tự (`STT`, ví dụ: 1, 2, 3...)
   - **Cột B:** Tên lớp (`Lop`, ví dụ: `12A1`, `12A2`, `10A1`...)
   - **Cột C:** Họ và tên học sinh (`Ho_Ten`, ví dụ: `Nguyễn Văn An`)
4. Dán vào trang `DanhSach_HS`.
5. **Ứng dụng tự động cập nhật:** Học sinh khi mở lại Web App và chọn Khối / Lớp sẽ thấy danh sách tên lớp và tên học sinh được cập nhật ngay lập tức mà không cần sửa lại bất kỳ dòng mã nào.

---

## IV. CÁCH THEO DÕI VÀ XUẤT ĐIỂM TỔNG HỢP

- **Trang `KetQua_DanhGia`:** Lưu trữ chi tiết từng lượt chấm (thời gian nộp, tên người chấm, tác giả bài viết, điểm từng tiêu chí trong số 15 tiêu chí, lời nhận xét chi tiết).
- **Trang `TongHop_Diem`:** Tự động thống kê:
  + Số lượt bài viết của mỗi học sinh được bạn chấm chéo.
  + Điểm trung bình Nhóm 1 (thang 5,0).
  + Điểm trung bình Nhóm 2 (thang 5,0).
  + **Điểm tổng kết chung cuộc (thang 10,0).**
- Trong trường hợp 1 bài viết được 2 hoặc 3 bạn cùng chấm chéo, hệ thống sẽ tự động tính điểm trung bình cộng của các lượt chấm đó để đảm bảo tính khách quan và công bằng nhất.
