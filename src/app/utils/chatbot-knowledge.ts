import {
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PERSONAL_INFO,
  PROJECTS_DATA,
  SKILL_GROUPS,
} from './portfolio-data';
import {
  FREELANCE_CONTACT,
  FREELANCE_FAQS,
  SERVICE_PACKAGES,
  WORKFLOW_STEPS,
} from './freelance-data';
import {
  findMatchingProjectsByAlias,
  findProjectsByTech,
  formatAllProjectsList,
  formatMultipleProjectsDetail,
  formatSingleProjectDetail,
  mapProjectToServiceId,
  normalizeVietnamese,
} from './chatbot-project-matcher';

export interface ChatbotSuggestion {
  label: string;
  prompt: string;
}

export interface LocalAnswerResult {
  text: string;
  matchedServiceId?: string;
  referenceProject?: string;
}

// 4 câu hỏi gợi ý bao quát bán hàng Freelance & tra cứu chi tiết dự án thực chiến
export const CHATBOT_SUGGESTIONS: ChatbotSuggestion[] = [
  {
    label: 'Bảng giá 4 gói dịch vụ Freelance',
    prompt: 'Cho tôi xem bảng giá và thời gian triển khai các gói dịch vụ Freelance của Quang?',
  },
  {
    label: 'Chi tiết dự án MSB & Nestlé MILO',
    prompt: 'Cho tôi hỏi cụ thể về sự kiện MSB của Quang đã làm những gì?',
  },
  {
    label: 'Dùng thử OmniOps AI Studio',
    prompt: 'Giới thiệu chi tiết sản phẩm OmniOps AI Studio và cách dùng thử trực tiếp?',
  },
  {
    label: 'Quy trình, thanh toán & source code',
    prompt: 'Quy trình làm việc, lịch thanh toán, bảo hành và bàn giao source code như thế nào?',
  },
];

function includesAny(text: string, keywords: string[]): boolean {
  return keywords.some((kw) => text.includes(kw));
}

// Bộ truy xuất tri thức cục bộ 0đ hiểu sâu toàn bộ 13 dự án, kỹ năng, kinh nghiệm, học vấn, bảng giá & FAQ
export function buildLocalKnowledgeAnswer(rawQuestion: string): LocalAnswerResult {
  const q = normalizeVietnamese(rawQuestion);
  const asksAboutPricing = includesAny(q, ['gia', 'bao gia', 'chi phi', 'bao nhieu', 'cost', 'price']);
  const asksAllProjects = includesAny(q, [
    'tat ca du an',
    'tat ca cac du an',
    'danh sach du an',
    'ke het',
    'lam nhung du an nao',
    'cac du an nao',
    '13 du an',
    '12 du an',
    'co bao nhieu du an',
  ]);

  // 1. Ưu tiên cao nhất: Khách hỏi cụ thể về 1 hoặc vài dự án trong 13 dự án (MSB, MILO, Nutifood, TechcomLife, DocNhanh, GE Vernova, Ensure, OmniOps...)
  const aliasProjects = findMatchingProjectsByAlias(q);
  if (aliasProjects.length === 1) {
    const project = aliasProjects[0];
    return {
      matchedServiceId: mapProjectToServiceId(project),
      referenceProject: `${project.title} (${project.clientOrEvent})`,
      text: formatSingleProjectDetail(project),
    };
  }
  if (aliasProjects.length > 1) {
    const first = aliasProjects[0];
    return {
      matchedServiceId: mapProjectToServiceId(first),
      referenceProject: `${first.title} (${first.clientOrEvent})`,
      text: formatMultipleProjectsDetail(
        aliasProjects.slice(0, 3),
        `Phạm Phúc Quang đã triển khai **${aliasProjects.length} dự án** liên quan tới nội dung bạn hỏi:`
      ),
    };
  }

  // 2. Khách hỏi danh sách toàn bộ 13 dự án
  if (asksAllProjects) {
    return {
      text: formatAllProjectsList(),
    };
  }

  // 3. Khách hỏi dự án theo công nghệ cụ thể (VD: "dự án nào dùng Python / Redis / Docker / Zalo / ElevenLabs...")
  if (includesAny(q, ['du an', 'lam gi', 'tung lam', 'case study', 'su dung', 'dung'])) {
    const techMatch = findProjectsByTech(q);
    if (techMatch) {
      const first = techMatch.projects[0];
      return {
        matchedServiceId: mapProjectToServiceId(first),
        referenceProject: `${first.title} (${first.clientOrEvent})`,
        text:
          techMatch.projects.length === 1
            ? formatSingleProjectDetail(first)
            : formatMultipleProjectsDetail(
                techMatch.projects.slice(0, 4),
                `Các dự án thực tế của Quang có ứng dụng **${techMatch.tech}** (${techMatch.projects.length} dự án):`
              ),
      };
    }
  }

  // 4. Hỏi chi tiết 4 gói dịch vụ Freelance
  if (includesAny(q, ['photobooth', 'su kien', 'event', 'zalo mini', 'miniapp', 'video ai'])) {
    const pkg = SERVICE_PACKAGES[1];
    return {
      matchedServiceId: pkg.id,
      text: [
        `**${pkg.title}** là thế mạnh thực chiến nổi bật nhất của ${PERSONAL_INFO.fullName}:`,
        `• Giá khởi điểm: **${pkg.startingPrice}** (${pkg.priceNote})`,
        `• Thời gian triển khai: **${pkg.timeline}**`,
        `• Đã triển khai cho: ${pkg.referenceClients.join(', ')}.`,
        '',
        '**Hạng mục bàn giao bao gồm:**',
        ...pkg.deliverables.map((d) => `• ${d}`),
        '',
        'Bạn có thể hỏi sâu từng chiến dịch (VD: *"chi tiết dự án MSB"*, *"dự án Nestlé MILO"*) hoặc bấm **"Nhận báo giá ngay"** để gửi yêu cầu!',
      ].join('\n'),
    };
  }

  if (includesAny(q, ['landing', 'website', 'web app', 'ban hang', 'lam web', 'web doanh nghiep'])) {
    const pkg = SERVICE_PACKAGES[0];
    return {
      matchedServiceId: pkg.id,
      text: [
        `**${pkg.title}** phù hợp cho ${pkg.targetAudience}:`,
        `• Giá khởi điểm: **${pkg.startingPrice}** (${pkg.priceNote})`,
        `• Thời gian hoàn thiện: **${pkg.timeline}**`,
        '',
        '**Hạng mục bàn giao chuẩn:**',
        ...pkg.deliverables.map((d) => `• ${d}`),
        '',
        'Nhờ quy trình AI-Driven Engineering, bạn sẽ xem được bản prototype chạy thử ngay từ ngày 2–4. Bấm **"Nhận báo giá ngay"** để gửi yêu cầu cụ thể nhé!',
      ].join('\n'),
    };
  }

  if (includesAny(q, ['rag', 'chatbot', 'tu dong hoa', 'automation', 'tai lieu'])) {
    const pkg = SERVICE_PACKAGES[2];
    return {
      matchedServiceId: pkg.id,
      text: [
        `**${pkg.title}** giúp doanh nghiệp tra cứu đúng tài liệu nội bộ và tự động hóa quy trình:`,
        `• Giá khởi điểm: **${pkg.startingPrice}** (${pkg.priceNote})`,
        `• Thời gian triển khai: **${pkg.timeline}**`,
        `• Dự án tham chiếu: ${pkg.referenceClients.join(', ')}.`,
        '',
        '**Hạng mục bàn giao:**',
        ...pkg.deliverables.map((d) => `• ${d}`),
      ].join('\n'),
    };
  }

  if (includesAny(q, ['it support', 'helpdesk', 'ha tang', 'mang lan', 'phan cung'])) {
    const pkg = SERVICE_PACKAGES[3];
    return {
      matchedServiceId: pkg.id,
      text: [
        `**${pkg.title}** (triển khai trực tiếp tại Hà Nội & hỗ trợ từ xa SLA dưới 3 phút):`,
        `• Giá khởi điểm: **${pkg.startingPrice}** (${pkg.priceNote})`,
        `• Thời gian triển khai: **${pkg.timeline}**`,
        '',
        '**Hạng mục hỗ trợ:**',
        ...pkg.deliverables.map((d) => `• ${d}`),
      ].join('\n'),
    };
  }

  // 5. Hỏi tổng quan bảng giá / dịch vụ
  if (asksAboutPricing || includesAny(q, ['dich vu', 'goi'])) {
    const list = SERVICE_PACKAGES.map(
      (pkg, idx) => `${idx + 1}. **${pkg.title}** — **${pkg.startingPrice}** (${pkg.timeline})`
    );
    return {
      text: [
        `Dưới đây là **4 gói dịch vụ Freelance trọn gói** của ${PERSONAL_INFO.fullName}:`,
        '',
        ...list,
        '',
        '• Chi phí API AI / server / tên miền minh bạch trên tài khoản chính chủ của bạn.',
        '• Bạn có thể hỏi cụ thể từng gói hoặc hỏi chi tiết bất kỳ dự án nào trong 13 dự án đã làm!',
      ].join('\n'),
    };
  }

  // 6. Quy trình, thanh toán, source code, bảo hành, NDA
  if (includesAny(q, ['quy trinh', 'thanh toan', 'coc', 'source', 'ma nguon', 'bao hanh', 'nda', 'bao mat', 'agency', 'hop dong'])) {
    return {
      text: [
        '**Quy trình hợp tác 4 bước minh bạch:**',
        ...WORKFLOW_STEPS.map((s) => `• **Bước ${s.stepNumber} (${s.duration}) — ${s.title}**: ${s.description}`),
        '',
        '**Cam kết chính sách quan trọng:**',
        ...FREELANCE_FAQS.slice(0, 4).map((f) => `• **${f.question}** ${f.answer}`),
      ].join('\n'),
    };
  }

  // 7. Học vấn & kinh nghiệm công tác / kỹ năng
  if (includesAny(q, ['hoc van', 'thuy loi', 'dai hoc', 'do an tot nghiep', 'bang cap'])) {
    return {
      text: [
        `**Học vấn của ${PERSONAL_INFO.fullName}:**`,
        `• Trường: **${EDUCATION_DATA.university}** (${EDUCATION_DATA.period})`,
        `• Chuyên ngành: ${EDUCATION_DATA.degree} — ${EDUCATION_DATA.major}`,
        `• ${EDUCATION_DATA.thesisTitle}`,
        ...EDUCATION_DATA.certifications.map((c) => `• ${c}`),
      ].join('\n'),
    };
  }

  if (includesAny(q, ['kinh nghiem', 'cong ty', 'lam viec o dau', 'cv', 'tuyen dung'])) {
    return {
      text: [
        `**Lịch sử công tác của ${PERSONAL_INFO.fullName}:**`,
        ...EXPERIENCE_DATA.map(
          (exp) => `• **${exp.company}** (${exp.period}): ${exp.aiRoleTitle} & ${exp.itRoleTitle}`
        ),
        '',
        `Đã hoàn thành **${PROJECTS_DATA.length} dự án thực chiến**. Bạn có thể chuyển tab **"Hồ sơ CV"** trên Navbar để xem đầy đủ hoặc in PDF.`,
      ].join('\n'),
    };
  }

  if (includesAny(q, ['ky nang', 'skill', 'cong nghe', 'tech stack'])) {
    return {
      text: [
        `**6 nhóm kỹ năng cốt lõi của ${PERSONAL_INFO.fullName}:**`,
        ...SKILL_GROUPS.map((g) => `• **${g.title}**: ${g.items.map((i) => i.name).join(', ')}.`),
      ].join('\n'),
    };
  }

  // 8. Hỏi chung về dự án -> liệt kê đủ 13 dự án
  if (includesAny(q, ['du an', 'case study', 'san pham'])) {
    return {
      text: formatAllProjectsList(),
    };
  }

  // 9. Liên hệ trực tiếp
  if (includesAny(q, ['lien he', 'zalo', 'sdt', 'dien thoai', 'email', 'mail', 'dia chi', 'ha noi', 'goi', 'contact'])) {
    return {
      text: [
        `Kết nối trực tiếp với **${PERSONAL_INFO.fullName}** (${FREELANCE_CONTACT.responseSla}):`,
        `• **Zalo / Điện thoại**: ${PERSONAL_INFO.phone} (${FREELANCE_CONTACT.zaloUrl})`,
        `• **Email**: ${PERSONAL_INFO.email}`,
        `• **Khu vực làm việc**: ${FREELANCE_CONTACT.workingArea}`,
      ].join('\n'),
    };
  }

  // 10. Lời chào hoặc câu hỏi mở
  return {
    text: [
      `Xin chào! Mình là **Trợ lý AI của ${PERSONAL_INFO.fullName}** (\`assistant-ui\`). Mình nắm rõ toàn bộ **13 dự án thực chiến** và **4 gói dịch vụ Freelance**:`,
      '',
      '• Hỏi chi tiết từng dự án: **MSB**, **Nestlé MILO**, **Abbott Ensure Gold**, **Cầu Đi Bộ Nutifood**, **TechcomLife**, **GE Vernova**, **AI for Good 2026**, **DocNhanh**, **CLB Cùng AI**, **OmniOps AI Studio**...',
      '• Hỏi **bảng giá dịch vụ**, **quy trình 4 bước**, **thanh toán & source code**, hoặc **học vấn/kinh nghiệm CV**.',
      `• Kết nối nhanh: Zalo **${PERSONAL_INFO.phone}** hoặc bấm **"Nhận báo giá ngay"** bên dưới.`,
    ].join('\n'),
  };
}
