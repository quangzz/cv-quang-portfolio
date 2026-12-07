import React, { useEffect, useRef, useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Copy,
  Check,
  GraduationCap,
  AlertCircle,
  MessageCircle,
  Clock,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { PERSONAL_INFO } from '../../utils/portfolio-data';
import { FREELANCE_CONTACT } from '../../utils/freelance-data';
import { usePortfolio } from '../../context/PortfolioContext';

// Khối thẻ liên hệ nhanh bên phải Hero, tự động thích ứng theo chế độ Freelance hoặc CV
export const HeroQuickCard: React.FC = () => {
  const { viewMode, setViewMode } = usePortfolio();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [copyError, setCopyError] = useState<'email' | 'phone' | null>(null);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(value);
      setCopyError(null);
      setCopiedField(field);
    } catch {
      setCopiedField(null);
      setCopyError(field);
    }
    copyTimeoutRef.current = setTimeout(() => {
      setCopiedField(null);
      setCopyError(null);
    }, 2000);
  };

  return (
    <BentoCard className="lg:col-span-4 p-6 flex flex-col justify-between bg-white dark:bg-slate-900">
      <div>
        <div className="flex items-center gap-3.5 mb-5">
          <div className="relative shrink-0">
            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-amber-400 p-0.5 shadow-md shadow-indigo-500/15">
              <img
                src={PERSONAL_INFO.avatarUrl}
                alt={`Ảnh chân dung ${PERSONAL_INFO.fullName}`}
                className="w-full h-full rounded-[14px] object-cover object-[50%_20%]"
              />
            </div>
            {viewMode === 'freelance' && (
              <span
                title="Đang sẵn sàng nhận dự án"
                className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900"
              />
            )}
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
              {viewMode === 'freelance' ? 'Trao đổi & chốt nhanh' : PERSONAL_INFO.fullName}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {viewMode === 'freelance'
                ? 'Làm việc trực tiếp 1-1 với Phạm Phúc Quang'
                : 'Kỹ sư CNTT • Đại học Thủy Lợi'}
            </p>
          </div>
        </div>

        {/* Nút mở Zalo ưu tiên hàng đầu ở chế độ bán dịch vụ Freelance */}
        {viewMode === 'freelance' && (
          <a
            href={FREELANCE_CONTACT.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-3 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-bold text-sm shadow-md shadow-sky-500/20 transition-all"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Nhắn Zalo: {PERSONAL_INFO.phone}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-85 shrink-0" />
          </a>
        )}

        <ul className="space-y-2.5 text-xs sm:text-sm">
          <li className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <a
              href={FREELANCE_CONTACT.phoneHref}
              className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>{PERSONAL_INFO.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
              aria-label="Sao chép số điện thoại"
              className="px-2 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 border border-slate-200 dark:border-slate-700 shrink-0 cursor-pointer"
            >
              <span aria-live="polite">
                {copiedField === 'phone' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : copyError === 'phone' ? (
                  <>
                    <AlertCircle className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                    <span className="sr-only">Không sao chép được</span>
                  </>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </span>
            </button>
          </li>

          <li className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-semibold pr-2 min-w-0">
              <Mail className="w-4 h-4 text-cyan-500 shrink-0" />
              <span className="break-all">{PERSONAL_INFO.email}</span>
            </span>
            <button
              type="button"
              onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
              aria-label="Sao chép email"
              className="px-2 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-cyan-600 dark:text-cyan-400 border border-slate-200 dark:border-slate-700 shrink-0 cursor-pointer"
            >
              <span aria-live="polite">
                {copiedField === 'email' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : copyError === 'email' ? (
                  <>
                    <AlertCircle className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                    <span className="sr-only">Không sao chép được</span>
                  </>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </span>
            </button>
          </li>

          {viewMode === 'freelance' ? (
            <>
              <li className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                <Clock className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{FREELANCE_CONTACT.responseSla}</span>
              </li>

              <li className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span>{FREELANCE_CONTACT.workingArea}</span>
              </li>
            </>
          ) : (
            <>
              <li className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                <Calendar className="w-4 h-4 text-amber-500 shrink-0" />
                <span>
                  {PERSONAL_INFO.birthDate} • {PERSONAL_INFO.gender}
                </span>
              </li>

              <li className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span className="truncate">{PERSONAL_INFO.shortAddress}</span>
              </li>

              <li className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                <GraduationCap className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="truncate">ĐH Thủy Lợi (2019 - 2026)</span>
              </li>
            </>
          )}
        </ul>
      </div>

      {/* Đường dẫn chuyển nhanh giữa góc nhìn khách hàng Freelance và Nhà tuyển dụng */}
      <div className="mt-4 pt-3.5 border-t border-slate-200/70 dark:border-slate-800 print:hidden">
        <button
          type="button"
          onClick={() => setViewMode(viewMode === 'freelance' ? 'cv' : 'freelance')}
          className="w-full inline-flex items-center justify-between gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors cursor-pointer"
        >
          <span>
            {viewMode === 'freelance'
              ? 'Nhà tuyển dụng? Xem đầy đủ Hồ sơ CV'
              : 'Cần thuê làm dự án? Xem Bảng giá Freelance'}
          </span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </button>
      </div>
    </BentoCard>
  );
};
