import {
  FaqItem,
  FeaturedDemoProduct,
  FreelanceMetric,
  ServicePackage,
  WorkflowStep,
} from '../types/portfolio';

// Sản phẩm Live Demo công khai giúp khách hàng tự trải nghiệm trực tiếp năng lực AI & Full-Stack
export const FEATURED_DEMO_PRODUCT: FeaturedDemoProduct = {
  id: 'omniops-ai-studio',
  name: 'OmniOps AI Studio',
  subtitle: 'Multi-Agent Command Center & Growth Engine',
  badgeText: 'Live Demo Công Khai • Không Cần Đăng Nhập',
  demoUrl: 'https://omniops-ai-studio.vercel.app/',
  previewImage: '/previews/omniops-studio.webp',
  summary:
    'Trải nghiệm trực tiếp hệ thống điều phối Multi-Agent chạy trên n8n do mình tự thiết kế và phát triển: tự động đối soát đơn hàng TMĐT 3 chiều bằng Code (0% sai số), phân tích đánh giá ứng dụng để sinh kịch bản quảng cáo TikTok đạt chuẩn Brand Safety và kiểm soát tài liệu mật bằng phân quyền RBAC (HMAC-SHA256).',
  highlights: [
    {
      title: '4 Kịch bản Demo 1-Click',
      detail: 'Chạy thử ngay đối soát 5 phòng ban, phân tích App Reviews hoặc test chống Prompt Injection.',
    },
    {
      title: 'Đội ngũ 4 Sub-Agents (n8n)',
      detail: 'Manager_Agent điều phối động Data_Ops, Growth_Insight, RAG_Policy và Reporter_Critic.',
    },
    {
      title: 'Upload CSV & Đối soát thực',
      detail: 'Chuyển bộ dữ liệu mẫu/Stress Test hoặc tải file CSV để đối chiếu doanh thu – ví sàn tức thì.',
    },
    {
      title: '6 Vai trò RBAC (HMAC-SHA256)',
      detail: 'Chuyển đổi nhanh giữa BGĐ, Kế toán, Sale, Kho để kiểm chứng cơ chế chặn tài liệu mật.',
    },
  ],
  techStack: ['React 19', 'TypeScript', 'Node.js Express', 'n8n Multi-Agent', 'Dual Gemini AI', 'HMAC-SHA256 RBAC'],
};

// Kênh liên hệ chốt nhanh cho khách hàng Freelance tại Việt Nam
export const FREELANCE_CONTACT = {
  zaloUrl: 'https://zalo.me/0963253930',
  phoneHref: 'tel:0963253930',
  availabilityBadge: 'Đang nhận dự án • Còn 2 slot triển khai',
  responseSla: 'Phản hồi trong 2 giờ làm việc',
  workingArea: 'Hà Nội (On-site) & Toàn quốc (Remote)',
  directPitch:
    'Làm việc trực tiếp 1-1 với kỹ sư AI & Full-Stack đứng sau các chiến dịch của Nestlé MILO, MSB, Abbott Ensure Gold, Nutifood và GE Vernova. Ứng dụng quy trình AI-Driven Engineering giúp ra mắt sản phẩm nhanh gấp 5 lần, bàn giao trọn bộ mã nguồn và kiểm thử chuẩn bảo mật.',
};

// 4 Chỉ số chứng minh năng lực dành cho khách hàng mua dịch vụ
export const FREELANCE_METRICS: FreelanceMetric[] = [
  {
    label: 'Dự án & Sản phẩm',
    value: '13+ Dự án',
    description: 'Triển khai thực tế cho tập đoàn quốc tế, ngân hàng, FMCG và sản phẩm AI tự chủ',
    accentColor: 'from-indigo-500 to-cyan-500',
  },
  {
    label: 'Lưu lượng AI thực tế',
    value: '50,000+',
    description: 'Lượt tạo video/ảnh AI & 3.59M+ tương tác TikTok vận hành mượt trong chiến dịch thật',
    accentColor: 'from-amber-500 to-orange-500',
  },
  {
    label: 'Tốc độ ra mắt',
    value: '5x Faster',
    description: 'Quy trình Vibe Coding chuẩn hóa kiến trúc giúp rút ngắn thời gian từ ý tưởng tới bản chạy thật',
    accentColor: 'from-cyan-500 to-emerald-500',
  },
  {
    label: 'Chuẩn bảo mật',
    value: 'OWASP L2',
    description: 'Kinh nghiệm vượt qua kiểm định bảo mật doanh nghiệp OWASP ASVS Level 2 & API Top 10',
    accentColor: 'from-rose-500 to-violet-500',
  },
];

// 4 Gói dịch vụ Freelance đóng gói rõ phạm vi, thời gian và khoảng giá khởi điểm
export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'web-landing-app',
    title: 'Landing Page & Web App Bán Hàng / Doanh Nghiệp',
    tagline: 'Chuẩn chuyển đổi, tải siêu nhanh, dễ tự cập nhật nội dung',
    startingPrice: 'Từ 8 triệu VNĐ',
    priceNote: 'Trọn gói thiết kế & lập trình',
    timeline: '5 – 10 ngày',
    suggestedBudget: 'Dưới 15 triệu',
    targetAudience: 'SME, Startup, Khóa học, Thương hiệu cá nhân & Sản phẩm mới',
    accent: 'indigo',
    iconName: 'Globe',
    deliverables: [
      'Thiết kế giao diện hiện đại (Mobile-first, Sáng/Tối) tối ưu tỷ lệ chuyển đổi',
      'Tích hợp Form nhận khách đổ thẳng về Zalo / Email / Google Sheets / CRM',
      'Trang quản trị cơ bản giúp tự sửa giá, lịch trình, bài viết không cần code',
      'Tối ưu SEO nền tảng, Open Graph chia sẻ mạng xã hội & tốc độ tải dưới 1.5s',
      'Bàn giao 100% mã nguồn sạch + hỗ trợ trỏ tên miền & triển khai lên Hosting',
    ],
    referenceClients: ['CLB Cùng AI', 'Unikon SME Workshop'],
  },
  {
    id: 'ai-event-campaign',
    title: 'Giải Pháp AI Sự Kiện & Chiến Dịch Marketing Tương Tác',
    tagline: 'Tạo viral thương hiệu bằng Photobooth AI, Video Face Swap & Mini App',
    startingPrice: 'Từ 25 triệu VNĐ',
    priceNote: 'Theo quy mô kịch bản & tải người dùng',
    timeline: '2 – 4 tuần',
    suggestedBudget: '25 – 50 triệu',
    targetAudience: 'Agency Sự kiện/Creative, Nhãn hàng FMCG, Ngân hàng & Triển lãm lớn',
    isPopular: true,
    accent: 'cyan',
    iconName: 'Sparkles',
    deliverables: [
      'Phát triển Photobooth AI, Video Face Swap, Voice AI hoặc Zalo Mini App trọn gói',
      'Tương tác đa màn hình LED thời gian thực (WebSockets độ trễ < 50ms)',
      'Bộ lọc Brand Safety kiểm duyệt khuôn mặt & nội dung, chống spam OTP/API',
      'Dashboard theo dõi lượt tham gia, phễu chuyển đổi & hàng đợi GPU thời gian thực',
      'Hỗ trợ kiểm thử chịu tải trước chiến dịch và tùy chọn trực kỹ thuật tại sự kiện',
    ],
    referenceClients: ['MSB', 'Nestlé MILO', 'Ensure Gold', 'Nutifood', 'GE Vernova'],
  },
  {
    id: 'rag-chatbot-automation',
    title: 'Chatbot AI (RAG) & Hệ Thống Tự Động Hóa Nội Bộ',
    tagline: 'Hỏi đáp đúng tài liệu doanh nghiệp, giảm tải CSKH và biên tập',
    startingPrice: 'Từ 15 triệu VNĐ',
    priceNote: 'Bao gồm thiết lập pipeline & bảo mật',
    timeline: '1 – 3 tuần',
    suggestedBudget: '15 – 25 triệu',
    targetAudience: 'Doanh nghiệp có kho dữ liệu lớn, Tòa soạn, Giáo dục & Đội vận hành',
    accent: 'emerald',
    iconName: 'Bot',
    deliverables: [
      'Xây dựng Chatbot AI tra cứu chính xác trên tài liệu nội bộ (Kiến trúc RAG)',
      'Lớp kiểm duyệt nội dung (Moderation) ngăn AI trả lời sai lệch thông tin',
      'Tự động hóa quét tin, tóm tắt tài liệu, sinh nội dung & đẩy thông báo thời gian thực',
      'Dashboard quản lý lịch sử hội thoại, phân quyền người dùng và kiểm soát chi phí API',
      'Đóng gói Docker + Reverse Proxy SSL bảo mật, chạy trên Cloud hoặc Server riêng',
    ],
    referenceClients: ['OmniOps AI Studio', 'DocNhanh (Báo Công Thương)', 'Triển Lãm Quốc Gia 80 Năm'],
  },
  {
    id: 'it-gpu-event-infra',
    title: 'Hạ Tầng IT, Máy Trạm GPU & Vận Hành Kỹ Thuật Sự Kiện',
    tagline: 'Đảm bảo hệ thống mạng, phần cứng & màn LED hoạt động ổn định 100%',
    startingPrice: 'Từ 4 triệu VNĐ',
    priceNote: 'Theo sự kiện hoặc gói bảo trì định kỳ',
    timeline: '1 – 3 ngày',
    suggestedBudget: 'Dưới 15 triệu',
    targetAudience: 'Sự kiện tại Hà Nội, Văn phòng doanh nghiệp & Phòng Lab AI',
    accent: 'amber',
    iconName: 'Server',
    deliverables: [
      'Khảo sát, thiết lập mạng LAN/Wi-Fi chuyên dụng & kết nối màn LED sự kiện',
      'Lắp ráp, tối ưu Workstation GPU, thiết bị nhúng NVIDIA Jetson Nano & Kiosk AI',
      'Cấu hình máy chấm công đồng bộ HR (ZKTeco/Ronald Jack) & hệ thống máy in LAN',
      'Hỗ trợ xử lý sự cố On-site / Remote với cam kết phản hồi SLA dưới 3 phút',
      'Lập tài liệu sơ đồ thiết bị & bàn giao quy trình vận hành (SOP) rõ ràng',
    ],
    referenceClients: ['GE Vernova Event', 'URAH Network', 'TriAn Corp'],
  },
];

// Các mức ngân sách gợi ý trong form yêu cầu báo giá
export const BUDGET_OPTIONS: string[] = [
  'Dưới 15 triệu',
  '15 – 25 triệu',
  '25 – 50 triệu',
  'Trên 50 triệu',
  'Chưa xác định / Cần tư vấn',
];

// Các mốc thời gian triển khai dự kiến
export const TIMELINE_OPTIONS: string[] = [
  'Gấp (trong 1 – 2 tuần)',
  'Tiêu chuẩn (3 – 4 tuần)',
  'Kế hoạch dài hạn (1 – 2 tháng)',
  'Linh hoạt theo tư vấn',
];

// Quy trình hợp tác 4 bước minh bạch cho khách hàng Freelance
export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: '01',
    title: 'Khảo Sát & Chốt Brief',
    duration: 'Trong 24 giờ',
    description:
      'Trao đổi nhanh 15–30 phút qua Zalo/Google Meet để hiểu mục tiêu kinh doanh, sau đó gửi đề xuất kiến trúc, mốc tiến độ và báo giá minh bạch.',
  },
  {
    stepNumber: '02',
    title: 'Demo Prototype & Kiến Trúc',
    duration: 'Ngày 2 – 4',
    description:
      'Dựng sớm giao diện mẫu và luồng chạy thử để khách hàng duyệt trực quan ngay từ đầu, tránh hiểu nhầm và tiết kiệm thời gian chỉnh sửa về sau.',
  },
  {
    stepNumber: '03',
    title: 'Lập Trình & Kiểm Thử Tải',
    duration: 'Theo từng mốc',
    description:
      'Hoàn thiện tính năng theo từng chặng ngắn có bản preview thật để kiểm tra liên tục trên mobile/desktop, rà soát bảo mật và hiệu năng API.',
  },
  {
    stepNumber: '04',
    title: 'Bàn Giao Source & Bảo Hành',
    duration: 'Nghiệm thu + 30–60 ngày',
    description:
      'Đưa sản phẩm lên tên miền/máy chủ chính thức, bàn giao 100% mã nguồn, tài liệu hướng dẫn và đồng hành bảo hành lỗi kỹ thuật miễn phí.',
  },
];

// Câu hỏi thường gặp giải tỏa băn khoăn của khách hàng khi thuê Freelancer
export const FREELANCE_FAQS: FaqItem[] = [
  {
    id: 'payment-terms',
    question: 'Lịch thanh toán dự án được chia như thế nào?',
    answer:
      'Thanh toán linh hoạt theo mốc nghiệm thu rõ ràng: thông thường 40% khi chốt phạm vi & khởi động, 30% khi nghiệm thu bản chạy thử (staging), và 30% còn lại khi bàn giao hoàn thiện lên môi trường thật.',
  },
  {
    id: 'source-code',
    question: 'Tôi có được nhận toàn bộ mã nguồn (Source Code) sau khi hoàn thành không?',
    answer:
      'Có. Sau khi hoàn tất nghiệm thu và thanh toán, bạn sở hữu 100% mã nguồn sạch trên Git repository cùng tài liệu cài đặt và hướng dẫn vận hành để đội ngũ nội bộ dễ dàng mở rộng về sau.',
  },
  {
    id: 'api-hosting-cost',
    question: 'Chi phí Server, Tên miền và API AI (OpenAI/Gemini/ElevenLabs) tính ra sao?',
    answer:
      'Hoàn toàn minh bạch. Mình tư vấn cấu hình tiết kiệm nhất (nhiều Landing Page/Web nhỏ có thể chạy miễn phí trên Vercel/Firebase) và ưu tiên thiết lập trên tài khoản chính chủ của bạn để bạn trực tiếp kiểm soát hóa đơn thực tế.',
  },
  {
    id: 'warranty-support',
    question: 'Chính sách bảo hành và hỗ trợ sau khi bàn giao thế nào?',
    answer:
      'Mọi sản phẩm đều đi kèm bảo hành sửa lỗi kỹ thuật miễn phí từ 30 đến 60 ngày tùy quy mô gói. Với các chiến dịch sự kiện ngắn ngày, mình có gói trực kỹ thuật theo ngày hoặc theo khung giờ cao điểm.',
  },
  {
    id: 'agency-nda',
    question: 'Bạn có nhận làm cùng Agency và ký thỏa thuận bảo mật (NDA) không?',
    answer:
      'Sẵn sàng. Phần lớn các chiến dịch thương hiệu lớn mình từng triển khai đều phối hợp chặt chẽ cùng đội PM/Account/Creative của Agency, tuân thủ nghiêm quy trình NDA và tiêu chuẩn bảo mật doanh nghiệp.',
  },
];
