import React, { useEffect, useRef, useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  MessageCircle,
  ExternalLink,
  Clock,
} from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { PERSONAL_INFO } from '../../utils/portfolio-data';
import { FREELANCE_CONTACT } from '../../utils/freelance-data';
import { usePortfolio } from '../../context/PortfolioContext';

// Cột thẻ liên hệ trực tiếp (Zalo, Gọi ngay, Email) trong khu vực Liên hệ / Báo giá
export const DirectContactCard: React.FC = () => {
  const { viewMode } = usePortfolio();
  const [copiedType, setCopiedType] = useState<'phone' | 'email' | null>(null);
  const [copyError, setCopyError] = useState<'phone' | 'email' | null>(null);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyText = async (text: string, type: 'phone' | 'email') => {
    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(text);
      setCopyError(null);
      setCopiedType(type);
    } catch {
      setCopiedType(null);
      setCopyError(type);
    }
    copyTimeoutRef.current = setTimeout(() => {
      setCopiedType(null);
      setCopyError(null);
    }, 2000);
  };

  return (
    <BentoCard className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-indigo-600 via-indigo-700 to-cyan-700 text-white border-none">
      <div>
        <div className="flex items-center gap-3 mb-4">
          <img
            src={PERSONAL_INFO.avatarUrl}
            alt={`Ảnh đại diện ${PERSONAL_INFO.fullName}`}
            loading="lazy"
            className="w-12 h-12 rounded-2xl object-cover object-[50%_20%] ring-2 ring-white/40 shadow-md shrink-0"
          />
          <div>
            <div className="text-sm font-extrabold text-white leading-tight">
              {PERSONAL_INFO.fullName}
            </div>
            <span className="inline-flex items-center gap-1 mt-0.5 text-xs font-semibold text-indigo-100">
              <Clock className="w-3.5 h-3.5" />
              {FREELANCE_CONTACT.responseSla}
            </span>
          </div>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
          {viewMode === 'freelance'
            ? 'Nhắn Zalo hoặc gửi Brief để nhận báo giá ngay!'
            : 'Hãy cùng tạo nên những sản phẩm đột phá!'}
        </h3>
        <p className="mt-3 text-sm text-indigo-100 leading-relaxed">
          {viewMode === 'freelance'
            ? 'Trao đổi trực tiếp với kỹ sư thực hiện để chốt phương án công nghệ, tiến độ và chi phí tối ưu cho dự án của bạn.'
            : 'Bạn có thể gọi trực tiếp, nhắn Zalo, sao chép email hoặc gửi lời nhắn phỏng vấn ở biểu mẫu bên cạnh.'}
        </p>

        {/* Nút Zalo nổi bật nhất để khách Việt Nam chốt trao đổi nhanh */}
        <a
          href={FREELANCE_CONTACT.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl bg-white text-indigo-700 hover:bg-indigo-50 font-extrabold text-sm shadow-lg shadow-black/15 transition-colors"
        >
          <MessageCircle className="w-5 h-5 text-sky-600 shrink-0" />
          <span>Mở Zalo Nhắn Trực Tiếp</span>
          <ExternalLink className="w-4 h-4 opacity-70 shrink-0" />
        </a>

        <div className="mt-4 space-y-3">
          {/* Thẻ Điện thoại */}
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-indigo-200">Gọi trực tiếp / Zalo</div>
                <a
                  href={FREELANCE_CONTACT.phoneHref}
                  className="text-base font-extrabold hover:underline"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopyText(PERSONAL_INFO.phone, 'phone')}
              className="px-3 py-1.5 rounded-xl bg-white text-indigo-700 text-xs font-bold hover:bg-indigo-50 transition-colors shrink-0 cursor-pointer"
            >
              <span aria-live="polite" className="inline-flex items-center gap-1">
                {copiedType === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> Đã chép
                  </>
                ) : copyError === 'phone' ? (
                  <span className="text-red-600">Không sao chép được</span>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Sao chép
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Thẻ Email */}
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-indigo-200">Email nhận Brief / CV</div>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-sm sm:text-base font-extrabold hover:underline break-all"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopyText(PERSONAL_INFO.email, 'email')}
              className="px-3 py-1.5 rounded-xl bg-white text-indigo-700 text-xs font-bold hover:bg-indigo-50 transition-colors shrink-0 cursor-pointer"
            >
              <span aria-live="polite" className="inline-flex items-center gap-1">
                {copiedType === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> Đã chép
                  </>
                ) : copyError === 'email' ? (
                  <span className="text-red-600">Không sao chép được</span>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Sao chép
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Thẻ Khu vực làm việc */}
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-indigo-200">
                {viewMode === 'freelance' ? 'Phạm vi triển khai' : 'Địa chỉ hiện tại'}
              </div>
              <div className="text-sm font-bold">
                {viewMode === 'freelance'
                  ? FREELANCE_CONTACT.workingArea
                  : PERSONAL_INFO.shortAddress}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-white/15 text-xs text-indigo-100">
        {viewMode === 'freelance'
          ? 'Hỗ trợ tư vấn miễn phí 15–30 phút qua Zalo, Google Meet hoặc gặp trực tiếp tại Hà Nội.'
          : 'Sẵn sàng phỏng vấn trực tiếp tại Hà Nội hoặc trực tuyến (Google Meet / Zoom / MS Teams).'}
      </div>
    </BentoCard>
  );
};
