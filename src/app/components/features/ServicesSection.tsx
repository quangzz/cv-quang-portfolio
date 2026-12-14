import React from 'react';
import {
  Globe,
  Sparkles,
  Bot,
  Server,
  Clock,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Users,
  BadgeCheck,
} from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { Badge } from '../ui/Badge';
import { SectionHeader } from '../ui/SectionHeader';
import { FREELANCE_CONTACT, SERVICE_PACKAGES } from '../../utils/freelance-data';
import { usePortfolio } from '../../context/PortfolioContext';
import { ServicePackage } from '../../types/portfolio';

const serviceIconMap: Record<ServicePackage['iconName'], React.ReactNode> = {
  Globe: <Globe className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  Bot: <Bot className="w-5 h-5" />,
  Server: <Server className="w-5 h-5" />,
};

const iconBgClasses: Record<ServicePackage['accent'], string> = {
  indigo: 'bg-indigo-600 text-white shadow-indigo-500/25',
  cyan: 'bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white shadow-cyan-500/25',
  emerald: 'bg-emerald-600 text-white shadow-emerald-500/25',
  amber: 'bg-amber-500 text-white shadow-amber-500/25',
};

// Khu vực trưng bày 4 gói dịch vụ Freelance kèm khoảng giá khởi điểm và CTA nhận báo giá
export const ServicesSection: React.FC = () => {
  const { requestQuote, openAssistant } = usePortfolio();

  return (
    <section id="services" className="py-12 md:py-20">
      <SectionHeader
        badgeText="Dịch Vụ & Bảng Giá Tham Khảo"
        title="Gói Dịch Vụ"
        highlightText="Freelance Trọn Gói"
        subtitle="Phạm vi bàn giao minh bạch, khoảng giá khởi điểm rõ ràng và tiến độ nhanh nhờ quy trình AI-Driven Engineering."
        badgeVariant="indigo"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {SERVICE_PACKAGES.map((pkg) => (
          <BentoCard
            key={pkg.id}
            className={`p-6 sm:p-8 flex flex-col justify-between ${
              pkg.isPopular
                ? 'ring-2 ring-indigo-500/70 dark:ring-indigo-400/60 bg-gradient-to-br from-white via-indigo-50/25 to-cyan-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30'
                : ''
            }`}
          >
            <div>
              {/* Đầu thẻ: Biểu tượng + Thời gian triển khai + Nhãn nổi bật */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg shrink-0 ${
                      iconBgClasses[pkg.accent]
                    }`}
                  >
                    {serviceIconMap[pkg.iconName]}
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                    <Clock className="w-3.5 h-3.5 text-indigo-500" />
                    {pkg.timeline}
                  </span>
                </div>

                {pkg.isPopular && (
                  <Badge variant="indigo" dot>
                    Thế mạnh thực chiến
                  </Badge>
                )}
              </div>

              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                {pkg.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {pkg.tagline}
              </p>

              {/* Khối hiển thị khoảng giá khởi điểm */}
              <div className="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/80 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-xl sm:text-2xl font-black bg-gradient-to-r from-indigo-600 to-cyan-600 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">
                    {pkg.startingPrice}
                  </span>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {pkg.priceNote}
                  </p>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60">
                  Có thể tùy chỉnh
                </span>
              </div>

              {/* Đối tượng phù hợp */}
              <div className="mt-4 flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <Users className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-800 dark:text-slate-100">Phù hợp: </strong>
                  {pkg.targetAudience}
                </span>
              </div>

              {/* Danh sách hạng mục bàn giao */}
              <ul className="mt-4 space-y-2">
                {pkg.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Chân thẻ: Thương hiệu tham chiếu & Nút đặt báo giá */}
            <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400 mr-1">
                  <BadgeCheck className="w-3.5 h-3.5 text-emerald-500" />
                  Kinh nghiệm tương tự:
                </span>
                {pkg.referenceClients.map((client) => (
                  <span
                    key={client}
                    className="px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {client}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  requestQuote({
                    serviceId: pkg.id,
                    serviceName: pkg.title,
                    budgetRange: pkg.suggestedBudget,
                  })
                }
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                  pkg.isPopular
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white shadow-md shadow-indigo-500/20'
                    : 'bg-slate-900 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-400 text-white dark:text-slate-950'
                }`}
              >
                <span>Nhận báo giá gói này</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </BentoCard>
        ))}
      </div>

      {/* Thanh kêu gọi cho yêu cầu tùy chỉnh hoặc hợp tác Retainer */}
      <BentoCard
        hoverEffect={false}
        className="mt-6 p-5 sm:p-6 bg-gradient-to-r from-indigo-600/10 via-cyan-500/10 to-emerald-500/10 dark:from-indigo-950/60 dark:via-slate-900 dark:to-cyan-950/40"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              Cần giải pháp thiết kế riêng hoặc thuê phát triển theo tháng (Retainer)?
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Gửi nhanh ý tưởng hoặc lịch sự kiện của bạn — mình tư vấn phương án kỹ thuật tối ưu chi phí nhất trong 24 giờ.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openAssistant}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              <span>Hỏi Trợ lý AI ngay</span>
            </button>
            <a
              href={FREELANCE_CONTACT.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat Zalo nhanh</span>
            </a>
            <button
              type="button"
              onClick={() =>
                requestQuote({
                  serviceName: 'Tư vấn giải pháp tùy chỉnh / Hợp tác theo tháng',
                  budgetRange: 'Chưa xác định / Cần tư vấn',
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-800 hover:border-indigo-400 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <span>Gửi yêu cầu riêng</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </BentoCard>
    </section>
  );
};
