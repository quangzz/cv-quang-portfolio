# Changelog

Mọi thay đổi đáng chú ý của portfolio Phạm Phúc Quang (`cv_quang`) được ghi tại đây.
Định dạng theo [Keep a Changelog](https://keepachangelog.com/vi/1.1.0/), phiên bản theo [Semantic Versioning](https://semver.org/lang/vi/).

## [1.3.1] - 2026-12-07 (Nháp chờ Tech Lead duyệt)

### Thêm
- Khối **Trải Nghiệm OmniOps AI Studio** (`#demo`) với ảnh giao diện thực tế (`/previews/omniops-studio.png`), 4 điểm trải nghiệm công khai và liên kết dùng thử trực tiếp (`https://omniops-ai-studio.vercel.app/`).
- Nút **Dùng Thử OmniOps AI** tại Hero, mục **Demo AI** trên Navbar và thẻ dự án #1 **OmniOps AI Studio** (nâng tổng lên 13 dự án kèm nút *Dùng thử trực tiếp* & *Đặt dự án tương tự*).
- Ảnh chân dung cá nhân (`/avatar-quang.jpg`) tích hợp tại Hero, Navbar, khu Liên hệ, Footer.
- Ảnh chia sẻ mạng xã hội **OG Banner `1200×630`** (`/og-banner.png`) cùng thẻ `og:image` / `twitter:image` và dữ liệu có cấu trúc **SEO JSON-LD** (`Person`, `ProfessionalService`, `FAQPage`).
- Header cache 1 ngày trong `vercel.json` cho `/avatar-quang.jpg`, `/og-banner.png` và `/previews/*`.

### Thay đổi
- Rút gọn mặc định hiển thị **6 dự án nổi bật** ở chế độ Freelance kèm nút mở rộng xem toàn bộ 13 dự án (tự mở khóa khi bấm logo đối tác, lọc danh mục, chuyển sang chế độ CV hoặc in PDF).
- Cập nhật logo chính thức sắc nét cho **AI for Good 2026** (`/logos/ai-for-good.png`) và **Ensure Gold** (`/logos/ensure-gold.jpg`).

### Sửa lỗi
- Sửa trạng thái highlight active trên Navbar khi cuộn ngược về đầu trang `#hero` ở chế độ Freelance.

## [1.3.0] - 2026-12-07

### Thêm
- Chế độ song song **Thuê Freelance** (mặc định) và **Hồ sơ CV** với nút chuyển nhanh trên Navbar, Hero và thẻ liên hệ; bấm in PDF tự động xuất bản Hồ sơ CV đầy đủ ở giao diện sáng.
- Khu vực **Gói Dịch Vụ & Bảng Giá Tham Khảo** (`#services`) gồm 4 gói đóng gói rõ hạng mục bàn giao, thời gian và khoảng giá khởi điểm (`Từ 4 triệu` đến `Từ 25 triệu VNĐ`) kèm nút chọn nhận báo giá.
- Khu vực **Quy trình hợp tác 4 bước** (`#process`) và **Câu hỏi thường gặp** (`#faq`) dạng accordion giải đáp thanh toán, mã nguồn, chi phí API/hosting, bảo hành và NDA.
- Nút **Đặt dự án tương tự** trên từng thẻ dự án trong chế độ Freelance (tự gắn chip tham chiếu ở form báo giá mà không ghi đè nội dung người dùng nhập).
- Biểu mẫu yêu cầu báo giá hỗ trợ gửi trực tiếp qua Webhook / Formspree / Web3Forms (`VITE_LEAD_FORM_ENDPOINT`) kèm chế độ tạo bản tóm tắt Brief gửi 1 chạm qua Zalo (`https://zalo.me/0963253930`) hoặc Email khi chạy tĩnh.
- Nút **Chat Zalo nhanh** nổi góc phải dưới ở chế độ Freelance và liên kết Zalo/SĐT/Email bấm trực tiếp tại Footer.
- Bộ logo thương hiệu thật cho MSB, Nestlé MILO, TechcomLife, DocNhanh, CLB Cùng AI và Unikon; tách thành 12 thẻ dự án thực chiến riêng biệt.
- Thẻ SEO Open Graph / Twitter Card / Canonical (`https://cvquang.vercel.app/`) và mẫu cấu hình `.env.example`.

### Thay đổi
- Tách nhỏ `HeroBento`, `ProjectsShowcase`, `ContactSection` thành các component đơn nhiệm (`HeroQuickCard`, `HeroProofBar`, `ProjectCard`, `DirectContactCard`, `QuoteRequestForm`, `QuoteFreelanceFields`, `BriefStatusBanner`).
- Đồng bộ header cache trong `vercel.json` (`/logos/*` cache 1 ngày, `/version.json` không cache) khớp với `firebase.json`.

## [1.2.0] - 2026-10-25

### Thêm
- Hero: bộ chọn "Xem hồ sơ theo vị trí" (Tất cả / AI Engineer / IT Support) thay cho các icon trên navbar.
- Navbar làm nổi mục đang xem khi cuộn trang (`aria-current`).
- Thẻ dự án và nhóm kỹ năng có nút "Xem chi tiết" / "Thu gọn". Bản in PDF vẫn hiện đủ nội dung.
- CSS riêng cho bản in / "Lưu hồ sơ PDF". Trang tự chuyển sang giao diện sáng khi in.
- Phần Dự án hiện thông báo kèm nút "Xem tất cả" khi bộ lọc không có kết quả.

### Thay đổi
- Bộ lọc vai trò áp dụng nhất quán: chế độ AI ẩn dự án IT, thẻ số liệu Hero lọc theo vai trò.
- Thẻ số liệu Hero xếp 2 cột trên mobile. Chức danh tách thành 2 dòng. Thẻ bên phải đổi thành "Liên hệ nhanh".
- Rút ngắn tiêu đề các phần Kỹ năng, Dự án, Kinh nghiệm, Học vấn, Liên hệ.
- Nút gửi form đổi thành "Soạn Email", kèm giải thích rằng nút này mở ứng dụng email trên máy.
- Thẻ kỹ năng của nhóm không chọn bớt mờ (tăng tương phản). Nhóm đang chọn có viền. Bỏ nhãn "Core".
- Khu Liên hệ chỉ hiện địa chỉ rút gọn.
- Firebase Hosting: chỉ cache `immutable` cho `/assets/**`. Logo cache 1 ngày, `version.json` không cache.

### Sửa lỗi
- Email không còn bị cắt ở Hero và Liên hệ.
- Navbar không còn tràn ngang trên màn hình 360px.
- Bấm logo đối tác ở Hero luôn cuộn tới đúng dự án, kể cả khi đang lọc.
- Tiêu đề phần không còn bị navbar che khi nhảy tới anchor. Tôn trọng `prefers-reduced-motion`.
- Trang không còn sập khi trình duyệt chặn `localStorage`. Không còn chớp sáng khi tải ở chế độ tối.
- Sao chép số điện thoại/email báo lỗi rõ ràng khi trình duyệt không cho phép.
- Sơ đồ kiến trúc dự án không còn bị cắt chữ.
- Chuẩn hoá tên "Phạm Phúc Quang" trong README và tài liệu.

### Trợ năng
- Thêm `aria-pressed`, `aria-expanded`, `aria-controls`, `aria-live`, `role="alert"`/`role="status"`, `aria-invalid` cho các nút và form.
- Viền focus khi điều hướng bằng bàn phím. Logo có nhãn chữ không bị đọc tên lặp lại.

### Nội bộ
- Pipeline điều phối Claude (reviewer) ↔ Antigravity (agent) tại `.agents/pipeline/`.

## [1.1.0] - 2026-10-22

### Thêm
- Logo chính thức của các thương hiệu, đối tác và trường học.
- Tích hợp bộ chuẩn `urah-agent-standards`.

### Thay đổi
- Tối giản navbar và Hero.
- Thống nhất họ tên "Phạm Phúc Quang".
