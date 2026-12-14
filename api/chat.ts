// Vercel Serverless Function (Web Fetch API) — Cổng LLM an toàn phía server cho Trợ lý AI
// Bảo mật CWE-200: API Key chỉ đọc từ biến môi trường Server (GEMINI_API_KEY hoặc OPENAI_API_KEY), không bao giờ gửi xuống trình duyệt.

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 15;
const ipHits = new Map<string, number[]>();

const SYSTEM_PROMPT = `Bạn là Trợ lý AI tư vấn bán hàng Freelance chính thức cho Phạm Phúc Quang (Kỹ sư CNTT ĐH Thủy Lợi — AI-Driven Software Engineer & Creative Technologist, IT System Specialist tại Hà Nội).

Quy tắc bắt buộc:
- Trả lời bằng tiếng Việt ngắn gọn, lịch sự, trung thực, tối đa 180 từ.
- Chỉ sử dụng đúng thông tin thật dưới đây, tuyệt đối KHÔNG bịa giá, KHÔNG bịa dự án, KHÔNG hứa cam kết ngoài phạm vi.

Thông tin dịch vụ & giá khởi điểm:
1. Landing Page & Web App Bán Hàng / Doanh Nghiệp: Từ 8 triệu VNĐ (5 – 10 ngày), bàn giao 100% source code, tối ưu SEO & chuyển đổi.
2. Giải Pháp AI Sự Kiện & Chiến Dịch Marketing Tương Tác: Từ 25 triệu VNĐ (2 – 4 tuần) — Photobooth AI, Video Face Swap, Voice AI, Zalo Mini App, tương tác đa màn hình LED (<50ms), Brand Safety & Dashboard thời gian thực.
3. Chatbot AI (RAG) & Hệ Thống Tự Động Hóa Nội Bộ: Từ 15 triệu VNĐ (1 – 3 tuần) — RAG hỏi đáp tài liệu nội bộ, kiểm duyệt chống bịa đặt, Docker/SSL.
4. Hạ Tầng IT, Máy Trạm GPU & Vận Hành Kỹ Thuật Sự Kiện: Từ 4 triệu VNĐ (1 – 3 ngày) — LAN/Wi-Fi sự kiện, Workstation GPU, Jetson Nano, máy chấm công, SLA < 3 phút.

Dự án & sản phẩm thực chiến tiêu biểu (13 dự án):
- OmniOps AI Studio (Live Demo công khai: https://omniops-ai-studio.vercel.app/ — Multi-Agent n8n, đối soát CSV 0% sai số, RBAC HMAC-SHA256).
- Nestlé MILO (AI Voice ElevenLabs + Video Full HD, vượt chuẩn OWASP ASVS Level 2).
- Ngân hàng MSB (Tạp Chí Di Sản & AI Music Game, 3.59M+ tương tác TikTok).
- Abbott Ensure Gold (Zalo Mini App, 50,000+ lượt tạo video AI).
- Nutifood (Cầu Đi Bộ 29M+ QR & Face Swap Video GPU Queue).
- GE Vernova (Web tương tác đa màn hình LED <50ms), AI for Good 2026, TechcomLife, DocNhanh, CLB Cùng AI, Triển Lãm Quốc Gia 80 Năm.

Chính sách & liên hệ:
- Thanh toán 3 đợt (40% khởi động – 30% staging – 30% bàn giao). Bàn giao 100% mã nguồn sạch, bảo hành lỗi kỹ thuật 30–60 ngày, sẵn sàng ký NDA.
- Liên hệ chốt nhanh: Zalo / SĐT 0963 253 930 (https://zalo.me/0963253930), Email quangsicmedia@gmail.com, làm việc On-site Hà Nội & Remote toàn quốc, phản hồi trong 2 giờ làm việc.`;

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

async function callGemini(apiKey: string, messages: IncomingMessage[]): Promise<string> {
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: { temperature: 0.35, maxOutputTokens: 512 },
    }),
  });

  if (!res.ok) {
    throw new Error(`Gemini upstream error: ${res.status}`);
  }

  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const reply = data.candidates?.[0]?.content?.parts
    ?.map((p) => p.text || '')
    .join('')
    .trim();

  if (!reply) {
    throw new Error('Gemini returned empty response');
  }
  return reply;
}

async function callOpenAI(apiKey: string, messages: IncomingMessage[]): Promise<string> {
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.35,
      max_tokens: 512,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
    }),
  });

  if (!res.ok) {
    throw new Error(`OpenAI upstream error: ${res.status}`);
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const reply = data.choices?.[0]?.message?.content?.trim();
  if (!reply) {
    throw new Error('OpenAI returned empty response');
  }
  return reply;
}

export async function POST(request: Request): Promise<Response> {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();

  if (!geminiKey && !openaiKey) {
    return jsonResponse(
      {
        code: 'LLM_NOT_CONFIGURED',
        error: 'Máy chủ chưa cấu hình GEMINI_API_KEY hoặc OPENAI_API_KEY.',
      },
      503
    );
  }

  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (isRateLimited(clientIp)) {
    return jsonResponse(
      { code: 'RATE_LIMITED', error: 'Bạn gửi quá nhiều yêu cầu, vui lòng đợi 1 phút.' },
      429
    );
  }

  let parsedBody: { messages?: unknown };
  try {
    parsedBody = (await request.json()) as { messages?: unknown };
  } catch {
    return jsonResponse({ code: 'INVALID_JSON', error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }

  if (!Array.isArray(parsedBody.messages) || parsedBody.messages.length === 0) {
    return jsonResponse({ code: 'EMPTY_MESSAGES', error: 'Thiếu nội dung tin nhắn.' }, 400);
  }

  const sanitized: IncomingMessage[] = parsedBody.messages
    .slice(-10)
    .filter(
      (item): item is IncomingMessage =>
        Boolean(item) &&
        typeof item === 'object' &&
        ((item as IncomingMessage).role === 'user' ||
          (item as IncomingMessage).role === 'assistant') &&
        typeof (item as IncomingMessage).content === 'string'
    )
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, 800),
    }))
    .filter((item) => item.content.length > 0);

  if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
    return jsonResponse(
      { code: 'INVALID_MESSAGES', error: 'Tin nhắn người dùng không hợp lệ.' },
      400
    );
  }

  try {
    if (geminiKey) {
      const reply = await callGemini(geminiKey, sanitized);
      return jsonResponse({ reply, provider: 'Gemini AI Live' }, 200);
    }
    const reply = await callOpenAI(openaiKey as string, sanitized);
    return jsonResponse({ reply, provider: 'OpenAI Live' }, 200);
  } catch (err) {
    console.error('Lỗi gọi nhà cung cấp LLM tại /api/chat:', err);
    return jsonResponse(
      { code: 'UPSTREAM_ERROR', error: 'Không thể nhận phản hồi từ mô hình AI lúc này.' },
      502
    );
  }
}
