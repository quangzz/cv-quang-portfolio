import { PROJECTS_DATA } from './portfolio-data';
import { ProjectItem } from '../types/portfolio';

// Bảng từ khóa nhận diện chính xác từng dự án trong 13 dự án thực chiến (tiếng Việt không dấu)
const PROJECT_ALIASES: Record<string, string[]> = {
  'omniops-ai-studio': [
    'omniops',
    'omni',
    'multi-agent',
    'multi agent',
    'n8n',
    'doi soat',
    'rbac',
  ],
  'ge-vernova-multiscreen': [
    'ge vernova',
    'vernova',
    'da man hinh',
    'multi-screen',
    'multiscreen',
    'socket.io',
    'gsap',
  ],
  'ensure-gold-zalo-miniapp': [
    'ensure',
    'ensure gold',
    'abbott',
    'tracking sdk',
    'chuc mung',
    '50000',
    '50,000',
  ],
  'ai-for-good-2026': [
    'ai for good',
    'itu',
    'digital human',
    'nhan vat ao',
    'lip sync',
    'viseme',
    'controlnet',
    'insightface',
    'stable diffusion',
  ],
  'nutifood-faceswap-video': [
    'nutifood',
    'doi khuon mat',
    'face swap',
    'faceswap',
    'gpu queue',
    'task queue',
  ],
  'historical-ai-ambassador': [
    '80 nam',
    'trien lam',
    'dai su ao',
    'lich su',
    'kiosk',
  ],
  'enterprise-it-infrastructure': [
    'urah',
    'trian',
    'tri an',
    'may cham cong',
    'zkteco',
    'ronald jack',
    'wise eye',
    'jetson',
    'may in',
    'workstation gpu',
  ],
  'msb-heritage-music': [
    'msb',
    'maritime',
    'hang hai',
    'tap chi di san',
    'vuon tam tu di san',
    'music game',
    'quang hung',
    'masterd',
    'bia tap chi',
    '3.59m',
    '3,59',
  ],
  'nestle-milo-2026': [
    'milo',
    'nestle',
    'co vu toi cung',
    'elevenlabs',
    'owasp',
    'ffmpeg',
    'mediapipe',
    'opencv',
    'karaoke',
  ],
  'nutifood-bridge-2026': [
    'nutifood',
    'cau di bo',
    'nutifood bridge',
    '29 trieu',
    '29m',
    'ban do toa do',
    'sqlite',
    'totp',
    'argon2',
    'resume flow',
  ],
  'techcomlife-ai-campaign': [
    'techcomlife',
    'tclife',
    'tc life',
    'techcombank',
    'tet 2026',
    '8/3',
    'chatfuel',
    'trang phuc',
    'outfit',
  ],
  'docnhanh-ai-cms': [
    'docnhanh',
    'doc nhanh',
    'bao cong thuong',
    'fastapi',
    'celery',
    'traefik',
    'quet tin',
    'bao chi',
  ],
  'cung-ai-sme-ecosystem': [
    'cung ai',
    'unikon',
    'sme workshop',
    'ai mindset',
    'agentic',
    'next.js',
    'nextjs',
    'google sheets',
  ],
};

// Danh sách công nghệ để hỗ trợ câu hỏi kiểu "dự án nào dùng Python / Redis / Zalo / Docker / RAG..."
const TECH_KEYWORDS = [
  'python',
  'redis',
  'zalo',
  'docker',
  'rag',
  'react',
  'node.js',
  'nodejs',
  'postgresql',
  'sqlite',
  'websocket',
  'firebase',
  'gemini',
  'openai',
  'gpt-4',
  'elevenlabs',
  'fastapi',
  'celery',
  'traefik',
  'next.js',
  'nextjs',
  'ffmpeg',
  'n8n',
  '2fa',
];

export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ')
    .trim();
}

// Khớp an toàn từ khóa ngắn (<= 4 ký tự như msb, itu, rag, n8n, 2fa) theo ranh giới từ để tránh khớp nhầm
function matchesTerm(normalizedQuestion: string, term: string): boolean {
  if (term.length <= 4 && /^[a-z0-9]+$/i.test(term)) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i').test(normalizedQuestion);
  }
  return normalizedQuestion.includes(term);
}

// Ánh xạ dự án sang gói dịch vụ phù hợp nhất để hỗ trợ nút "Nhận báo giá ngay"
export function mapProjectToServiceId(project: ProjectItem): string {
  if (project.category === 'it-infrastructure') return 'it-gpu-event-infra';
  if (project.id === 'cung-ai-sme-ecosystem') return 'web-landing-app';
  if (
    project.id === 'omniops-ai-studio' ||
    project.id === 'docnhanh-ai-cms' ||
    project.id === 'historical-ai-ambassador'
  ) {
    return 'rag-chatbot-automation';
  }
  return 'ai-event-campaign';
}

// Tìm các dự án cụ thể khớp theo thương hiệu / tên dự án / đặc trưng riêng
export function findMatchingProjectsByAlias(normalizedQuestion: string): ProjectItem[] {
  const scored: { project: ProjectItem; score: number }[] = [];

  for (const project of PROJECTS_DATA) {
    const aliases = PROJECT_ALIASES[project.id] || [];
    let score = 0;

    for (const alias of aliases) {
      if (matchesTerm(normalizedQuestion, alias)) {
        // Ưu tiên cao hơn cho từ khóa dài và đặc thù
        score += alias.length >= 6 ? 3 : 2;
      }
    }

    if (score > 0) {
      scored.push({ project, score });
    }
  }

  if (scored.length === 0) return [];
  scored.sort((a, b) => b.score - a.score);
  const topScore = scored[0].score;
  // Giữ tất cả dự án cùng nhóm cao nhất (VD: hỏi "nutifood" sẽ trả về cả 2 dự án Nutifood)
  return scored.filter((item) => item.score >= Math.max(2, topScore - 1)).map((item) => item.project);
}

// Tìm các dự án có sử dụng một công nghệ cụ thể
export function findProjectsByTech(normalizedQuestion: string): { tech: string; projects: ProjectItem[] } | null {
  const matchedTech = TECH_KEYWORDS.find((tech) => matchesTerm(normalizedQuestion, tech));
  if (!matchedTech) return null;

  const projects = PROJECTS_DATA.filter((project) => {
    const corpus = normalizeVietnamese(
      [
        project.title,
        project.summary,
        ...project.architectureFlow,
        ...project.techStack,
        ...project.technicalContributions,
      ].join(' ')
    );
    return matchesTerm(corpus, matchedTech);
  });

  if (projects.length === 0) return null;
  return { tech: matchedTech.toUpperCase(), projects };
}

// Trình bày chi tiết đầy đủ cho 1 dự án cụ thể (kiến trúc, đóng góp kỹ thuật, thành tựu, tech stack)
export function formatSingleProjectDetail(project: ProjectItem): string {
  const lines: string[] = [
    `**${project.title}**`,
    `• **Khách hàng / Sự kiện**: ${project.clientOrEvent} (${project.period})`,
    `• **Điểm nhấn**: ${project.badgeText} — ${project.metrics.join(' · ')}`,
    '',
    project.summary,
    '',
    `**Luồng kiến trúc hệ thống**: \`${project.architectureFlow.join(' → ')}\``,
    '',
    '**Công việc & đóng góp kỹ thuật cụ thể:**',
    ...project.technicalContributions.map((item) => `• ${item}`),
    '',
    '**Kết quả & thành tựu thực tế:**',
    ...project.achievements.map((ach) => `• ${ach}`),
    '',
    `**Công nghệ sử dụng**: ${project.techStack.map((t) => `\`${t}\``).join(', ')}`,
  ];

  if (project.demoUrl) {
    lines.push('', `🔗 **Link dùng thử trực tiếp**: ${project.demoUrl}`);
  }

  lines.push(
    '',
    'Nếu bạn muốn triển khai giải pháp tương tự cho chiến dịch hoặc doanh nghiệp của mình, hãy bấm **"Nhận báo giá ngay"** bên dưới để tự điền sẵn tham chiếu dự án này nhé!'
  );

  return lines.join('\n');
}

// Trình bày khi 1 thương hiệu hoặc từ khóa khớp nhiều dự án (VD: Nutifood có 2 dự án)
export function formatMultipleProjectsDetail(projects: ProjectItem[], heading: string): string {
  const blocks = projects.map((project, idx) =>
    [
      `**${idx + 1}. ${project.title}** (${project.clientOrEvent} · ${project.period})`,
      `• Tóm tắt: ${project.summary}`,
      `• Kiến trúc: \`${project.architectureFlow.join(' → ')}\``,
      `• Thành tựu: ${project.achievements.join(' ')}`,
      `• Công nghệ: ${project.techStack.slice(0, 5).map((t) => `\`${t}\``).join(', ')}`,
      project.demoUrl ? `• Dùng thử: ${project.demoUrl}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  );

  return [
    heading,
    '',
    blocks.join('\n\n'),
    '',
    'Bạn muốn xem sâu toàn bộ đầu việc kỹ thuật của dự án nào? Hãy gõ tên dự án đó nhé!',
  ].join('\n');
}

// Liệt kê đầy đủ toàn bộ 13 dự án thực chiến
export function formatAllProjectsList(): string {
  const rows = PROJECTS_DATA.map(
    (p, idx) => `${idx + 1}. **${p.clientOrEvent}** — ${p.title} (*${p.badgeText}*)`
  );

  return [
    `Phạm Phúc Quang đã triển khai **${PROJECTS_DATA.length} dự án & sản phẩm thực chiến** tiêu biểu:`,
    '',
    ...rows,
    '',
    'Bạn muốn hỏi chi tiết dự án nào (VD: *"dự án MSB làm gì"*, *"chi tiết Nestlé MILO"*, *"Cầu Đi Bộ Nutifood"*, *"TechcomLife"*, *"DocNhanh"*)? Gõ tên dự án để mình giải thích rõ kiến trúc và công việc cụ thể nhé!',
  ].join('\n');
}
