import React from 'react';
import {
  ExternalLink,
  Play,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { Badge } from '../ui/Badge';
import { SectionHeader } from '../ui/SectionHeader';
import { FEATURED_DEMO_PRODUCT } from '../../utils/freelance-data';
import { usePortfolio } from '../../context/PortfolioContext';

// Khu vực trình diễn sản phẩm Live Demo công khai (OmniOps AI Studio) để khách trải nghiệm trực tiếp
export const FeaturedDemoSection: React.FC = () => {
  const { requestQuote } = usePortfolio();

  return (
    <section id="demo" className="py-10 md:py-16">
      <SectionHeader
        badgeText="Sản Phẩm Dùng Thử Trực Tiếp"
        title="Trải Nghiệm"
        highlightText="OmniOps AI Studio"
        subtitle="Không chỉ xem ảnh chụp hay mô tả — bạn có thể bấm dùng thử trực tiếp hệ thống Multi-Agent AI chạy thật ngay trên trình duyệt."
        badgeVariant="violet"
      />

      <BentoCard className="p-5 sm:p-7 md:p-8 bg-gradient-to-br from-white via-violet-50/30 to-indigo-50/35 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/35 ring-1 ring-violet-500/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Cột trái: Khung trình duyệt xem trước giao diện thật (6 cột) */}
          <div className="lg:col-span-6">
            <a
              href={FEATURED_DEMO_PRODUCT.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Mở bản dùng thử trực tiếp ${FEATURED_DEMO_PRODUCT.name}`}
              className="group block rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-slate-950 shadow-xl shadow-indigo-950/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              {/* Thanh tiêu đề mô phỏng trình duyệt */}
              <div className="px-3.5 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="truncate text-[11px] font-mono text-slate-300 bg-slate-800/90 px-2.5 py-0.5 rounded-md">
                  omniops-ai-studio.vercel.app
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-400 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  LIVE
                </span>
              </div>

              {/* Ảnh giao diện thực tế kèm lớp phủ kêu gọi bấm dùng thử */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                <img
                  src={FEATURED_DEMO_PRODUCT.previewImage}
                  alt={`Giao diện thực tế của ${FEATURED_DEMO_PRODUCT.name}`}
                  width={1024}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent flex items-end justify-between p-4">
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-violet-600/95 group-hover:bg-violet-500 text-white text-xs sm:text-sm font-bold shadow-lg transition-colors">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Bấm dùng thử trực tiếp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </a>

            {/* Danh sách công nghệ của sản phẩm */}
            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-slate-400 mr-0.5" />
              {FEATURED_DEMO_PRODUCT.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-semibold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Cột phải: Thông tin sản phẩm, 4 điểm thử nghiệm nổi bật và CTA (6 cột) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="emerald" dot>
                  {FEATURED_DEMO_PRODUCT.badgeText}
                </Badge>
                <Badge variant="violet">
                  <Sparkles className="w-3 h-3" /> Built by Phạm Phúc Quang
                </Badge>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {FEATURED_DEMO_PRODUCT.name}
              </h3>
              <p className="mt-1 text-sm font-bold text-violet-600 dark:text-violet-400">
                {FEATURED_DEMO_PRODUCT.subtitle}
              </p>

              <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {FEATURED_DEMO_PRODUCT.summary}
              </p>

              {/* 4 Tính năng khách có thể bấm thử ngay */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FEATURED_DEMO_PRODUCT.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="p-3 rounded-2xl bg-white/85 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
                      <CheckCircle2 className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="mt-1 text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Cụm nút hành động Dùng thử trực tiếp & Đặt xây hệ thống tương tự */}
            <div className="mt-6 pt-5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center gap-3 print:hidden">
              <a
                href={FEATURED_DEMO_PRODUCT.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md shadow-violet-500/25 transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Dùng Thử OmniOps Ngay</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() =>
                  requestQuote({
                    serviceId: 'rag-chatbot-automation',
                    serviceName: 'Chatbot AI (RAG) & Hệ Thống Tự Động Hóa Nội Bộ',
                    referenceProject: `${FEATURED_DEMO_PRODUCT.name} (${FEATURED_DEMO_PRODUCT.subtitle})`,
                    budgetRange: '25 – 50 triệu',
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-sm transition-all cursor-pointer"
              >
                <span>Đặt Xây Hệ Thống Tương Tự</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </BentoCard>
    </section>
  );
};
