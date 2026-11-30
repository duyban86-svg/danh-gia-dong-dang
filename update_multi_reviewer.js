const fs = require('fs');

const studentsData = JSON.parse(fs.readFileSync('C:/Users/le ban/.gemini/antigravity/scratch/ung-dung-danh-gia-dong-dang/danhSachHocSinh.json', 'utf8'));

const template = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Bảng Kiểm Đánh Giá Đồng Đẳng - Ngữ Văn THPT</title>
  <style>
    :root {
      --primary: #1d4ed8;
      --primary-hover: #1e40af;
      --primary-light: #eff6ff;
      --primary-border: #bfdbfe;
      --secondary: #0f766e;
      --secondary-light: #f0fdfa;
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --text-main: #0f172a;
      --text-sub: #475569;
      --text-muted: #64748b;
      --border: #e2e8f0;
      --border-focus: #3b82f6;
      --danger: #dc2626;
      --danger-light: #fef2f2;
      --warning: #d97706;
      --warning-light: #fffbeb;
      --success: #16a34a;
      --success-light: #f0fdf4;
      --radius-sm: 6px;
      --radius-md: 10px;
      --radius-lg: 14px;
      --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
      --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      -webkit-tap-highlight-color: transparent;
    }

    body {
      background-color: var(--bg);
      color: var(--text-main);
      line-height: 1.5;
      padding-bottom: 110px;
    }

    .header {
      background: linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #2563eb 100%);
      color: #ffffff;
      padding: 22px 16px;
      text-align: center;
      box-shadow: var(--shadow-md);
      position: relative;
    }

    .header-badge {
      display: inline-block;
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(4px);
      padding: 3px 12px;
      border-radius: 9999px;
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      margin-bottom: 6px;
    }

    .header h1 {
      font-size: 1.35rem;
      font-weight: 800;
      letter-spacing: 0.3px;
      margin-bottom: 6px;
      text-transform: uppercase;
    }

    .header p {
      font-size: 0.92rem;
      opacity: 0.95;
      max-width: 620px;
      margin: 0 auto;
      font-weight: 500;
    }

    .container {
      max-width: 780px;
      margin: 18px auto;
      padding: 0 14px;
    }

    .card {
      background: var(--card-bg);
      border-radius: var(--radius-lg);
      padding: 20px;
      margin-bottom: 18px;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--border);
    }

    .card-title {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--primary);
      margin-bottom: 16px;
      padding-bottom: 10px;
      border-bottom: 2px solid var(--primary-light);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .grade-selector {
      margin-bottom: 16px;
    }

    .grade-label {
      display: block;
      font-weight: 700;
      font-size: 0.92rem;
      color: var(--text-sub);
      margin-bottom: 8px;
    }

    .grade-tabs {
      display: flex;
      gap: 10px;
    }

    .grade-btn {
      flex: 1;
      padding: 13px 10px;
      border: 2px solid var(--border);
      border-radius: var(--radius-md);
      background: #ffffff;
      font-weight: 700;
      font-size: 0.96rem;
      color: var(--text-sub);
      cursor: pointer;
      text-align: center;
      transition: all 0.2s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .grade-btn small {
      font-size: 0.76rem;
      font-weight: 500;
      opacity: 0.85;
    }

    .grade-btn.active {
      border-color: var(--primary);
      background: var(--primary-light);
      color: var(--primary);
      box-shadow: 0 0 0 1px var(--primary);
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    @media (max-width: 620px) {
      .grid-2 {
        grid-template-columns: 1fr;
        gap: 12px;
      }
    }

    .subcard-role {
      background: #f8fafc;
      border: 1.5px solid var(--border);
      border-radius: var(--radius-md);
      padding: 14px;
      display: flex;
      flex-direction: column;
    }

    .subcard-title {
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 6px;
    }

    .role-badge {
      font-size: 0.8rem;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 9999px;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }

    .role-author {
      background: #dbeafe;
      color: #1e40af;
    }

    .role-reviewer {
      background: #ccfbf1;
      color: #0f766e;
    }

    .reviewer-count-badge {
      font-size: 0.76rem;
      font-weight: 700;
      background: #e2e8f0;
      color: var(--text-sub);
      padding: 2px 8px;
      border-radius: 9999px;
    }

    .form-group {
      margin-bottom: 12px;
    }

    .form-group:last-child {
      margin-bottom: 0;
    }

    label {
      display: block;
      font-weight: 600;
      font-size: 0.88rem;
      color: var(--text-sub);
      margin-bottom: 6px;
    }

    label span.req {
      color: var(--danger);
      font-weight: bold;
    }

    select, textarea, input[type="text"] {
      width: 100%;
      padding: 11px 12px;
      border: 1.5px solid var(--border);
      border-radius: var(--radius-md);
      font-size: 0.94rem;
      background-color: #ffffff;
      color: var(--text-main);
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }

    select:focus, textarea:focus, input[type="text"]:focus {
      outline: none;
      border-color: var(--border-focus);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.18);
    }

    optgroup {
      font-weight: 700;
      color: var(--primary);
      background: #f1f5f9;
    }

    optgroup option {
      font-weight: normal;
      color: var(--text-main);
      background: #ffffff;
    }

    /* REVIEWER CHIPS (THẺ HỌC SINH ĐƯỢC CHỌN) */
    .reviewer-chips-box {
      margin-top: 10px;
      padding: 8px;
      background: #ffffff;
      border: 1.5px dashed var(--border);
      border-radius: var(--radius-md);
      min-height: 48px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }

    .empty-reviewer-note {
      font-size: 0.82rem;
      color: var(--text-muted);
      font-style: italic;
      padding: 4px 6px;
    }

    .reviewer-chip {
      background: #e0f2fe;
      color: #0369a1;
      border: 1px solid #bae6fd;
      padding: 5px 10px;
      border-radius: 9999px;
      font-size: 0.84rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
      animation: chipFadeIn 0.2s ease;
    }

    @keyframes chipFadeIn {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }

    .reviewer-chip-remove {
      background: transparent;
      border: none;
      color: #0284c7;
      font-size: 1.1rem;
      line-height: 1;
      cursor: pointer;
      padding: 0 2px;
      font-weight: bold;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .reviewer-chip-remove:hover {
      color: var(--danger);
      background: #fee2e2;
    }

    textarea {
      resize: vertical;
      min-height: 72px;
      line-height: 1.45;
    }

    .alert {
      padding: 12px 14px;
      border-radius: var(--radius-md);
      font-size: 0.88rem;
      margin-bottom: 14px;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      line-height: 1.45;
    }

    .alert-info {
      background: var(--primary-light);
      color: #1e40af;
      border: 1px solid var(--primary-border);
    }

    .alert-warn {
      background: var(--warning-light);
      color: #92400e;
      border: 1px solid #fde68a;
    }

    .alert-danger {
      background: var(--danger-light);
      color: #991b1b;
      border: 1px solid #fecaca;
    }

    .group-banner {
      background: linear-gradient(90deg, #1e293b 0%, #334155 100%);
      color: #ffffff;
      padding: 12px 16px;
      border-radius: var(--radius-md);
      font-weight: 700;
      font-size: 0.95rem;
      margin: 22px 0 14px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
    }

    .group-banner span.group-badge {
      background: rgba(255, 255, 255, 0.2);
      font-size: 0.8rem;
      padding: 2px 8px;
      border-radius: var(--radius-sm);
      font-weight: 600;
    }

    .section-title {
      font-weight: 700;
      color: var(--secondary);
      margin: 16px 0 10px 0;
      font-size: 0.95rem;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .criterion-item {
      padding: 14px;
      border: 1.5px solid var(--border);
      border-radius: var(--radius-md);
      margin-bottom: 12px;
      background: #fafbfc;
      transition: all 0.2s ease;
    }

    .criterion-item.scored {
      background: #ffffff;
      border-color: #93c5fd;
      box-shadow: 0 2px 4px rgba(37, 99, 235, 0.05);
    }

    .criterion-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 10px;
      gap: 10px;
    }

    .criterion-text {
      font-size: 0.93rem;
      line-height: 1.5;
      color: var(--text-main);
      flex: 1;
    }

    .criterion-code {
      font-weight: 700;
      color: var(--primary);
      margin-right: 4px;
    }

    .criterion-badge {
      font-size: 0.8rem;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 9999px;
      background: #e2e8f0;
      color: var(--text-muted);
      white-space: nowrap;
    }

    .criterion-item.scored .criterion-badge {
      background: #dbeafe;
      color: var(--primary);
    }

    .score-grid {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 5px;
    }

    @media (max-width: 540px) {
      .score-grid {
        grid-template-columns: repeat(5, 1fr);
        gap: 6px;
      }
    }

    .score-btn {
      padding: 9px 0;
      border: 1.5px solid #cbd5e1;
      border-radius: var(--radius-sm);
      background: #ffffff;
      font-weight: 700;
      font-size: 0.92rem;
      color: var(--text-main);
      cursor: pointer;
      transition: all 0.15s ease;
      touch-action: manipulation;
    }

    .score-btn:hover {
      background: #f1f5f9;
      border-color: #94a3b8;
    }

    .score-btn.selected {
      background: var(--primary);
      color: #ffffff;
      border-color: var(--primary);
      box-shadow: 0 2px 4px rgba(29, 78, 216, 0.3);
      transform: translateY(-1px);
    }

    .bottom-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: #ffffff;
      border-top: 1.5px solid #cbd5e1;
      padding: 10px 16px;
      box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.08);
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 1000;
      gap: 12px;
    }

    .score-summary-container {
      display: flex;
      align-items: center;
      gap: 14px;
      overflow-x: auto;
    }

    .score-box {
      text-align: center;
      min-width: 64px;
    }

    .score-box span {
      display: block;
      color: var(--text-muted);
      font-size: 0.72rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }

    .score-box strong {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--text-main);
    }

    .score-box.total {
      padding-left: 10px;
      border-left: 1.5px dashed #cbd5e1;
      min-width: 76px;
    }

    .score-box.total strong {
      color: var(--danger);
      font-size: 1.25rem;
      font-weight: 800;
    }

    .progress-pill {
      font-size: 0.74rem;
      color: var(--secondary);
      font-weight: 700;
      background: var(--secondary-light);
      padding: 2px 8px;
      border-radius: 9999px;
      display: block;
      margin-top: 2px;
      white-space: nowrap;
    }

    .btn-submit {
      background: linear-gradient(135deg, #1d4ed8, #2563eb);
      color: #ffffff;
      border: none;
      padding: 12px 22px;
      border-radius: var(--radius-md);
      font-weight: 700;
      font-size: 0.98rem;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(29, 78, 216, 0.3);
      transition: all 0.2s ease;
      white-space: nowrap;
      min-width: 130px;
    }

    .btn-submit:hover:not(:disabled) {
      background: linear-gradient(135deg, #1e40af, #1d4ed8);
      transform: translateY(-1px);
    }

    .btn-submit:disabled {
      background: #94a3b8;
      box-shadow: none;
      cursor: not-allowed;
      opacity: 0.75;
    }

    #success-screen {
      display: none;
      text-align: center;
      padding: 24px 14px;
    }

    .success-card {
      background: #ffffff;
      border-radius: var(--radius-lg);
      padding: 28px 20px;
      max-width: 620px;
      margin: 0 auto;
      box-shadow: var(--shadow-md);
      border: 1px solid var(--border);
    }

    .check-icon {
      width: 72px;
      height: 72px;
      background: var(--success-light);
      color: var(--success);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2.5rem;
      font-weight: bold;
      margin: 0 auto 16px auto;
      border: 2px solid #bbf7d0;
    }

    .receipt-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: var(--radius-md);
      padding: 16px;
      margin: 20px 0;
      text-align: left;
      font-size: 0.92rem;
      line-height: 1.7;
    }

    .receipt-row {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px dashed #e2e8f0;
      padding: 6px 0;
    }

    .receipt-row:last-child {
      border-bottom: none;
    }

    .receipt-row span.label {
      color: var(--text-muted);
      font-weight: 500;
    }

    .receipt-row span.value {
      font-weight: 700;
      color: var(--text-main);
      text-align: right;
    }

    .receipt-row span.value.total-highlight {
      color: var(--danger);
      font-size: 1.15rem;
    }
  </style>
</head>
<body>

<header class="header">
  <div class="header-badge">Hệ Thống Đánh Giá Học Tập</div>
  <h1>Bảng Kiểm Đánh Giá Đồng Đẳng</h1>
  <p id="topic-subtitle">Kiểu bài: Viết bài văn nghị luận về một vấn đề liên quan đến tuổi trẻ</p>
</header>

<main class="container" id="main-form">

  <section class="card">
    <div class="card-title">
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
      1. Thông tin bài viết & Người đánh giá (Đánh giá chéo giữa các lớp)
    </div>

    <div class="grade-selector">
      <label class="grade-label">Chọn khối lớp học tập: <span class="req">*</span></label>
      <div class="grade-tabs">
        <button type="button" class="grade-btn active" id="tab-khoi-12" onclick="chonKhoi('12')">
          NGỮ VĂN 12
          <small>Nghị luận về tuổi trẻ</small>
        </button>
        <button type="button" class="grade-btn" id="tab-khoi-10" onclick="chonKhoi('10')">
          NGỮ VĂN 10
          <small>Thuyết phục từ bỏ thói quen</small>
        </button>
      </div>
    </div>

    <div id="loading-status" class="alert alert-info">
      Đang kết nối danh sách học sinh từ hệ thống Google Sheets...
    </div>

    <!-- KHU VỰC CHỌN TÁC GIẢ VÀ NGƯỜI CHẤM CHÉO LỚP -->
    <div class="grid-2">
      <!-- CỘT 1: BÀI VIẾT ĐƯỢC CHẤM (TÁC GIẢ) -->
      <div class="subcard-role">
        <div class="subcard-title">
          <span class="role-badge role-author">1. Bài viết được chấm</span>
        </div>
        <div class="form-group">
          <label for="select-lop-tacgia">Lớp của bài viết: <span class="req">*</span></label>
          <select id="select-lop-tacgia" onchange="capNhatDanhSachTacGia()">
            <option value="">-- Chọn lớp tác giả --</option>
          </select>
        </div>
        <div class="form-group">
          <label for="select-tacgia">Tác giả bài viết: <span class="req">*</span></label>
          <select id="select-tacgia" onchange="kiemTraTrungTen()">
            <option value="">-- Chọn STT & Tác giả --</option>
          </select>
        </div>
      </div>

      <!-- CỘT 2: BẠN ĐÁNH GIÁ CHÉO (CHO PHÉP CHỌN NHIỀU BẠN) -->
      <div class="subcard-role">
        <div class="subcard-title">
          <span class="role-badge role-reviewer">2. Bạn đánh giá chéo</span>
          <span class="reviewer-count-badge" id="lbl-so-nguoi-cham">Đã chọn: 0 bạn</span>
        </div>
        <div class="form-group">
          <label for="select-lop-nguoicham">Lọc theo lớp của bạn:</label>
          <select id="select-lop-nguoicham" onchange="capNhatDanhSachNguoiCham()">
            <option value="ALL">-- Tất cả các lớp trong khối --</option>
          </select>
        </div>
        <div class="form-group">
          <label for="select-nguoicham">Thêm bạn đánh giá vào nhóm: <span class="req">*</span></label>
          <select id="select-nguoicham" onchange="themNguoiCham()">
            <option value="">+ Bấm để chọn thêm học sinh...</option>
          </select>
        </div>
        <!-- KHUNG HIỂN THỊ CÁC BẠN ĐÃ ĐƯỢC CHỌN -->
        <label style="font-size:0.8rem; color:var(--text-muted); margin-top:6px;">Danh sách người chấm trong nhóm:</label>
        <div class="reviewer-chips-box" id="reviewer-chips-container">
          <span class="empty-reviewer-note">Chưa chọn bạn nào. Vui lòng bấm vào ô chọn ở trên để thêm người chấm.</span>
        </div>
      </div>
    </div>

    <div id="warn-trung" class="alert alert-warn" style="display:none; margin-top:14px;">
      <strong>Lưu ý:</strong> Tác giả bài viết không được tự chấm bài của chính mình! Hãy xóa tên tác giả khỏi nhóm đánh giá chéo.
    </div>
  </section>

  <section id="rubric-container"></section>

  <section class="card">
    <div class="card-title">
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
      II. Phản hồi rút kinh nghiệm & Củng cố kiểu bài
    </div>

    <div class="form-group">
      <label for="txt-diemsang">
        1. Góp ý của bạn đánh giá chéo – Điểm sáng học hỏi được: <span class="req">*</span>
      </label>
      <textarea id="txt-diemsang" placeholder="Ghi nhận rõ những ưu điểm nổi bật, câu văn hay, dẫn chứng thuyết phục trong bài viết của bạn..."></textarea>
    </div>

    <div class="form-group">
      <label for="txt-caithien">
        2. Góp ý của bạn đánh giá chéo – Yêu cầu cần cải thiện: <span class="req">*</span>
      </label>
      <textarea id="txt-caithien" placeholder="Chỉ ra cụ thể tiêu chí còn thiếu sót, lập luận chưa chặt chẽ hoặc điểm cần sửa đổi bổ sung..."></textarea>
    </div>

    <div class="form-group">
      <label for="txt-lamtot">
        3. Tự rút kinh nghiệm của tác giả – Phần làm tốt nhất ở kiểu bài này: <span class="req">*</span>
      </label>
      <textarea id="txt-lamtot" placeholder="Tác giả tự nhận xét phần bản thân tâm đắc nhất khi thực hiện kiểu bài này..."></textarea>
    </div>

    <div class="form-group">
      <label for="txt-baihoc">
        4. Tự rút kinh nghiệm của tác giả – Bài học rút ra cho bài viết sau: <span class="req">*</span>
      </label>
      <textarea id="txt-baihoc" placeholder="Bài học, kĩ năng cốt lõi cần lưu ý và phát huy ở các bài viết tiếp theo..."></textarea>
    </div>
  </section>

</main>

<div class="container" id="success-screen">
  <div class="success-card">
    <div class="check-icon">✓</div>
    <h2 style="margin:0 0 8px 0; color:#15803d; font-size:1.4rem;">Đã Gửi Đánh Giá Thành Công!</h2>
    <p style="color:#4b5563; font-size:0.95rem;">Kết quả đánh giá đồng đẳng đã được ghi nhận vào cơ sở dữ liệu của giáo viên.</p>

    <div class="receipt-box" id="receipt-details"></div>

    <p style="color:#64748b; font-size:0.85rem; margin-bottom:16px;">
      Em có thể chụp ảnh màn hình biên lai trên để làm minh chứng học tập nếu được yêu cầu.
    </p>

    <button type="button" class="btn-submit" style="width:100%;" onclick="location.reload()">
      Tiến hành chấm bài viết khác
    </button>
  </div>
</div>

<footer class="bottom-bar" id="bottom-bar">
  <div class="score-summary-container">
    <div class="score-box">
      <span>Nhóm 1 (5đ)</span>
      <strong id="lbl-nhom1">0.00</strong>
    </div>
    <div class="score-box">
      <span>Nhóm 2 (5đ)</span>
      <strong id="lbl-nhom2">0.00</strong>
    </div>
    <div class="score-box total">
      <span>TỔNG (10đ)</span>
      <strong id="lbl-tong">0.00</strong>
    </div>
    <div>
      <span class="progress-pill" id="lbl-tiendo">0 / 15 tiêu chí</span>
    </div>
  </div>

  <button type="button" class="btn-submit" id="btn-submit" onclick="guiKetQua()">
    Gửi kết quả
  </button>
</footer>

<script>
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzWEaJm4DhJGJWKlHWbenS7CcNGGNupNcevPRU9yDKyf0a_jCttqTQ7mOX6vuGfV7siDA/exec";

const RUBRIC_DATA = {
  "12": {
    subtitle: "Kiểu bài: Viết bài văn nghị luận về một vấn đề liên quan đến tuổi trẻ",
    nhom1Title: "NHÓM 1: CẤU TRÚC MỞ – THÂN – KẾT CỦA KIỂU BÀI",
    nhom1Note: "10 ý × 10 = 100 điểm → Quy đổi tối đa 5,0 điểm",
    nhom2Title: "NHÓM 2: KĨ NĂNG VIẾT, THỰC HIỆN HƯỚNG DẪN & CHỮ VIẾT",
    nhom2Note: "5 ý × 10 = 50 điểm → Quy đổi tối đa 5,0 điểm",
    sections: [
      { 
        group: 1, 
        title: "1. Mở bài", 
        items: [
          { id: "1.1", text: "Dẫn dắt bối cảnh thời đại tự nhiên, hấp dẫn, định hướng đúng trọng tâm đề bài." },
          { id: "1.2", text: "Nêu rõ ràng, chính xác và đóng khung [ ] câu nêu Luận đề [LĐề]." }
        ]
      },
      { 
        group: 1, 
        title: "2. Thân bài – Ý 1 (Giải thích & Thực trạng)", 
        items: [
          { id: "2.1", text: "Giải thích rõ ràng, chuẩn xác các khái niệm, từ khóa trọng tâm của vấn đề." },
          { id: "2.2", text: "Khái quát được biểu hiện, thực trạng đáng suy ngẫm của tuổi trẻ hiện nay." }
        ]
      },
      { 
        group: 1, 
        title: "3. Thân bài – Ý 2 (Bàn luận trọng tâm)", 
        items: [
          { id: "3.1", text: "Xây dựng được ít nhất 2 luận điểm mạch lạc, sâu sắc (gạch chân 2 nét)." },
          { id: "3.2", text: "Triển khai lí lẽ thuyết phục kết hợp dẫn chứng tiêu biểu, xác thực (gạch chân 1 nét)." }
        ]
      },
      { 
        group: 1, 
        title: "4. Thân bài – Ý 3 (Phản biện & Giải pháp)", 
        items: [
          { id: "4.1", text: "Có nội dung mở rộng, đối thoại phản biện sắc bén với quan điểm trái chiều [PB]." },
          { id: "4.2", text: "Đề xuất được giải pháp hành động cụ thể, khả thi cho người trẻ [GP]." }
        ]
      },
      { 
        group: 1, 
        title: "5. Kết bài", 
        items: [
          { id: "5.1", text: "Khẳng định lại ý nghĩa, tầm vóc của vấn đề nghị luận đối với tuổi trẻ." },
          { id: "5.2", text: "Rút ra bài học nhận thức, hành động và gửi thông điệp giàu sức gợi." }
        ]
      },
      { 
        group: 2, 
        title: "6. Kĩ năng viết & Thực hiện hướng dẫn", 
        items: [
          { id: "6.1", text: "Lập luận chặt chẽ, sắc sảo; diễn đạt giàu sức thuyết phục, thể hiện góc nhìn riêng." },
          { id: "6.2", text: "Sử dụng mạch lạc và khoanh tròn ≥ 5 từ nối, gạch sóng phép lặp/thế, ghi [LK]." },
          { id: "6.3", text: "Thực hiện đầy đủ thao tác mã hóa hai màu bút trên bài viết đúng quy ước." }
        ]
      },
      { 
        group: 2, 
        title: "7. Chữ viết & Sự nghiêm túc", 
        items: [
          { id: "7.1", text: "Viết tay đủ dung lượng quy định (tối thiểu 1,5 – 2 trang giấy kẻ ngang)." },
          { id: "7.2", text: "Chữ viết rõ ràng, đều nét, cẩn thận; xuống dòng tách đoạn mạch lạc, sạch sẽ." }
        ]
      }
    ]
  },
  "10": {
    subtitle: "Kiểu bài: Viết bài luận thuyết phục người khác từ bỏ một thói quen hay quan niệm",
    nhom1Title: "NHÓM 1: CẤU TRÚC MỞ – THÂN – KẾT CỦA KIỂU BÀI",
    nhom1Note: "10 ý × 10 = 100 điểm → Quy đổi tối đa 5,0 điểm",
    nhom2Title: "NHÓM 2: KĨ NĂNG VIẾT, THỰC HIỆN HƯỚNG DẪN & CHỮ VIẾT",
    nhom2Note: "5 ý × 10 = 50 điểm → Quy đổi tối đa 5,0 điểm",
    sections: [
      { 
        group: 1, 
        title: "1. Mở bài", 
        items: [
          { id: "1.1", text: "Tạo được không khí giao tiếp gần gũi, tự nhiên, tôn trọng người nghe." },
          { id: "1.2", text: "Nêu rõ ràng và đóng khung [ ] đúng thói quen / quan niệm cần thuyết phục từ bỏ." }
        ]
      },
      { 
        group: 1, 
        title: "2. Thân bài – Ý 1 (Biểu hiện & Đồng cảm)", 
        items: [
          { id: "2.1", text: "Chỉ ra được biểu hiện cụ thể, chân thực của thói quen / quan niệm cần từ bỏ." },
          { id: "2.2", text: "Thể hiện sự thấu hiểu tâm lí, lí do người nghe duy trì thói quen / quan niệm đó [ĐC]." }
        ]
      },
      { 
        group: 1, 
        title: "3. Thân bài – Ý 2 (Phân tích tác hại)", 
        items: [
          { id: "3.1", text: "Nêu được ít nhất 2 luận điểm phân tích rõ tác hại / bất cập (gạch chân 2 nét)." },
          { id: "3.2", text: "Triển khai lí lẽ sắc bén kết hợp bằng chứng thực tế xác thực (gạch chân 1 nét)." }
        ]
      },
      { 
        group: 1, 
        title: "4. Thân bài – Ý 3 (Lợi ích & Giải pháp)", 
        items: [
          { id: "4.1", text: "Chỉ ra được những lợi ích tích cực, thiết thực khi từ bỏ thói quen / quan niệm." },
          { id: "4.2", text: "Đề xuất giải pháp cụ thể, khả thi, vừa sức và bày tỏ thiện chí đồng hành [GP]." }
        ]
      },
      { 
        group: 1, 
        title: "5. Kết bài", 
        items: [
          { id: "5.1", text: "Khẳng định lại ý nghĩa, tầm quan trọng của việc từ bỏ thói quen / quan niệm." },
          { id: "5.2", text: "Gửi lời động viên chân thành, bày tỏ niềm tin vào sự thay đổi của người nghe." }
        ]
      },
      { 
        group: 2, 
        title: "6. Kĩ năng viết & Thực hiện hướng dẫn", 
        items: [
          { id: "6.1", text: "Giọng điệu chân thành, khách quan, tôn trọng, tránh áp đặt hay chỉ trích." },
          { id: "6.2", text: "Sử dụng mạch lạc và khoanh tròn ≥ 5 từ nối, gạch sóng phép lặp/thế, ghi [LK]." },
          { id: "6.3", text: "Thực hiện đầy đủ thao tác mã hóa hai màu bút trên bài viết đúng quy ước." }
        ]
      },
      { 
        group: 2, 
        title: "7. Chữ viết & Sự nghiêm túc", 
        items: [
          { id: "7.1", text: "Viết tay đủ dung lượng quy định (tối thiểu 1,5 – 2 trang giấy kẻ ngang)." },
          { id: "7.2", text: "Chữ viết rõ ràng, đều nét, cẩn thận; xuống dòng tách đoạn mạch lạc, sạch sẽ." }
        ]
      }
    ]
  }
};

let currentKhoi = "12";
let scores = {};
let danhSachLopHS = ` + JSON.stringify(studentsData, null, 2) + `;
let danhSachNguoiCham = []; // Danh sách các bạn đánh giá chéo đã chọn [{ lop, stt, name }]

window.addEventListener('DOMContentLoaded', () => {
  renderRubric("12");
  taiDanhSachHocSinh();
});

function taiDanhSachHocSinh() {
  const statusEl = document.getElementById('loading-status');

  if (!SCRIPT_URL || SCRIPT_URL.includes("DAN_LINK_WEB_APP") || !SCRIPT_URL.startsWith("http")) {
    statusEl.className = "alert alert-info";
    statusEl.innerHTML = "Đang sử dụng danh sách 6 lớp học từ sổ điểm năm học 2026-2027.";
    khoiTaoSelectors();
    return;
  }

  fetch(SCRIPT_URL)
    .then(res => res.json())
    .then(res => {
      if (res.status === 'success' && res.data && Object.keys(res.data).length > 0) {
        danhSachLopHS = res.data;
        statusEl.style.display = 'none';
      } else {
        statusEl.className = "alert alert-info";
        statusEl.innerHTML = "Hệ thống đang sử dụng danh sách 288 học sinh từ 6 lớp đã đồng bộ.";
      }
      khoiTaoSelectors();
    })
    .catch(err => {
      statusEl.className = "alert alert-info";
      statusEl.innerHTML = "Đang sử dụng danh sách học sinh đã đồng bộ từ sổ điểm.";
      khoiTaoSelectors();
    });
}

function khoiTaoSelectors() {
  const selLopTG = document.getElementById('select-lop-tacgia');
  const selLopNC = document.getElementById('select-lop-nguoicham');

  selLopTG.innerHTML = '<option value="">-- Chọn lớp tác giả --</option>';
  selLopNC.innerHTML = '<option value="ALL">-- Tất cả các lớp trong khối --</option>';

  const filteredClasses = Object.keys(danhSachLopHS).filter(lop => lop.startsWith(currentKhoi)).sort();

  filteredClasses.forEach(lop => {
    selLopTG.innerHTML += '<option value="' + lop + '">Lớp ' + lop + '</option>';
    selLopNC.innerHTML += '<option value="' + lop + '">Lớp ' + lop + '</option>';
  });

  capNhatDanhSachTacGia();
  capNhatDanhSachNguoiCham();
}

function capNhatDanhSachTacGia() {
  const lop = document.getElementById('select-lop-tacgia').value;
  const selTacGia = document.getElementById('select-tacgia');

  selTacGia.innerHTML = '<option value="">-- Chọn STT & Tác giả bài viết --</option>';

  if (lop && danhSachLopHS[lop]) {
    danhSachLopHS[lop].forEach(hs => {
      const sttFormatted = hs.stt ? String(hs.stt).padStart(2, '0') + '. ' : '';
      const label = sttFormatted + hs.name;
      const val = lop + '|' + hs.stt + '|' + hs.name;
      selTacGia.innerHTML += '<option value="' + val + '">' + label + '</option>';
    });
  }

  kiemTraTrungTen();
}

function capNhatDanhSachNguoiCham() {
  const lopLoc = document.getElementById('select-lop-nguoicham').value;
  const selNguoiCham = document.getElementById('select-nguoicham');

  selNguoiCham.innerHTML = '<option value="">+ Bấm để chọn thêm học sinh...</option>';

  const filteredClasses = Object.keys(danhSachLopHS).filter(lop => lop.startsWith(currentKhoi)).sort();

  if (lopLoc === 'ALL') {
    filteredClasses.forEach(lop => {
      let groupHtml = '<optgroup label="Lớp ' + lop + '">';
      if (danhSachLopHS[lop]) {
        danhSachLopHS[lop].forEach(hs => {
          const isAdded = danhSachNguoiCham.some(r => r.lop === lop && r.stt === String(hs.stt));
          if (!isAdded) {
            const sttFormatted = hs.stt ? String(hs.stt).padStart(2, '0') + '. ' : '';
            const label = '[' + lop + '] ' + sttFormatted + hs.name;
            const val = lop + '|' + hs.stt + '|' + hs.name;
            groupHtml += '<option value="' + val + '">' + label + '</option>';
          }
        });
      }
      groupHtml += '</optgroup>';
      selNguoiCham.innerHTML += groupHtml;
    });
  } else if (danhSachLopHS[lopLoc]) {
    danhSachLopHS[lopLoc].forEach(hs => {
      const isAdded = danhSachNguoiCham.some(r => r.lop === lopLoc && r.stt === String(hs.stt));
      if (!isAdded) {
        const sttFormatted = hs.stt ? String(hs.stt).padStart(2, '0') + '. ' : '';
        const label = sttFormatted + hs.name;
        const val = lopLoc + '|' + hs.stt + '|' + hs.name;
        selNguoiCham.innerHTML += '<option value="' + val + '">' + label + '</option>';
      }
    });
  }
}

// Thêm một bạn vào nhóm người đánh giá chéo
function themNguoiCham() {
  const sel = document.getElementById('select-nguoicham');
  const val = sel.value;
  if (!val) return;

  const [lop, stt, name] = val.split('|');

  // Kiểm tra trùng với tác giả bài viết
  const rawTacGia = document.getElementById('select-tacgia').value;
  if (rawTacGia) {
    const [lopTG, sttTG] = rawTacGia.split('|');
    if (lopTG === lop && sttTG === stt) {
      alert("Học sinh này là tác giả của bài viết, không thể thêm vào nhóm đánh giá!");
      sel.value = "";
      return;
    }
  }

  // Kiểm tra đã có trong danh sách chưa
  const alreadyExists = danhSachNguoiCham.some(r => r.lop === lop && r.stt === stt);
  if (alreadyExists) {
    alert("Bạn " + name + " đã có trong danh sách người chấm rồi!");
    sel.value = "";
    return;
  }

  danhSachNguoiCham.push({ lop: lop, stt: stt, name: name });
  sel.value = ""; // Reset dropdown để chọn tiếp bạn khác

  capNhatGiaoDienNguoiCham();
  capNhatDanhSachNguoiCham(); // Cập nhật lại dropdown loại trừ bạn đã chọn
  kiemTraTrungTen();
}

// Xóa một bạn khỏi nhóm người đánh giá chéo
function xoaNguoiCham(index) {
  danhSachNguoiCham.splice(index, 1);
  capNhatGiaoDienNguoiCham();
  capNhatDanhSachNguoiCham();
  kiemTraTrungTen();
}

// Render các thẻ chip học sinh đã chọn
function capNhatGiaoDienNguoiCham() {
  const container = document.getElementById('reviewer-chips-container');
  const countBadge = document.getElementById('lbl-so-nguoi-cham');

  countBadge.innerText = 'Đã chọn: ' + danhSachNguoiCham.length + ' bạn';

  if (danhSachNguoiCham.length === 0) {
    container.innerHTML = '<span class="empty-reviewer-note">Chưa chọn bạn nào. Vui lòng bấm vào ô chọn ở trên để thêm người chấm.</span>';
    return;
  }

  let html = '';
  danhSachNguoiCham.forEach((hs, idx) => {
    const sttFormatted = hs.stt ? String(hs.stt).padStart(2, '0') + '. ' : '';
    html += '<div class="reviewer-chip">' +
      '<span>[' + hs.lop + '] ' + sttFormatted + hs.name + '</span>' +
      '<button type="button" class="reviewer-chip-remove" onclick="xoaNguoiCham(' + idx + ')" title="Xóa bạn này">×</button>' +
    '</div>';
  });

  container.innerHTML = html;
}

function kiemTraTrungTen() {
  const rawTacGia = document.getElementById('select-tacgia').value;
  const warn = document.getElementById('warn-trung');

  if (rawTacGia && danhSachNguoiCham.length > 0) {
    const [lopTG, sttTG] = rawTacGia.split('|');
    const hasConflict = danhSachNguoiCham.some(r => r.lop === lopTG && r.stt === sttTG);
    warn.style.display = hasConflict ? 'block' : 'none';
  } else {
    warn.style.display = 'none';
  }
}

function chonKhoi(khoi) {
  currentKhoi = khoi;
  document.getElementById('tab-khoi-12').classList.toggle('active', khoi === '12');
  document.getElementById('tab-khoi-10').classList.toggle('active', khoi === '10');

  scores = {};
  danhSachNguoiCham = [];
  capNhatGiaoDienNguoiCham();
  tinhDiem();
  renderRubric(khoi);
  khoiTaoSelectors();
}

function renderRubric(khoi) {
  const data = RUBRIC_DATA[khoi];
  document.getElementById('topic-subtitle').innerText = data.subtitle;

  const container = document.getElementById('rubric-container');
  let html = '<div class="card"><div class="card-title">' +
    '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>' +
    'I. Bảng kiểm đánh giá chi tiết từng yêu cầu (Thang điểm 1 – 10)' +
  '</div>';

  let currentGroup = 0;

  data.sections.forEach(sec => {
    if (sec.group !== currentGroup) {
      currentGroup = sec.group;
      const title = currentGroup === 1 ? data.nhom1Title : data.nhom2Title;
      const note = currentGroup === 1 ? data.nhom1Note : data.nhom2Note;
      html += '<div class="group-banner">' +
        '<div>' + title + '</div>' +
        '<span class="group-badge">' + note + '</span>' +
      '</div>';
    }

    html += '<div class="section-title">▸ ' + sec.title + '</div>';

    sec.items.forEach(item => {
      let buttonsHtml = '';
      for (let i = 1; i <= 10; i++) {
        buttonsHtml += '<button type="button" class="score-btn" id="btn-' + item.id + '-' + i + '\" onclick=\"chonDiem(\\\'' + item.id + '\\\', ' + i + ')\">' + i + '</button>';
      }

      html += '<div class="criterion-item" id="box-' + item.id + '">' +
        '<div class="criterion-header">' +
          '<div class="criterion-text">' +
            '<span class="criterion-code">Tiêu chí ' + item.id + ':</span> ' + item.text +
          '</div>' +
          '<span class="criterion-badge" id="badge-' + item.id + '">Chưa chấm</span>' +
        '</div>' +
        '<div class="score-grid">' + buttonsHtml + '</div>' +
      '</div>';
    });
  });

  html += '</div>';
  container.innerHTML = html;
}

function chonDiem(id, val) {
  scores[id] = val;

  for (let i = 1; i <= 10; i++) {
    const btn = document.getElementById('btn-' + id + '-' + i);
    if (btn) btn.classList.toggle('selected', i === val);
  }

  const box = document.getElementById('box-' + id);
  if (box) box.classList.add('scored');

  const badge = document.getElementById('badge-' + id);
  if (badge) badge.innerText = val + ' / 10 điểm';

  tinhDiem();
}

function tinhDiem() {
  const nhom1Keys = ["1.1", "1.2", "2.1", "2.2", "3.1", "3.2", "4.1", "4.2", "5.1", "5.2"];
  const nhom2Keys = ["6.1", "6.2", "6.3", "7.1", "7.2"];

  let sum1 = 0, sum2 = 0;
  nhom1Keys.forEach(k => { if (scores[k]) sum1 += scores[k]; });
  nhom2Keys.forEach(k => { if (scores[k]) sum2 += scores[k]; });

  const diemNhom1 = (sum1 / 20).toFixed(2);
  const diemNhom2 = (sum2 / 10).toFixed(2);
  const tongDiem = (parseFloat(diemNhom1) + parseFloat(diemNhom2)).toFixed(2);

  document.getElementById('lbl-nhom1').innerText = diemNhom1;
  document.getElementById('lbl-nhom2').innerText = diemNhom2;
  document.getElementById('lbl-tong').innerText = tongDiem;

  const countScored = Object.keys(scores).length;
  document.getElementById('lbl-tiendo').innerText = 'Đã chấm: ' + countScored + ' / 15 tiêu chí';

  return { diemNhom1, diemNhom2, tongDiem, countScored };
}

function guiKetQua() {
  const rawTacGia = document.getElementById('select-tacgia').value;
  const diemSang = document.getElementById('txt-diemsang').value.trim();
  const canCaiThien = document.getElementById('txt-caithien').value.trim();
  const phanLamTotNhat = document.getElementById('txt-lamtot').value.trim();
  const baiHocRutRa = document.getElementById('txt-baihoc').value.trim();

  if (!rawTacGia) {
    alert("Vui lòng chọn Tác giả bài viết được chấm!");
    return;
  }

  if (danhSachNguoiCham.length === 0) {
    alert("Vui lòng chọn ít nhất 1 bạn trong mục Bạn đánh giá chéo!");
    return;
  }

  const [lopTG, sttTG, tenTG] = rawTacGia.split('|');

  // Kiểm tra không cho tác giả tự chấm
  const hasConflict = danhSachNguoiCham.some(r => r.lop === lopTG && r.stt === sttTG);
  if (hasConflict) {
    alert("Tác giả bài viết không thể tự chấm bài của chính mình! Vui lòng xóa tên tác giả khỏi nhóm đánh giá.");
    return;
  }

  const { diemNhom1, diemNhom2, tongDiem, countScored } = tinhDiem();
  if (countScored < 15) {
    alert('Em mới chấm ' + countScored + '/15 tiêu chí. Vui lòng chấm đủ toàn bộ 15 tiêu chí trước khi gửi!');
    const allKeys = ["1.1", "1.2", "2.1", "2.2", "3.1", "3.2", "4.1", "4.2", "5.1", "5.2", "6.1", "6.2", "6.3", "7.1", "7.2"];
    const firstMissing = allKeys.find(k => !scores[k]);
    if (firstMissing) {
      const el = document.getElementById('box-' + firstMissing);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  if (!diemSang || !canCaiThien || !phanLamTotNhat || !baiHocRutRa) {
    alert("Vui lòng điền đầy đủ cả 4 mục Phản hồi rút kinh nghiệm & Củng cố kiểu bài ở phần II!");
    return;
  }

  // Ghép chuỗi danh sách STT và tên người chấm
  const sttNguoiChamStr = danhSachNguoiCham.map(r => r.stt).join(', ');
  const nguoiChamStr = danhSachNguoiCham.map(r => r.name + ' (' + r.lop + ')').join('; ');
  const lopNguoiChamStr = Array.from(new Set(danhSachNguoiCham.map(r => r.lop))).join(', ');

  const payload = {
    khoi: currentKhoi,
    lop: lopTG,
    lopNguoiCham: lopNguoiChamStr,
    sttTacGia: sttTG,
    tacGia: tenTG,
    sttNguoiCham: sttNguoiChamStr,
    nguoiCham: nguoiChamStr,
    danhSachNguoiCham: danhSachNguoiCham,
    scores: scores,
    diemNhom1: diemNhom1,
    diemNhom2: diemNhom2,
    tongDiem: tongDiem,
    diemSang: diemSang,
    canCaiThien: canCaiThien,
    phanLamTotNhat: phanLamTotNhat,
    baiHocRutRa: baiHocRutRa
  };

  const btn = document.getElementById('btn-submit');
  btn.disabled = true;
  btn.innerText = "Đang gửi...";

  fetch(SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify(payload)
  })
  .then(res => res.json())
  .then(res => {
    if (res.status === 'success') {
      hienThiXacNhan(payload, false);
    } else {
      alert("Lỗi khi lưu dữ liệu vào Google Sheets: " + res.message);
      btn.disabled = false;
      btn.innerText = "Gửi kết quả";
    }
  })
  .catch(err => {
    alert("Lỗi kết nối mạng: " + err.message + ". Vui lòng thử bấm Gửi lại!");
    btn.disabled = false;
    btn.innerText = "Gửi kết quả";
  });
}

function hienThiXacNhan(data, isMock) {
  document.getElementById('main-form').style.display = 'none';
  document.getElementById('bottom-bar').style.display = 'none';
  document.getElementById('success-screen').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });

  const now = new Date();
  const timeStr = now.toLocaleDateString('vi-VN') + ' ' + now.toLocaleTimeString('vi-VN');

  let reviewersHtml = '';
  if (data.danhSachNguoiCham && data.danhSachNguoiCham.length > 0) {
    reviewersHtml = data.danhSachNguoiCham.map(r => 'STT ' + String(r.stt).padStart(2, '0') + ' – ' + r.name + ' (' + r.lop + ')').join('<br>');
  } else {
    reviewersHtml = 'STT ' + data.sttNguoiCham + ' – ' + data.nguoiCham;
  }

  const receiptHtml = 
    '<div class="receipt-row">' +
      '<span class="label">Thời gian ghi nhận:</span>' +
      '<span class="value">' + timeStr + '</span>' +
    '</div>' +
    '<div class="receipt-row">' +
      '<span class="label">Khối học tập:</span>' +
      '<span class="value">Ngữ văn ' + data.khoi + '</span>' +
    '</div>' +
    '<div class="receipt-row">' +
      '<span class="label">Tác giả bài viết:</span>' +
      '<span class="value">Lớp ' + data.lop + ' – STT ' + String(data.sttTacGia).padStart(2, '0') + ' – ' + data.tacGia + '</span>' +
    '</div>' +
    '<div class="receipt-row" style="align-items:flex-start;">' +
      '<span class="label">Bạn đánh giá chéo (' + (data.danhSachNguoiCham ? data.danhSachNguoiCham.length : 1) + ' bạn):</span>' +
      '<span class="value" style="line-height:1.5;">' + reviewersHtml + '</span>' +
    '</div>' +
    '<div class="receipt-row">' +
      '<span class="label">Điểm Nhóm 1 (Cấu trúc bài):</span>' +
      '<span class="value">' + data.diemNhom1 + ' / 5,00 điểm</span>' +
    '</div>' +
    '<div class="receipt-row">' +
      '<span class="label">Điểm Nhóm 2 (Kĩ năng & Chữ viết):</span>' +
      '<span class="value">' + data.diemNhom2 + ' / 5,00 điểm</span>' +
    '</div>' +
    '<div class="receipt-row" style="background:#fef2f2; padding:8px 6px; border-radius:6px; margin-top:6px;">' +
      '<span class="label" style="font-weight:700; color:#991b1b;">TỔNG ĐIỂM CHUNG CUỘC:</span>' +
      '<span class="value total-highlight">' + data.tongDiem + ' / 10,00</span>' +
    '</div>';

  document.getElementById('receipt-details').innerHTML = receiptHtml;
}
</script>
</body>
</html>
`;

fs.writeFileSync('C:/Users/le ban/.gemini/antigravity/scratch/ung-dung-danh-gia-dong-dang/index.html', template, 'utf8');
console.log('Successfully updated index.html for multiple reviewers!');
