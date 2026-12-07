# Website Dịch Vụ Freelance & Portfolio — Phạm Phúc Quang

Trang Landing Page kết hợp **Bán dịch vụ Freelance (Website, Giải pháp AI Sự kiện, Chatbot RAG, Hạ tầng IT)** và **Hồ sơ năng lực CV** của **Phạm Phúc Quang** (*AI-Driven Software Engineer / Creative Technologist* & *IT Helpdesk & System Support Specialist*).

## 1. Công Nghệ & Tính Năng Chính
- **React 19 + TypeScript + Vite 6 + Tailwind CSS v4** (Energetic Bento Grid, Dark / Light mode)
- **Lucide React Icons**
- **Song song 2 chế độ xem (`Thuê Freelance` mặc định & `Hồ sơ CV`)**:
  - **Chế độ Freelance**: Hero giá trị bán hàng, 4 gói dịch vụ có khoảng giá khởi điểm, 12 dự án thực chiến kèm nút *"Đặt dự án tương tự"*, quy trình 4 bước, FAQ giải đáp băn khoăn, nút Zalo chốt nhanh & biểu mẫu yêu cầu báo giá.
  - **Chế độ CV**: Bộ lọc vai trò (Tất cả / AI Engineer / IT Support), 6 nhóm kỹ năng, 12 dự án, lịch sử công tác, học vấn & hỗ trợ in/lưu CV PDF chuẩn sáng.
- **Nhận Lead linh hoạt**: Hỗ trợ gửi trực tiếp tới Webhook / Formspree / Web3Forms qua biến môi trường `VITE_LEAD_FORM_ENDPOINT` (xem `.env.example`), và tự động tạo bản Brief gửi 1 chạm qua Zalo / Email khi chạy ở chế độ tĩnh thuần.

## 2. Chạy Dự Án Tại Máy (Local)
```bash
cd E:\cv_quang
npm install
npm run dev
```

## 3. Kích Hoạt Gửi Form Báo Giá Tự Động (Tùy Chọn)
Sao chép `.env.example` thành `.env.local` (hoặc cấu hình trên Vercel Environment Variables):
```env
VITE_LEAD_FORM_ENDPOINT=https://formspree.io/f/<form-id>
# Hoặc Web3Forms:
# VITE_LEAD_FORM_ENDPOINT=https://api.web3forms.com/submit
# VITE_LEAD_FORM_ACCESS_KEY=<access-key>
```

## 4. Build & Deploy
- **Build kiểm tra production**:
  ```bash
  npm run build
  ```
- **Deploy Vercel**: Đã có sẵn cấu hình `vercel.json` (SPA rewrites, security headers, cache headers).
- **Deploy Firebase Hosting**: Đã có sẵn cấu hình `firebase.json` trỏ tới thư mục `dist`.
