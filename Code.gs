/**
 * ====================================================================================
 * HỆ THỐNG THU THẬP & TỔNG HỢP ĐÁNH GIÁ ĐỒNG ĐẲNG NGỮ VĂN 10 & 12 (CÓ SỐ THỨ TỰ STT)
 * ====================================================================================
 * 
 * HƯỚNG DẪN DÀNH CHO GIÁO VIÊN:
 * 1. Mở trang Google Sheets của thầy.
 * 2. Chọn Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Dán toàn bộ mã nguồn này vào tệp Code.gs và bấm Lưu (Ctrl + S).
 * 4. Trên thanh thực đơn, chọn hàm "capNhatTongHopDiem" và bấm "Chạy" (Run) để tự động sửa lỗi và nạp công thức chuẩn cho trang TongHop_Diem.
 * 5. Khi mở lại Google Sheets, thanh thực đơn sẽ có thêm menu "🎯 Đánh Giá Đồng Đẳng" để thầy bấm làm mới điểm bất cứ lúc nào!
 */

/**
 * Tự động tạo menu tiện ích trên Google Sheets khi mở tệp
 */
function onOpen() {
  try {
    const ui = SpreadsheetApp.getUi();
    ui.createMenu('🎯 Đánh Giá Đồng Đẳng')
      .addItem('🔄 Cập nhật / Làm mới Bảng Tổng Hợp Điểm', 'capNhatTongHopDiem')
      .addItem('📥 Nạp Tự Động 288 Học Sinh (6 Lớp)', 'napDanhSachHocSinhTuDong')
      .addItem('⚙️ Khởi Tạo Lại 3 Trang Tính Chuẩn', 'khoiTaoBangTinh')
      .addToUi();
  } catch (e) {
    // Không làm gì nếu chạy ở môi trường không có UI
  }
}

/**
 * 1. KHỞI TẠO CẤU TRÚC 3 TRANG TÍNH CHUẨN
 */
function khoiTaoBangTinh() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. Trang DanhSach_HS
  let sheetHS = ss.getSheetByName('DanhSach_HS');
  if (!sheetHS) {
    sheetHS = ss.insertSheet('DanhSach_HS');
    sheetHS.appendRow(['STT', 'Lop', 'Ho_Ten']);
    sheetHS.getRange('A1:C1').setFontWeight('bold').setBackground('#d9ead3');
    sheetHS.setFrozenRows(1);
  }

  // 2. Trang KetQua_DanhGia
  let sheetKQ = ss.getSheetByName('KetQua_DanhGia');
  if (!sheetKQ) {
    sheetKQ = ss.insertSheet('KetQua_DanhGia');
    const headers = [
      'Thoi_Gian', 'Khoi', 'Lop', 
      'STT_Tac_Gia', 'Tac_Gia_Bai_Viet', 
      'STT_Nguoi_Cham', 'Nguoi_Danh_Gia',
      // Nhóm 1: 10 tiêu chí (Cột H -> Q)
      'TC_1.1', 'TC_1.2', 'TC_2.1', 'TC_2.2', 'TC_3.1', 'TC_3.2', 'TC_4.1', 'TC_4.2', 'TC_5.1', 'TC_5.2', 
      'Diem_Nhom_1', // Cột R (Cột 18)
      // Nhóm 2: 5 tiêu chí (Cột S -> W)
      'TC_6.1', 'TC_6.2', 'TC_6.3', 'TC_7.1', 'TC_7.2', 
      'Diem_Nhom_2', // Cột X (Cột 24)
      'Tong_Diem',   // Cột Y (Cột 25)
      // Nhận xét rút kinh nghiệm (Cột Z -> AC)
      'Diem_Sang', 'Can_Cai_Thien', 'Phan_Lam_Tot_Nhat', 'Bai_Hoc_Rut_Ra'
    ];
    sheetKQ.appendRow(headers);
    sheetKQ.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#cfe2f3');
    sheetKQ.setFrozenRows(1);
  }

  // 3. Tự động thiết lập trang TongHop_Diem chuẩn
  capNhatTongHopDiem();

  return "Khởi tạo bảng tính thành công! Hãy kiểm tra 3 trang tính: DanhSach_HS, KetQua_DanhGia và TongHop_Diem.";
}

/**
 * 2. CẬP NHẬT / SỬA LỖI TOÀN DIỆN BẢNG TỔNG HỢP ĐIỂM
 * Khắc phục hoàn toàn lỗi #VALUE!, #REF! của ARRAYFORMULA/AVERAGEIFS trên Google Sheets.
 * Tự động đồng bộ danh sách từ DanhSach_HS và gán công thức tính điểm chuẩn xác cho từng dòng.
 */
function capNhatTongHopDiem() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheetHS = ss.getSheetByName('DanhSach_HS');
  let sheetTH = ss.getSheetByName('TongHop_Diem');

  if (!sheetHS) {
    return "Lỗi: Chưa có trang DanhSach_HS!";
  }

  if (!sheetTH) {
    sheetTH = ss.insertSheet('TongHop_Diem');
  }

  // Xóa sạch để tránh xung đột mảng hoặc công thức cũ
  sheetTH.clear();

  // Tiêu đề cột
  const thHeaders = [
    'STT', 'Lop', 'Ho_Ten_Tac_Gia', 
    'So_Luot_Duoc_Cham', 
    'TB_Nhom_1 (5đ)', 'TB_Nhom_2 (5đ)', 
    'DIEM_TONG_KET (10đ)'
  ];
  sheetTH.appendRow(thHeaders);
  sheetTH.getRange('A1:G1').setFontWeight('bold').setBackground('#fff2cc');
  sheetTH.setFrozenRows(1);

  // Đọc danh sách học sinh từ DanhSach_HS
  const hsData = sheetHS.getDataRange().getValues();
  if (hsData.length <= 1) {
    return "Trang DanhSach_HS chưa có dữ liệu học sinh. Vui lòng nạp danh sách học sinh trước!";
  }

  const students = [];
  const formulasD = [];
  const formulasE = [];
  const formulasF = [];
  const formulasG = [];

  for (let i = 1; i < hsData.length; i++) {
    const stt = hsData[i][0];
    const lop = String(hsData[i][1]).trim();
    const hoTen = String(hsData[i][2]).trim();

    if (lop && hoTen) {
      students.push([stt, lop, hoTen]);
      const r = students.length + 1; // Số thứ tự dòng thực tế trên trang TongHop_Diem

      // Cột D: Đếm số lượt được bạn chấm chéo (hỗ trợ cả STT dạng số và dạng chuỗi)
      formulasD.push([`=COUNTIFS(KetQua_DanhGia!$C:$C, B${r}, KetQua_DanhGia!$D:$D, A${r}) + COUNTIFS(KetQua_DanhGia!$C:$C, B${r}, KetQua_DanhGia!$D:$D, ""&A${r})`]);

      // Cột E: Điểm TB Nhóm 1 (Cột R trên KetQua_DanhGia) - nếu chưa có lượt chấm thì để trống sạch sẽ
      formulasE.push([`=IF(D${r}=0, "", IFERROR(ROUND(IFERROR(AVERAGEIFS(KetQua_DanhGia!$R:$R, KetQua_DanhGia!$C:$C, B${r}, KetQua_DanhGia!$D:$D, A${r}), AVERAGEIFS(KetQua_DanhGia!$R:$R, KetQua_DanhGia!$C:$C, B${r}, KetQua_DanhGia!$D:$D, ""&A${r})), 2), ""))`]);

      // Cột F: Điểm TB Nhóm 2 (Cột X trên KetQua_DanhGia)
      formulasF.push([`=IF(D${r}=0, "", IFERROR(ROUND(IFERROR(AVERAGEIFS(KetQua_DanhGia!$X:$X, KetQua_DanhGia!$C:$C, B${r}, KetQua_DanhGia!$D:$D, A${r}), AVERAGEIFS(KetQua_DanhGia!$X:$X, KetQua_DanhGia!$C:$C, B${r}, KetQua_DanhGia!$D:$D, ""&A${r})), 2), ""))`]);

      // Cột G: Điểm Tổng kết chung (Cột Y trên KetQua_DanhGia)
      formulasG.push([`=IF(D${r}=0, "", IFERROR(ROUND(IFERROR(AVERAGEIFS(KetQua_DanhGia!$Y:$Y, KetQua_DanhGia!$C:$C, B${r}, KetQua_DanhGia!$D:$D, A${r}), AVERAGEIFS(KetQua_DanhGia!$Y:$Y, KetQua_DanhGia!$C:$C, B${r}, KetQua_DanhGia!$D:$D, ""&A${r})), 2), ""))`]);
    }
  }

  if (students.length > 0) {
    // Ghi toàn bộ dữ liệu và công thức chuẩn theo khối (batch operation - siêu nhanh)
    sheetTH.getRange(2, 1, students.length, 3).setValues(students);
    sheetTH.getRange(2, 4, students.length, 1).setFormulas(formulasD);
    sheetTH.getRange(2, 5, students.length, 1).setFormulas(formulasE);
    sheetTH.getRange(2, 6, students.length, 1).setFormulas(formulasF);
    sheetTH.getRange(2, 7, students.length, 1).setFormulas(formulasG);

    // Căn chỉnh giao diện đẹp mắt
    sheetTH.getRange(2, 1, students.length, 2).setHorizontalAlignment('center');
    sheetTH.getRange(2, 4, students.length, 4).setHorizontalAlignment('center');
  }

  sheetTH.autoResizeColumns(1, 7);
  return `Đã cập nhật bảng TongHop_Diem thành công cho ${students.length} học sinh mà không còn bất kỳ lỗi nào!`;
}

/**
 * 3. TỰ ĐỘNG NẠP DANH SÁCH 288 HỌC SINH TỪ 6 LỚP VÀO TRANG DanhSach_HS
 * (10A01, 10A17, 10A18, 12A08, 12A13, 12A21)
 * Sau khi nạp xong, tự động cập nhật luôn trang TongHop_Diem!
 */
function napDanhSachHocSinhTuDong() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheetHS = ss.getSheetByName('DanhSach_HS');
  if (!sheetHS) {
    sheetHS = ss.insertSheet('DanhSach_HS');
  }
  sheetHS.clear();
  sheetHS.appendRow(['STT', 'Lop', 'Ho_Ten']);
  sheetHS.getRange('A1:C1').setFontWeight('bold').setBackground('#d9ead3');
  
  const data = [[1,"10A01","Lý Gia An"],[2,"10A01","Nguyễn Ngọc Trâm Anh"],[3,"10A01","Lê Trần Hoàng Anh"],[4,"10A01","Lê Tuấn Anh"],[5,"10A01","Nguyễn Bùi Gia Bảo"],[6,"10A01","Nguyễn Hoàng Bảo"],[7,"10A01","Vũ Thanh Bình"],[8,"10A01","Phạm Ngọc Thiên Di"],[9,"10A01","Trần Ngọc Ánh Dương"],[10,"10A01","Lê Hải Đăng"],[11,"10A01","Huỳnh Đại Vũ Hải"],[12,"10A01","Hồ Nguyễn Gia Hân"],[13,"10A01","Dương Gia Huy"],[14,"10A01","Lê Minh Huy"],[15,"10A01","Lê Minh Hưng"],[16,"10A01","Trương Nguyên Khang"],[17,"10A01","Nguyễn Trung Khang"],[18,"10A01","Phạm Ngọc Khánh"],[19,"10A01","Nguyễn Thanh Lâm"],[20,"10A01","Nguyễn Hồng Khánh Linh"],[21,"10A01","Trần Khánh Linh"],[22,"10A01","Phạm Thị Mai Linh"],[23,"10A01","Nguyễn Hoàng Long"],[24,"10A01","Lê Vũ Hoàng Minh"],[25,"10A01","Nguyễn Trần Hải My"],[26,"10A01","Đoàn Trịnh Thảo My"],[27,"10A01","Đặng Thục Nghi"],[28,"10A01","Nguyễn Đoàn Khánh Ngọc"],[29,"10A01","Nguyễn Hoàng Yến Nhi"],[30,"10A01","Nguyễn Huỳnh Kiều Nhi"],[31,"10A01","Trần Nguyễn Thảo Nhi"],[32,"10A01","Lê Bảo Nhiên"],[33,"10A01","Lê Bảo Như"],[34,"10A01","Nguyễn Đào Tấn Phát"],[35,"10A01","Trần Mạnh Phát"],[36,"10A01","Nguyễn Gia Phú"],[37,"10A01","Nguyễn Hoàng Thiên Phước"],[38,"10A01","Phan Hà Phương"],[39,"10A01","Nguyễn Huỳnh Khánh Phương"],[40,"10A01","Cao Minh Quân"],[41,"10A01","Phạm Nguyễn Ngọc Quỳnh"],[42,"10A01","Nguyễn Minh Thành"],[43,"10A01","Trương Hoàng Anh Thư"],[44,"10A01","Nguyễn Trần Ngọc Thy"],[45,"10A01","Nguyễn Hoàng Quang Tiến"],[46,"10A01","Đinh Quốc Toàn"],[47,"10A01","Phạm Huyền Trang"],[48,"10A01","Đặng Lê Thiên Trang"],[49,"10A01","Lê Hà Ngân Trúc"],[50,"10A01","Nguyễn Ngọc Tường Vy"],[1,"10A17","Đặng Nguyễn Dân An"],[2,"10A17","Phan Hoàng Ngọc Anh"],[3,"10A17","Nguyễn Minh Anh"],[4,"10A17","Tô Thảo Anh"],[5,"10A17","Nguyễn Thiên Anh"],[6,"10A17","Lâm Nguyễn Kim Bảo"],[7,"10A17","Hồ Linh Đan"],[8,"10A17","Đỗ Thành Đạt"],[9,"10A17","Phạm Hải Đăng"],[10,"10A17","Phùng Hữu Đức"],[11,"10A17","Cao Lê Việt Hà"],[12,"10A17","Nguyễn Ngọc Hiểu Hân"],[13,"10A17","Nguyễn Đức Hưng"],[14,"10A17","Nguyễn Ngọc Thiên Hương"],[15,"10A17","Dương Nhật Khang"],[16,"10A17","Đào Kiều Khanh"],[17,"10A17","Bùi Ngọc Ngân Khánh"],[18,"10A17","Trần Khoa"],[19,"10A17","Mai Hoàng Bảo Linh"],[20,"10A17","Lê Nguyễn Khánh Linh"],[21,"10A17","Bùi Nguyễn Kim Linh"],[22,"10A17","Nguyễn Phan Hà My"],[23,"10A17","Hoàng Thảo Ngân"],[24,"10A17","Vũ Thùy Ngân"],[25,"10A17","Phan Đông Nghi"],[26,"10A17","Nguyễn Hoàng Phương Nghi"],[27,"10A17","Nguyễn Lê Bảo Ngọc"],[28,"10A17","Nguyễn Ngọc Thảo Nguyên"],[29,"10A17","Nguyễn Đức Phát"],[30,"10A17","Đỗ Nguyễn Mai Phương"],[31,"10A17","Huỳnh Nguyễn Nam Phương"],[32,"10A17","Đào Minh Quân"],[33,"10A17","Lê Nguyễn Bảo Quyên"],[34,"10A17","Trần Hoàng Thiện"],[35,"10A17","Lê Thu Thuỷ"],[36,"10A17","Nguyễn Ngọc Anh Thư"],[37,"10A17","Võ Quỳnh Thy"],[38,"10A17","Nguyễn Phương Trang"],[39,"10A17","Ngô Lê Thiên Trân"],[40,"10A17","Dương Ngọc Khánh Trân"],[41,"10A17","Tô Khả Trí"],[42,"10A17","Nguyễn Ngọc Như Ý"],[43,"10A17","Bùi Quỳnh Như"],[43,"10A17","Đỗ Minh Giang"],[1,"10A18","Nguyễn Ngọc Minh Anh"],[2,"10A18","Nguyễn Thị Nhật Anh"],[3,"10A18","Nguyễn Thụy Bảo Ân"],[4,"10A18","Đặng Việt Bách"],[5,"10A18","Lê Quý Châu"],[6,"10A18","Nguyễn Trúc Giang"],[7,"10A18","Hoàng Khánh Hà"],[8,"10A18","Vũ Thái Hà"],[9,"10A18","Vương Việt Hà"],[10,"10A18","Nguyễn Hồ Diệu Hằng"],[11,"10A18","Lê Gia Hân"],[12,"10A18","Dương Ngọc Bảo Hân"],[13,"10A18","Trần Thị Bảo Hân"],[14,"10A18","Lê Trung Hiếu"],[15,"10A18","Lê Quang Huy"],[16,"10A18","Nguyễn Hoàng Nam Khánh"],[17,"10A18","Nguyễn Lưu Khánh Linh"],[18,"10A18","Võ Bích Loan"],[19,"10A18","Vũ Lê Tuấn Minh"],[20,"10A18","Nguyễn Bảo Ngân"],[21,"10A18","Trương Hồng Ngân"],[22,"10A18","Trương Khả Ngân"],[23,"10A18","Nguyễn Trần Khánh Ngân"],[24,"10A18","Nguyễn Thái Phương Nghi"],[25,"10A18","Trần Bảo Ngọc"],[26,"10A18","Nguyễn Nguyên Ngọc"],[27,"10A18","Phan Ngọc Thảo Nguyên"],[28,"10A18","Nguyễn Hiền Nhi"],[29,"10A18","Nguyễn Hải Phong"],[30,"10A18","Trần Đào Diễm Phúc"],[31,"10A18","Hoàng Nguyễn Hà Phương"],[32,"10A18","Bùi Nguyễn Thảo Phương"],[33,"10A18","Phan Thái Thanh Thư"],[34,"10A18","Lê Thị Thanh Thư"],[35,"10A18","Nguyễn Vũ Minh Thư"],[36,"10A18","Đỗ Hoàng Anh Thy"],[37,"10A18","Võ Hoàng Thiên Trang"],[38,"10A18","Hoàng Bảo Trân"],[39,"10A18","Hoàng Gia Bảo Trân"],[40,"10A18","Trần Mỹ Cát Tường"],[41,"10A18","Lê Trà Thục Uyên"],[42,"10A18","Nguyễn Khánh Vân"],[43,"10A18","Nguyễn Phạm Hải Vân"],[44,"10A18","Lê Vy"],[45,"10A18","Nguyễn Hoàng Yến"],[1,"12A08","Đồng Hà Anh"],[2,"12A08","Trần Hoàng Minh Anh"],[3,"12A08","Trần Lê Tuấn Anh"],[4,"12A08","Trần Nam Anh"],[5,"12A08","Nguyễn Quỳnh Anh"],[6,"12A08","Nguyễn Đắc Thiên Bảo"],[7,"12A08","Nguyễn Chí Cường"],[8,"12A08","Nguyễn Quốc Danh"],[9,"12A08","Ngô Quang Duy"],[10,"12A08","Lý Vĩnh Đạt"],[11,"12A08","Cao Hoàng Bảo Hân"],[12,"12A08","Trần Thị Mỹ Hân"],[13,"12A08","Nguyễn Thúy Hiền"],[14,"12A08","Nguyễn Minh Hiếu"],[15,"12A08","Nguyễn Thiện Hiếu"],[16,"12A08","Trần Thái Hòa"],[17,"12A08","Trần Thị Khánh Huyền"],[18,"12A08","Nguyễn Ngọc Quỳnh Hương"],[19,"12A08","Lê Cao Minh Khôi"],[20,"12A08","Trương Hoàng Khôi"],[21,"12A08","Lâm Ngọc Lan"],[22,"12A08","Lữ Cát Gia Lượng"],[23,"12A08","Nguyễn Minh Mẫn"],[24,"12A08","Nguyễn Xuân Minh"],[25,"12A08","Phạm Thị Trà My"],[26,"12A08","Nguyễn Vũ Hoàng Nam"],[27,"12A08","Nguyễn Phạm Thu Ngân"],[28,"12A08","Đỗ Lê Phương Nghi"],[29,"12A08","Nguyễn Vương Yến Nhi"],[30,"12A08","Uông Mai Thanh Phong"],[31,"12A08","Ngụy Gia Phúc"],[32,"12A08","Đặng Ngọc Ánh Phương"],[33,"12A08","Chung Nguyễn Hồng Phương"],[34,"12A08","Dương Xuân Hoàng Quân"],[35,"12A08","Trương Bùi Giàu Sang"],[36,"12A08","Nguyễn Thị Thanh Tâm"],[37,"12A08","Phan Thị Thanh Tâm"],[38,"12A08","Lê Hoàng Thi Thơ"],[39,"12A08","Nguyễn Trần Vĩnh Thụy"],[40,"12A08","Nguyễn Ngọc Minh Thư"],[41,"12A08","Lê Nguyễn Minh Thương"],[42,"12A08","Lê Nguyễn Hoàng Thy"],[43,"12A08","Lê Vũ Đức Tiến"],[44,"12A08","Nguyễn Thiện Toàn"],[45,"12A08","Đỗ Võ Minh Tới"],[46,"12A08","Nguyễn Ngọc Quỳnh Trâm"],[47,"12A08","Bùi Quốc Trung"],[48,"12A08","Vũ Minh Thanh Tùng"],[49,"12A08","Phan Quang Vinh"],[50,"12A08","Lê Ngọc Tường Vy"],[51,"12A08","Trần Nguyễn Tường Vy"],[52,"12A08","Lê Thị Qúy Vy"],[1,"12A13","Đặng Hà Anh"],[2,"12A13","Đặng Hải Anh"],[3,"12A13","Mai Phương Anh"],[4,"12A13","Lê Tuấn Anh"],[5,"12A13","Lê Tùng Anh"],[6,"12A13","Nguyễn Hoàng Bách"],[7,"12A13","Huỳnh Phúc Gia Bảo"],[8,"12A13","Nguyễn Quốc Bảo"],[9,"12A13","Nhữ Đình Quốc Bình"],[10,"12A13","Trần Ngọc Thùy Dương"],[11,"12A13","Nguyễn Hải Đăng"],[12,"12A13","Trần Trung Hiếu"],[13,"12A13","Lê Gia Huy"],[14,"12A13","Đào Hoàng Gia Huy"],[15,"12A13","Lê Phạm Minh Huy"],[16,"12A13","Huỳnh Tuấn Hưng"],[17,"12A13","Phạm Gia Khang"],[18,"12A13","Nguyễn Trần Hoàng Khang"],[19,"12A13","Trần Ngô Tuấn Khoa"],[20,"12A13","Trần Thiện Khoa"],[21,"12A13","Nguyễn Lâm Khương"],[22,"12A13","Nguyễn Phan Trung Kiên"],[23,"12A13","Nguyễn Ngọc Hải Lam"],[24,"12A13","Nguyễn Trắc Gia Mẫn"],[25,"12A13","Đoàn Anh Minh"],[26,"12A13","Đoàn Hoàng Minh"],[27,"12A13","Hoàng Thiên Minh"],[28,"12A13","Huỳnh Trần Anh Minh"],[29,"12A13","Nguyễn Lê Phương Nam"],[30,"12A13","Lê Nguyễn Quốc Nam"],[31,"12A13","Nguyễn Đoàn Khánh Ngọc"],[32,"12A13","Nguyễn Hữu Phúc"],[33,"12A13","Nguyễn Minh Quân"],[34,"12A13","Hoàng Vương Quân"],[35,"12A13","Nguyễn Trường Sơn"],[36,"12A13","Lê Nguyên Thịnh"],[37,"12A13","Lại Thái Thịnh"],[38,"12A13","Hà Minh Thư"],[39,"12A13","Nguyễn Ngọc Minh Thư"],[40,"12A13","Trần Nhật Trường"],[41,"12A13","Nguyễn Ngọc Anh Tuấn"],[42,"12A13","Nguyễn Ngọc Phương Vi"],[43,"12A13","Võ Quốc Vinh"],[44,"12A13","Nguyễn Thành Vinh"],[45,"12A13","Phan Ngọc Phương Vy"],[46,"12A13","Nguyễn Vũ Lan Vy"],[1,"12A21","Lâm Tuyết An"],[2,"12A21","Lê Bá Trâm Anh"],[3,"12A21","Nguyễn Ngọc Vy Anh"],[4,"12A21","Phan Vân Anh"],[5,"12A21","Nguyễn Thị Ngọc Ánh"],[6,"12A21","Nguyễn Thị Thanh Bình"],[7,"12A21","Nguyễn Hoàng Mỹ Diệu"],[8,"12A21","Lai Vũ Minh Duy"],[9,"12A21","Trần Nguyễn Ngân Hà"],[10,"12A21","Hà Thanh Hà"],[11,"12A21","Trần Thị Thu Hà"],[12,"12A21","Đinh Nguyễn Quang Hải"],[13,"12A21","Lâm Gia Hân"],[14,"12A21","Nguyễn Ngọc Gia Hân"],[15,"12A21","Nguyễn Hà Diệu Hiền"],[16,"12A21","Huỳnh Xuân Hồng"],[17,"12A21","Lê Hùng Huy"],[18,"12A21","Huỳnh An Khang"],[19,"12A21","Nguyễn Nam Khánh"],[20,"12A21","Phùng Anh Khoa"],[21,"12A21","Võ Đăng Khôi"],[22,"12A21","Đỗ Huỳnh Đăng Khôi"],[23,"12A21","Phạm Thị Thiên Kim"],[24,"12A21","Huỳnh Hải Lam"],[25,"12A21","Ngô Đinh Nhật Lan"],[26,"12A21","Nguyễn Hoàng Lân"],[27,"12A21","Trần Khánh Linh"],[28,"12A21","Lê Nguyễn Kim Lộc"],[29,"12A21","Nguyễn Thành Lộc"],[30,"12A21","Nguyễn Dương Minh"],[31,"12A21","Hoàng Lê Hồng Minh"],[32,"12A21","Tuấn Nguyên Nhật Minh"],[33,"12A21","Nguyễn Trần Nhật Minh"],[34,"12A21","Đinh Thảo My"],[35,"12A21","Bùi Nhất Nam"],[36,"12A21","Trang Hà Thanh Ngân"],[37,"12A21","Trần Khánh Ngọc"],[38,"12A21","Trần Ngọc Thảo Nhi"],[39,"12A21","Trần Ngọc Yến Nhi"],[40,"12A21","Khổng Vũ Quỳnh Như"],[41,"12A21","Bùi Đặng Trúc Phương"],[42,"12A21","Vương Đình Quốc Thái"],[43,"12A21","Phạm Lan Thảo"],[44,"12A21","Huỳnh Thị Xuân Thảo"],[45,"12A21","Vũ Lê Bảo Trân"],[46,"12A21","Bùi Ngọc Bảo Trân"],[47,"12A21","Võ Phạm Khánh Trình"],[48,"12A21","Phạm Trần Mỹ Trúc"],[49,"12A21","Nguyễn Ngọc Cẩm Tú"],[50,"12A21","Lê Phan Thanh Vân"],[51,"12A21","Nguyễn Thụy Tường Vy"]];
  
  if (data.length > 0) {
    sheetHS.getRange(2, 1, data.length, 3).setValues(data);
  }
  sheetHS.setFrozenRows(1);
  sheetHS.autoResizeColumns(1, 3);

  // Cập nhật luôn trang TongHop_Diem
  capNhatTongHopDiem();

  return 'Đã nạp thành công ' + data.length + ' học sinh từ 6 lớp và cập nhật bảng TongHop_Diem!';
}

/**
 * 4. XỬ LÝ YÊU CẦU HTTP GET TỪ WEB APP
 * Trả về danh sách học sinh theo từng Lớp kèm STT
 */
function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetHS = ss.getSheetByName('DanhSach_HS');
    
    if (!sheetHS) {
      return ContentService.createTextOutput(JSON.stringify({ 
        status: 'error', 
        message: 'Chưa khởi tạo trang tính DanhSach_HS. Thầy vui lòng chạy hàm khoiTaoBangTinh() trước!' 
      })).setMimeType(ContentService.MimeType.JSON);
    }

    const data = sheetHS.getDataRange().getValues();
    const danhSach = {};

    for (let i = 1; i < data.length; i++) {
      const stt = String(data[i][0]).trim();
      const lop = String(data[i][1]).trim();
      const hoTen = String(data[i][2]).trim();

      if (lop && hoTen) {
        if (!danhSach[lop]) {
          danhSach[lop] = [];
        }
        danhSach[lop].push({ 
          stt: stt, 
          name: hoTen 
        });
      }
    }

    return ContentService.createTextOutput(JSON.stringify({ 
      status: 'success', 
      data: danhSach 
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      status: 'error', 
      message: error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * 5. XỬ LÝ YÊU CẦU HTTP POST TỪ WEB APP KHI HỌC SINH NỘP KẾT QUẢ ĐÁNH GIÁ
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  const hasLock = lock.tryLock(10000);

  if (!hasLock) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: 'Hệ thống đang bận ghi nhận nhiều bài nộp cùng lúc. Em vui lòng thử bấm Gửi lại sau vài giây!'
    })).setMimeType(ContentService.MimeType.JSON);
  }

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetKQ = ss.getSheetByName('KetQua_DanhGia');

    if (!sheetKQ) {
      return ContentService.createTextOutput(JSON.stringify({
        status: 'error',
        message: 'Không tìm thấy trang KetQua_DanhGia trên Google Sheets.'
      })).setMimeType(ContentService.MimeType.JSON);
    }

    const payload = JSON.parse(e.postData.contents);
    const thoiGian = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
    const d = payload.scores || {};

    // Chuẩn hóa người chấm (nếu gửi dạng mảng hoặc chuỗi)
    const sttNguoiChamVal = Array.isArray(payload.sttNguoiCham) 
      ? payload.sttNguoiCham.join(', ') 
      : String(payload.sttNguoiCham || '');
    const nguoiChamVal = Array.isArray(payload.nguoiCham) 
      ? payload.nguoiCham.join('; ') 
      : String(payload.nguoiCham || '');

    const rowData = [
      thoiGian, 
      payload.khoi || '', 
      payload.lop || '', // Lớp của tác giả bài viết
      Number(payload.sttTacGia) || payload.sttTacGia || '', 
      payload.tacGia || '',
      sttNguoiChamVal, 
      nguoiChamVal,
      // 10 tiêu chí Nhóm 1 (Cột H -> Q)
      d['1.1'] || 0, d['1.2'] || 0, 
      d['2.1'] || 0, d['2.2'] || 0, 
      d['3.1'] || 0, d['3.2'] || 0, 
      d['4.1'] || 0, d['4.2'] || 0, 
      d['5.1'] || 0, d['5.2'] || 0, 
      Number(payload.diemNhom1) || 0,
      // 5 tiêu chí Nhóm 2 (Cột S -> W)
      d['6.1'] || 0, d['6.2'] || 0, d['6.3'] || 0, 
      d['7.1'] || 0, d['7.2'] || 0, 
      Number(payload.diemNhom2) || 0, 
      Number(payload.tongDiem) || 0,
      // 4 mục nhận xét rút kinh nghiệm (Cột Z -> AC)
      payload.diemSang || '', 
      payload.canCaiThien || '', 
      payload.phanLamTotNhat || '', 
      payload.baiHocRutRa || ''
    ];

    sheetKQ.appendRow(rowData);

    return ContentService.createTextOutput(JSON.stringify({ 
      status: 'success', 
      message: 'Đã lưu kết quả đánh giá đồng đẳng thành công!' 
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ 
      status: 'error', 
      message: err.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
