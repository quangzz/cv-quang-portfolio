import React, { useState } from 'react';
import {
  ChevronDown,
  FileText,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { SectionHeader } from '../ui/SectionHeader';
import { FREELANCE_FAQS, WORKFLOW_STEPS } from '../../utils/freelance-data';
import { usePortfolio } from '../../context/PortfolioContext';

// Khu vực Quy trình làm việc 4 bước & Câu hỏi thường gặp giúp khách hàng yên tâm đặt dự án
export const WorkflowFaqSection: React.FC = () => {
  const { setViewMode } = usePortfolio();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FREELANCE_FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Quy trình triển khai 4 bước minh bạch */}
      <section id="process" className="py-12 md:py-18">
        <SectionHeader
          badgeText="Quy Trình Hợp Tác Minh Bạch"
          title="4 Bước Từ Ý Tưởng"
          highlightText="Đến Sản Phẩm Chạy Thật"
          subtitle="Theo sát từng mốc bàn giao trực quan, hạn chế tối đa rủi ro trễ hạn hay lệch yêu cầu."
          badgeVariant="emerald"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {WORKFLOW_STEPS.map((step) => (
            <BentoCard key={step.stepNumber} className="p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white font-mono font-black text-sm shadow-sm">
                    {step.stepNumber}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60">
                    {step.duration}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </BentoCard>
          ))}
        </div>
      </section>

      {/* Câu hỏi thường gặp (FAQ) & Thẻ chuyển nhanh sang Hồ sơ CV chi tiết */}
      <section id="faq" className="py-12 md:py-18">
        <SectionHeader
          badgeText="Cam Kết & Giải Đáp"
          title="Câu Hỏi"
          highlightText="Thường Gặp"
          subtitle="Mọi điều khoản về thanh toán, mã nguồn, bảo hành và bảo mật được làm rõ trước khi bắt đầu."
          badgeVariant="amber"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Danh sách FAQ Accordion (8 cột) */}
          <div className="lg:col-span-8 space-y-3">
            {FREELANCE_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <BentoCard key={faq.id} hoverEffect={false} className="overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-indigo-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    id={panelId}
                    className={
                      isOpen
                        ? 'px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80'
                        : 'hidden'
                    }
                  >
                    <p className="pt-3.5">{faq.answer}</p>
                  </div>
                </BentoCard>
              );
            })}
          </div>

          {/* Cột Cam kết & Liên kết xem đầy đủ CV kỹ sư (4 cột) */}
          <BentoCard
            hoverEffect={false}
            className="lg:col-span-4 p-6 bg-gradient-to-br from-white via-indigo-50/30 to-cyan-50/30 dark:from-slate-900 dark:to-indigo-950/30"
          >
            <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mb-4 shadow-md shadow-indigo-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Cam Kết Khi Hợp Tác
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Không phát sinh chi phí ẩn ngoài phạm vi đã thống nhất.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Bàn giao mã nguồn sạch, kiểm thử kỹ trên cả Mobile và Desktop.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Làm việc trực tiếp với kỹ sư chính — cập nhật tiến độ đều đặn.</span>
              </li>
            </ul>

            <div className="mt-6 pt-5 border-t border-slate-200/70 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                Muốn xem sâu hơn về nền tảng học vấn, kinh nghiệm tại doanh nghiệp và ma trận kỹ năng kỹ thuật?
              </p>
              <button
                type="button"
                onClick={() => {
                  setViewMode('cv');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-800 hover:border-indigo-400 text-indigo-600 dark:text-indigo-400 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Xem Hồ Sơ CV Đầy Đủ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </BentoCard>
        </div>
      </section>
    </>
  );
};
