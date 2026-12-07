import React from 'react';
import { flushSync } from 'react-dom';
import { Zap, Award } from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { BrandLogoBadge, BrandLogoKey } from '../ui/ProjectBrandLogo';
import { PERSONAL_INFO } from '../../utils/portfolio-data';
import { FREELANCE_METRICS } from '../../utils/freelance-data';
import { usePortfolio } from '../../context/PortfolioContext';

const featuredBrands: { key: BrandLogoKey; targetId: string; cvOnlyTarget?: boolean }[] = [
  { key: 'omniops', targetId: '#project-omniops-ai-studio' },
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

const METRIC_GRID: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
};

// Hàng thẻ chỉ số thực chiến và dải logo đối tác bên dưới phần Hero
export const HeroProofBar: React.FC = () => {
  const { viewMode, setViewMode, roleMode } = usePortfolio();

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
    <>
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
    </>
  );
};
