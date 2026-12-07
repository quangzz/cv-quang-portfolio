import React from 'react';
import { flushSync } from 'react-dom';
import {
  Sparkles,
  Mail,
  ArrowRight,
  Zap,
  Award,
  Briefcase,
  FileText,
  MessageCircle,
  ShieldCheck,
  Code2,
} from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { Badge } from '../ui/Badge';
import { BrandLogoBadge, BrandLogoKey } from '../ui/ProjectBrandLogo';
import { HeroQuickCard } from './HeroQuickCard';
import { PERSONAL_INFO } from '../../utils/portfolio-data';
import { FREELANCE_CONTACT, FREELANCE_METRICS } from '../../utils/freelance-data';
import { usePortfolio } from '../../context/PortfolioContext';
import { RoleMode, ViewMode } from '../../types/portfolio';

const featuredBrands: { key: BrandLogoKey; targetId: string; cvOnlyTarget?: boolean }[] = [
  { key: 'ge-vernova', targetId: '#project-ge-vernova-multiscreen' },
  { key: 'ensure-gold', targetId: '#project-ensure-gold-zalo-miniapp' },
  { key: 'msb', targetId: '#project-msb-heritage-music' },
  { key: 'nestle-milo', targetId: '#project-nestle-milo-2026' },
  { key: 'techcomlife', targetId: '#project-techcomlife-ai-campaign' },
  { key: 'ai-for-good', targetId: '#project-ai-for-good-2026' },
  { key: 'nutifood', targetId: '#project-nutifood-faceswap-video' },
  { key: 'vietnam-80-years', targetId: '#project-historical-ai-ambassador' },
  { key: 'urah-network', targetId: '#experience', cvOnlyTarget: true },
  { key: 'trian-corp', targetId: '#experience', cvOnlyTarget: true },
  { key: 'tlu-university', targetId: '#education', cvOnlyTarget: true },
];

const roleOptions: { id: RoleMode; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'ai-engineer', label: 'AI Engineer' },
  { id: 'it-system', label: 'IT Support' },
];

const viewModeTabs: { id: ViewMode; label: string }[] = [
  { id: 'freelance', label: 'Thuê làm dự án' },
  { id: 'cv', label: 'Hồ sơ CV' },
];

const METRIC_GRID: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
};

// Tổ hợp Bento mở đầu: mặc định tối ưu bán dịch vụ Freelance và chuyển linh hoạt sang Hồ sơ CV
export const HeroBento: React.FC = () => {
  const { viewMode, setViewMode, roleMode, setRoleMode } = usePortfolio();

  const conciseCvPitch =
    roleMode === 'it-system'
      ? 'Kỹ sư CNTT chuyên quản trị hạ tầng mạng LAN/Wi-Fi, máy trạm GPU, thiết bị nhúng Jetson Nano, máy chấm công & hệ thống màn LED sự kiện lớn. Cam kết xử lý sự cố (SLA) dưới 3 phút và đảm bảo 100% uptime.'
      : 'Tiên phong ứng dụng Vibe Coding & AI Agents (Antigravity, Cursor) rút ngắn 5 lần chu kỳ phát triển sản phẩm. Chuyên sâu xây dựng hệ thống RAG Chatbot, Generative Video/Face Swap AI, Zalo Mini App và Web tương tác đa màn hình thời gian thực.';

  const displayedMetrics =
    viewMode === 'freelance'
      ? FREELANCE_METRICS
      : PERSONAL_INFO.highlights.filter((m) => roleMode === 'all' || m.role === roleMode);

  // Đảm bảo bấm logo dẫn tới Kinh nghiệm / Học vấn vẫn cuộn đúng vị trí khi đang ở chế độ Freelance
  const handleBrandClick = (cvOnlyTarget?: boolean) => {
    if (cvOnlyTarget && viewMode !== 'cv') {
      flushSync(() => {
        setViewMode('cv');
      });
    }
  };

  return (
    <section id="hero" className="pt-6 pb-12 md:pt-8 md:pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Khối Bento chính (8 cột) */}
        <BentoCard className="lg:col-span-8 p-6 sm:p-8 md:p-10 flex flex-col justify-between bg-gradient-to-br from-white via-indigo-50/25 to-cyan-50/35 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30">
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-indigo-500/15 via-cyan-400/15 to-amber-400/15 blur-3xl" />

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="emerald" dot>
                  {viewMode === 'freelance'
                    ? FREELANCE_CONTACT.availabilityBadge
                    : 'Open to Work • Hà Nội'}
                </Badge>
                <Badge variant="indigo">
                  <Sparkles className="w-3 h-3" /> Vibe Coding 5x
                </Badge>
              </div>

              {/* Thanh chọn nhanh Chế độ Freelance / CV hiển thị trực tiếp tại Hero */}
              <div
                role="group"
                aria-label="Chọn góc nhìn Freelance hoặc Hồ sơ CV"
                className="inline-flex items-center p-1 rounded-xl bg-white/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 print:hidden"
              >
                {viewModeTabs.map((tab) => {
                  const isActive = viewMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setViewMode(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {tab.id === 'freelance' ? (
                        <Briefcase className="w-3.5 h-3.5" />
                      ) : (
                        <FileText className="w-3.5 h-3.5" />
                      )}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {viewMode === 'freelance' ? (
              <>
                <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {PERSONAL_INFO.fullName} • Freelance AI &amp; Full-Stack Engineer
                </p>
                <h1 className="mt-1.5 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                  Thiết Kế Website, Ứng Dụng AI &amp;{' '}
                  <span className="bg-gradient-to-r from-indigo-600 via-cyan-600 to-teal-500 dark:from-indigo-400 dark:via-cyan-400 dark:to-teal-300 bg-clip-text text-transparent">
                    Giải Pháp Sự Kiện Trọn Gói
                  </span>
                </h1>

                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {FREELANCE_CONTACT.directPitch}
                </p>

                {/* 3 Cam kết giá trị cốt lõi cho khách mua hàng */}
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    Bàn giao nhanh gấp 5 lần
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    Chuẩn bảo mật OWASP ASVS L2
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                    <Code2 className="w-3.5 h-3.5 text-indigo-500" />
                    Bàn giao 100% Source Code
                  </span>
                </div>
              </>
            ) : (
              <>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {PERSONAL_INFO.fullName}
                </h1>

                <p className="mt-2 text-base sm:text-lg font-bold bg-gradient-to-r from-indigo-600 via-cyan-600 to-teal-500 dark:from-indigo-400 dark:via-cyan-400 dark:to-teal-300 bg-clip-text text-transparent">
                  {PERSONAL_INFO.primaryTitle}
                </p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-slate-500 dark:text-slate-400">
                  {PERSONAL_INFO.secondaryTitle}
                </p>

                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {conciseCvPitch}
                </p>

                {/* Bộ chọn vị trí ứng tuyển trong chế độ Hồ sơ CV */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5 print:hidden">
                  <span className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300">
                    Xem hồ sơ theo vị trí:
                  </span>
                  <div
                    role="group"
                    aria-label="Chọn vị trí ứng tuyển"
                    className="inline-flex flex-wrap items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700"
                  >
                    {roleOptions.map((option) => {
                      const isActive = roleMode === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setRoleMode(option.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            isActive
                              ? 'bg-indigo-600 text-white shadow-xs'
                              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3 Nhãn định vị nhanh */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                    RAG / Face Swap / Digital Human
                  </span>
                  <span className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                    Multi-Screen WebSockets (&lt;50ms)
                  </span>
                  <span className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                    GPU Workstation, LAN &amp; IT Support
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="mt-7 pt-5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center gap-3 print:hidden">
            {viewMode === 'freelance' ? (
              <>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white font-bold text-sm shadow-md shadow-indigo-500/20 transition-all"
                >
                  <span>Xem Gói Dịch Vụ &amp; Bảng Giá</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={FREELANCE_CONTACT.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Nhắn Zalo Tư Vấn</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-sm transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Nhận Báo Giá</span>
                </a>
              </>
            ) : (
              <>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white font-bold text-sm shadow-md shadow-indigo-500/20 transition-all"
                >
                  <span>Xem Dự Án Thực Chiến</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-sm transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Liên Hệ Ngay</span>
                </a>
              </>
            )}
          </div>
        </BentoCard>

        {/* Khối Bento liên hệ nhanh bên phải (4 cột) */}
        <HeroQuickCard />

        {/* Hàng Thẻ Chỉ Số Thực Chiến */}
        <div
          className={`lg:col-span-12 grid gap-5 ${
            METRIC_GRID[displayedMetrics.length] ?? 'grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {displayedMetrics.map((metric) => (
            <BentoCard key={metric.label} className="p-5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {metric.label}
                </span>
                <Zap className="w-4 h-4 text-indigo-500" />
              </div>
              <div
                className={`text-2xl sm:text-3xl font-black bg-gradient-to-r ${metric.accentColor} bg-clip-text text-transparent`}
              >
                {metric.value}
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 hidden sm:block">
                {metric.description}
              </p>
            </BentoCard>
          ))}
        </div>

        {/* Dải Logo Thương Hiệu & Dự Án */}
        <BentoCard className="lg:col-span-12 p-4 sm:p-5 bg-white/90 dark:bg-slate-900/90">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 shrink-0">
              <Award className="w-4 h-4" />
              {viewMode === 'freelance'
                ? 'Đã triển khai cho các thương hiệu:'
                : 'Dự án & Đơn vị tiêu biểu:'}
            </span>

            <div className="flex flex-wrap justify-center gap-3">
              {featuredBrands.map((brand) => (
                <a
                  key={brand.key}
                  href={brand.targetId}
                  onClick={() => handleBrandClick(brand.cvOnlyTarget)}
                  className="h-12 flex items-center transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded-2xl"
                >
                  <BrandLogoBadge brandKey={brand.key} size="sm" />
                </a>
              ))}
            </div>
          </div>
        </BentoCard>
      </div>
    </section>
  );
};
