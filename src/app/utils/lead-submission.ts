import { PERSONAL_INFO } from './portfolio-data';
import { ViewMode } from '../types/portfolio';

export interface LeadFormPayload {
  mode: ViewMode;
  senderName: string;
  senderPhone: string;
  senderEmail: string;
  topic: string;
  budgetRange?: string;
  timeline?: string;
  referenceProject?: string;
  message: string;
}

export type LeadSubmitResult =
  | { status: 'sent' }
  | { status: 'not_configured' }
  | { status: 'client_error'; errorMessage: string }
  | { status: 'system_error'; errorMessage: string };

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGIT_REGEX = /\d/g;

// Kiểm tra số điện thoại / Zalo tối thiểu 8 chữ số hợp lệ
export function isValidPhone(phone: string): boolean {
  const digits = phone.match(PHONE_DIGIT_REGEX);
  return Boolean(digits && digits.length >= 8 && digits.length <= 15);
}

// Xác thực dữ liệu nhập liệu trước khi tạo Brief hoặc gửi Webhook
export function validateLeadPayload(payload: Pick<LeadFormPayload, 'mode' | 'senderName' | 'senderPhone' | 'senderEmail' | 'message'>): string {
  if (!payload.senderName.trim() || !payload.message.trim()) {
    return 'Vui lòng điền đầy đủ Họ tên và Nội dung yêu cầu.';
  }

  if (payload.mode === 'freelance') {
    if (!payload.senderPhone.trim()) {
      return 'Vui lòng nhập Số điện thoại / Zalo để Quang phản hồi nhanh nhất.';
    }
    if (!isValidPhone(payload.senderPhone.trim())) {
      return 'Số điện thoại / Zalo chưa hợp lệ (cần 8–15 chữ số).';
    }
    if (payload.senderEmail.trim() && !EMAIL_REGEX.test(payload.senderEmail.trim())) {
      return 'Địa chỉ Email chưa đúng định dạng. Vui lòng kiểm tra lại.';
    }
    return '';
  }

  if (!payload.senderEmail.trim() || !EMAIL_REGEX.test(payload.senderEmail.trim())) {
    return 'Vui lòng nhập địa chỉ Email liên hệ hợp lệ.';
  }
  return '';
}

// Kiểm tra URL endpoint hợp lệ (chỉ chấp nhận HTTPS hoặc localhost khi test cục bộ)
export function getConfiguredLeadEndpoint(): string | null {
  const raw = (import.meta.env.VITE_LEAD_FORM_ENDPOINT as string | undefined)?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    const isLocal =
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1');
    if (parsed.protocol === 'https:' || isLocal) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

// Định dạng nội dung Brief sạch sẽ để gửi qua Zalo hoặc Email
export function buildBriefText(payload: LeadFormPayload): string {
  const lines: string[] = [
    payload.mode === 'freelance'
      ? `Xin chào ${PERSONAL_INFO.fullName}, tôi muốn nhận báo giá dự án:`
      : `Xin chào ${PERSONAL_INFO.fullName}, tôi muốn trao đổi cơ hội tuyển dụng:`,
    `- Họ tên / Công ty: ${payload.senderName.trim()}`,
  ];

  if (payload.senderPhone.trim()) {
    lines.push(`- SĐT / Zalo: ${payload.senderPhone.trim()}`);
  }
  if (payload.senderEmail.trim()) {
    lines.push(`- Email: ${payload.senderEmail.trim()}`);
  }

  lines.push(
    payload.mode === 'freelance'
      ? `- Gói dịch vụ quan tâm: ${payload.topic}`
      : `- Vị trí quan tâm: ${payload.topic}`
  );

  if (payload.mode === 'freelance' && payload.budgetRange) {
    lines.push(`- Ngân sách dự kiến: ${payload.budgetRange}`);
  }
  if (payload.mode === 'freelance' && payload.timeline) {
    lines.push(`- Thời gian mong muốn: ${payload.timeline}`);
  }
  if (payload.referenceProject) {
    lines.push(`- Dự án tham chiếu: ${payload.referenceProject}`);
  }

  lines.push('', 'Mô tả chi tiết:', payload.message.trim());
  return lines.join('\n');
}

// Tạo đường dẫn mailto có tiêu đề và nội dung định dạng sẵn
export function buildMailtoHref(payload: LeadFormPayload): string {
  const prefix =
    payload.mode === 'freelance' ? 'Yêu cầu Báo giá' : 'Liên hệ Tuyển dụng';
  const subject = encodeURIComponent(
    `[${prefix} - ${payload.topic}] từ ${payload.senderName.trim()}`
  );
  const body = encodeURIComponent(buildBriefText(payload));
  return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
}

// Gửi yêu cầu báo giá trực tiếp tới Webhook / Formspree / Web3Forms đã cấu hình
export async function submitLeadToEndpoint(
  payload: LeadFormPayload
): Promise<LeadSubmitResult> {
  const endpoint = getConfiguredLeadEndpoint();
  if (!endpoint) {
    return { status: 'not_configured' };
  }

  const accessKey = (
    import.meta.env.VITE_LEAD_FORM_ACCESS_KEY as string | undefined
  )?.trim();

  const requestBody: Record<string, string> = {
    source: 'cv_quang_portfolio',
    mode: payload.mode,
    name: payload.senderName.trim(),
    phone: payload.senderPhone.trim(),
    email: payload.senderEmail.trim(),
    topic: payload.topic,
    budgetRange: payload.budgetRange || '',
    timeline: payload.timeline || '',
    referenceProject: payload.referenceProject || '',
    message: payload.message.trim(),
    formattedBrief: buildBriefText(payload),
    submittedAt: new Date().toISOString(),
  };

  if (accessKey) {
    requestBody.access_key = accessKey;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal,
    });

    if (response.ok) {
      return { status: 'sent' };
    }

    if (response.status >= 400 && response.status < 500) {
      return {
        status: 'client_error',
        errorMessage: `Máy chủ từ chối yêu cầu (mã ${response.status}). Bạn hãy kiểm tra lại thông tin hoặc gửi nhanh qua Zalo bên dưới.`,
      };
    }

    return {
      status: 'system_error',
      errorMessage: `Hệ thống tiếp nhận tự động đang gặp lỗi (mã ${response.status}). Bạn có thể sao chép nội dung bên dưới và gửi thẳng qua Zalo hoặc Email.`,
    };
  } catch (err) {
    console.error('Lỗi gửi biểu mẫu báo giá tới webhook:', err);
    return {
      status: 'system_error',
      errorMessage:
        'Không thể kết nối tới cổng gửi tự động (mất mạng hoặc quá thời gian chờ). Bạn hãy sao chép nội dung bên dưới để gửi ngay qua Zalo hoặc Email.',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
