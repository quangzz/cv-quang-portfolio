import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  MessageCircle,
  Mail,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../utils/portfolio-data';
import { FREELANCE_CONTACT } from '../../utils/freelance-data';

interface BriefStatusBannerProps {
  validationError: string;
  systemError: string;
  submitState: 'idle' | 'sent' | 'ready_to_send';
  preparedBrief: string;
  preparedMailto: string;
}

// Khối hiển thị trạng thái gửi form: lỗi nhập liệu, lỗi hệ thống, đã gửi thành công hoặc Brief sẵn sàng chuyển tiếp
export const BriefStatusBanner: React.FC<BriefStatusBannerProps> = ({
  validationError,
  systemError,
  submitState,
  preparedBrief,
  preparedMailto,
}) => {
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copyBriefError, setCopyBriefError] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyBrief = async () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(preparedBrief);
      setCopyBriefError(false);
      setCopiedBrief(true);
    } catch {
      setCopiedBrief(false);
      setCopyBriefError(true);
    }
    copyTimerRef.current = setTimeout(() => {
      setCopiedBrief(false);
      setCopyBriefError(false);
    }, 2500);
  };

  return (
    <>
      {validationError && (
        <div
          id="contact-form-error"
          role="alert"
          className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-xs sm:text-sm flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {systemError && (
        <div
          role="alert"
          className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs sm:text-sm flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{systemError}</span>
        </div>
      )}

      {submitState === 'sent' && (
        <div
          role="status"
          className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs sm:text-sm flex items-start gap-2.5"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
          <div>
            <p className="font-bold">Đã gửi yêu cầu thành công!</p>
            <p className="mt-0.5">
              Cảm ơn bạn đã liên hệ. Quang sẽ xem yêu cầu và phản hồi trong vòng 2 giờ làm việc. Nếu cần trao đổi gấp, bạn có thể nhắn thẳng Zalo{' '}
              <strong>{PERSONAL_INFO.phone}</strong>.
            </p>
          </div>
        </div>
      )}

      {submitState === 'ready_to_send' && preparedBrief && (
        <div
          role="status"
          className="p-4 rounded-2xl bg-sky-50/90 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 space-y-3"
        >
          <div className="flex items-start gap-2 text-xs sm:text-sm text-sky-900 dark:text-sky-100">
            <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
            <span>
              <strong>Đã tạo bản tóm tắt Brief!</strong> Chọn 1 trong 2 cách bên dưới để gửi ngay cho Quang (sao chép rồi dán vào Zalo hoặc mở ứng dụng Email):
            </span>
          </div>

          <pre className="p-3 rounded-xl bg-white/90 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 whitespace-pre-wrap font-sans leading-relaxed max-h-44 overflow-y-auto">
            {preparedBrief}
          </pre>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {copiedBrief ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Đã sao chép Brief
                </>
              ) : copyBriefError ? (
                <>
                  <AlertCircle className="w-3.5 h-3.5" /> Không sao chép được
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Sao chép Brief
                </>
              )}
            </button>

            <a
              href={FREELANCE_CONTACT.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Mở Zalo gửi ngay</span>
            </a>

            <a
              href={preparedMailto}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:border-indigo-400 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Mở ứng dụng Email</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
