import { PERSONAL_INFO, PROJECTS_DATA } from './portfolio-data';
import {
  FEATURED_DEMO_PRODUCT,
  FREELANCE_CONTACT,
  FREELANCE_FAQS,
  SERVICE_PACKAGES,
  WORKFLOW_STEPS,
} from './freelance-data';

export interface ChatbotSuggestion {
  label: string;
  prompt: string;
}

export interface LocalAnswerResult {
  text: string;
  matchedServiceId?: string;
}

// 4 câu hỏi gợi ý giúp khách bấm thử trợ lý AI ngay trong 1 chạm
export const CHATBOT_SUGGESTIONS: ChatbotSuggestion[] = [
  {
    label: 'Bảng giá dịch vụ Freelance',
    prompt: 'Cho tôi xem bảng giá và thời gian triển khai các gói dịch vụ Freelance của Quang?',
  },
  {
    label: 'Tư vấn AI Sự kiện / Photobooth',
    prompt: 'Tôi cần làm Photobooth AI hoặc Video Face Swap cho sự kiện doanh nghiệp, chi phí và hạng mục gồm gì?',
  },
  {
    label: 'Dùng thử OmniOps AI Studio',
    prompt: 'Giới thiệu sản phẩm OmniOps AI Studio và cách dùng thử trực tiếp?',
  },
  {
    label: 'Quy trình, thanh toán & source code',
    prompt: 'Quy trình làm việc, lịch thanh toán, bảo hành và bàn giao source code như thế nào?',
  },
];

// Chuẩn hóa tiếng Việt không dấu để tìm kiếm ý định ổn định kể cả khi khách gõ không dấu
function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ')
    .trim();
}

function includesAny(text: string, keywords: string[]): boolean {
  return keywords.some((kw) => text.includes(kw));
}

// Tạo câu trả lời tri thức nội bộ 0đ hoàn toàn bám sát dữ liệu thật của Phạm Phúc Quang
export function buildLocalKnowledgeAnswer(rawQuestion: string): LocalAnswerResult {
  const q = normalizeVietnamese(rawQuestion);

  // 1. Hỏi về sản phẩm Live Demo OmniOps AI Studio
  if (includesAny(q, ['omni', 'omniops', 'multi-agent', 'multi agent', 'n8n', 'dung thu', 'demo'])) {
    const highlights = FEATURED_DEMO_PRODUCT.highlights
      .map((item) => `• ${item.title}: ${item.detail}`)
      .join('\n');
    return {
      matchedServiceId: 'rag-chatbot-automation',
      text: [
        `**${FEATURED_DEMO_PRODUCT.name}** (${FEATURED_DEMO_PRODUCT.subtitle}) là sản phẩm Live Demo công khai do ${PERSONAL_INFO.fullName} tự thiết kế và xây dựng — bạn có thể bấm dùng thử ngay không cần đăng nhập:`,
        '',
        `🔗 Link dùng thử trực tiếp: ${FEATURED_DEMO_PRODUCT.demoUrl}`,
        '',
        '**Các tính năng thử ngay trên giao diện:**',
        highlights,
        '',
        'Nếu doanh nghiệp bạn muốn xây hệ thống Multi-Agent / tự động hóa vận hành tương tự, bạn có thể bấm nút **"Nhận báo giá ngay"** bên dưới hoặc nhắn Zalo để nhận tư vấn kiến trúc.',
      ].join('\n'),
    };
  }

  // 2. Hỏi chi tiết gói AI Sự kiện / Photobooth / Face Swap / Zalo Mini App
  if (
    includesAny(q, [
      'photobooth',
      'face swap',
      'faceswap',
      'su kien',
      'event',
      'zalo mini',
      'miniapp',
      'video ai',
      'digital human',
      'led',
      'milo',
      'msb',
      'ensure',
      'nutifood',
      'ge vernova',
    ])
  ) {
    const pkg = SERVICE_PACKAGES[1];
    const deliverables = pkg.deliverables.map((d) => `• ${d}`).join('\n');
    return {
      matchedServiceId: pkg.id,
      text: [
        `**${pkg.title}** là thế mạnh thực chiến nổi bật nhất của ${PERSONAL_INFO.fullName}:`,
        `• Giá khởi điểm: **${pkg.startingPrice}** (${pkg.priceNote})`,
        `• Thời gian triển khai: **${pkg.timeline}**`,
        `• Kinh nghiệm thực chiến: ${pkg.referenceClients.join(', ')} (đã xử lý 50,000+ video AI, 3.59M+ tương tác TikTok, vượt chuẩn bảo mật OWASP ASVS Level 2).`,
        '',
        '**Hạng mục bàn giao bao gồm:**',
        deliverables,
        '',
        `Bạn cần chạy chiến dịch cho khoảng bao nhiêu khách và vào ngày nào? Nhắn nhanh Zalo **${PERSONAL_INFO.phone}** hoặc bấm **"Nhận báo giá ngay"** để mình lên đề xuất chi tiết trong 24h.`,
      ].join('\n'),
    };
  }

  // 3. Hỏi gói Landing Page / Website bán hàng
  if (includesAny(q, ['landing', 'website', 'web app', 'ban hang', 'lam web', 'web doanh nghiep'])) {
    const pkg = SERVICE_PACKAGES[0];
    const deliverables = pkg.deliverables.map((d) => `• ${d}`).join('\n');
    return {
      matchedServiceId: pkg.id,
      text: [
        `**${pkg.title}** phù hợp cho ${pkg.targetAudience}:`,
        `• Giá khởi điểm: **${pkg.startingPrice}** (${pkg.priceNote})`,
        `• Thời gian hoàn thiện: **${pkg.timeline}**`,
        '',
        '**Hạng mục bàn giao chuẩn:**',
        deliverables,
        '',
        'Nhờ quy trình AI-Driven Engineering, bạn sẽ xem được bản giao diện chạy thử ngay từ ngày 2–4. Bấm **"Nhận báo giá ngay"** để gửi yêu cầu cụ thể nhé!',
      ].join('\n'),
    };
  }

  // 4. Hỏi gói Chatbot RAG / Tự động hóa nội bộ
  if (includesAny(q, ['rag', 'chatbot', 'tu dong hoa', 'automation', 'tai lieu', 'docnhanh', 'trien lam'])) {
    const pkg = SERVICE_PACKAGES[2];
    const deliverables = pkg.deliverables.map((d) => `• ${d}`).join('\n');
    return {
      matchedServiceId: pkg.id,
      text: [
        `**${pkg.title}** giúp doanh nghiệp tra cứu đúng tài liệu nội bộ và tự động hóa quy trình:`,
        `• Giá khởi điểm: **${pkg.startingPrice}** (${pkg.priceNote})`,
        `• Thời gian triển khai: **${pkg.timeline}**`,
        `• Dự án tham chiếu: ${pkg.referenceClients.join(', ')}.`,
        '',
        '**Hạng mục bàn giao:**',
        deliverables,
        '',
        'Bạn có thể bấm **"Nhận báo giá ngay"** hoặc dùng thử trước hệ thống Multi-Agent thực tế tại `https://omniops-ai-studio.vercel.app/`.',
      ].join('\n'),
    };
  }

  // 5. Hỏi gói Hạ tầng IT / GPU / Jetson / Máy chấm công / Helpdesk
  if (includesAny(q, ['it support', 'helpdesk', 'ha tang', 'mang lan', 'gpu', 'jetson', 'cham cong', 'may in', 'phan cung'])) {
    const pkg = SERVICE_PACKAGES[3];
    const deliverables = pkg.deliverables.map((d) => `• ${d}`).join('\n');
    return {
      matchedServiceId: pkg.id,
      text: [
        `**${pkg.title}** (triển khai trực tiếp tại Hà Nội & hỗ trợ từ xa SLA dưới 3 phút):`,
        `• Giá khởi điểm: **${pkg.startingPrice}** (${pkg.priceNote})`,
        `• Thời gian triển khai: **${pkg.timeline}**`,
        '',
        '**Hạng mục hỗ trợ:**',
        deliverables,
        '',
        `Liên hệ nhanh qua SĐT/Zalo **${PERSONAL_INFO.phone}** để trao đổi lịch khảo sát hoặc hỗ trợ sự kiện.`,
      ].join('\n'),
    };
  }

  // 6. Hỏi tổng quan bảng giá / chi phí / dịch vụ
  if (includesAny(q, ['gia', 'bao gia', 'chi phi', 'dich vu', 'goi', 'bao nhieu', 'cost', 'price'])) {
    const list = SERVICE_PACKAGES.map(
      (pkg, idx) =>
        `${idx + 1}. **${pkg.title}** — **${pkg.startingPrice}** (${pkg.timeline})`
    ).join('\n');
    return {
      text: [
        `Dưới đây là **4 gói dịch vụ Freelance trọn gói** của ${PERSONAL_INFO.fullName}:`,
        '',
        list,
        '',
        '• Chi phí API AI / server / tên miền hoàn toàn minh bạch trên tài khoản chính chủ của bạn.',
        '• Có nhận thiết kế theo yêu cầu riêng hoặc hợp tác Retainer theo tháng.',
        '',
        'Bạn đang quan tâm gói số mấy? Hãy gõ tên nhu cầu (VD: *"Landing Page"*, *"AI Sự kiện"*, *"Chatbot RAG"*) để mình báo chi tiết hạng mục bàn giao!',
      ].join('\n'),
    };
  }

  // 7. Hỏi quy trình, thanh toán, source code, bảo hành, NDA
  if (includesAny(q, ['quy trinh', 'thanh toan', 'coc', 'source', 'ma nguon', 'bao hanh', 'nda', 'bao mat', 'agency', 'hop dong'])) {
    const steps = WORKFLOW_STEPS.map(
      (s) => `• **Bước ${s.stepNumber} (${s.duration}) — ${s.title}**: ${s.description}`
    ).join('\n');
    const faqHighlights = FREELANCE_FAQS.slice(0, 4)
      .map((f) => `• **${f.question}** ${f.answer}`)
      .join('\n');
    return {
      text: [
        '**Quy trình hợp tác 4 bước minh bạch:**',
        steps,
        '',
        '**Cam kết chính sách quan trọng:**',
        faqHighlights,
        '',
        'Sẵn sàng ký NDA và làm việc trực tiếp cùng đội PM/Account của Agency hoặc doanh nghiệp.',
      ].join('\n'),
    };
  }

  // 8. Hỏi về hồ sơ, kinh nghiệm, dự án, tuyển dụng CV
  if (includesAny(q, ['du an', 'kinh nghiem', 'cv', 'tuyen dung', 'ho so', 'hoc van', 'thuy loi', 'cong nghe', 'tech stack'])) {
    const topProjects = PROJECTS_DATA.filter((p) => p.isFeatured)
      .map((p) => `• **${p.title}** (${p.clientOrEvent}) — *${p.badgeText}*`)
      .join('\n');
    return {
      text: [
        `**${PERSONAL_INFO.fullName}** — Kỹ sư CNTT (ĐH Thủy Lợi), chuyên sâu **${PERSONAL_INFO.primaryTitle}** & **${PERSONAL_INFO.secondaryTitle}**.`,
        '',
        `**6 dự án nổi bật (trong tổng ${PROJECTS_DATA.length} dự án thực chiến):**`,
        topProjects,
        '',
        'Bạn có thể chuyển sang tab **"Hồ sơ CV"** ngay trên thanh menu để xem toàn bộ kỹ năng, timeline kinh nghiệm và lưu file CV PDF chuẩn.',
      ].join('\n'),
    };
  }

  // 9. Hỏi thông tin liên hệ / Zalo / email / địa chỉ
  if (includesAny(q, ['lien he', 'zalo', 'sdt', 'dien thoai', 'email', 'mail', 'dia chi', 'ha noi', 'goi', 'contact'])) {
    return {
      text: [
        `Bạn có thể kết nối trực tiếp với **${PERSONAL_INFO.fullName}** (${FREELANCE_CONTACT.responseSla}):`,
        `• **Zalo / Điện thoại**: ${PERSONAL_INFO.phone} (${FREELANCE_CONTACT.zaloUrl})`,
        `• **Email**: ${PERSONAL_INFO.email}`,
        `• **Khu vực làm việc**: ${FREELANCE_CONTACT.workingArea}`,
        '',
        'Hỗ trợ tư vấn miễn phí 15–30 phút qua Zalo, Google Meet hoặc gặp trực tiếp tại Hà Nội.',
      ].join('\n'),
    };
  }

  // 10. Lời chào hoặc câu hỏi chung -> hướng dẫn ngắn gọn đúng trọng tâm
  return {
    text: [
      `Xin chào! Mình là **Trợ lý AI của ${PERSONAL_INFO.fullName}** (chạy trên nền tảng mã nguồn mở \`assistant-ui\`). Mình có thể hỗ trợ bạn tra cứu nhanh:`,
      '',
      '• **Bảng giá & 4 gói dịch vụ Freelance** (Landing Page từ 8tr, Chatbot RAG từ 15tr, AI Sự kiện từ 25tr, Hạ tầng IT từ 4tr).',
      '• **13 dự án thực chiến** (Nestlé MILO, MSB, Abbott Ensure Gold, Nutifood, GE Vernova, OmniOps AI Studio...).',
      '• **Quy trình 4 bước, lịch thanh toán, bàn giao 100% source code & bảo hành**.',
      `• **Chốt trao đổi trực tiếp**: Zalo **${PERSONAL_INFO.phone}** hoặc bấm nút **"Nhận báo giá ngay"** bên dưới.`,
      '',
      'Bạn đang cần xây dựng website, tính năng AI hay giải pháp sự kiện nào?',
    ].join('\n'),
  };
}
