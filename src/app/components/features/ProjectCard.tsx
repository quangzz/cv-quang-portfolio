import React from 'react';
import {
  Layers,
  Award,
  Cpu,
  CheckCircle,
  Sparkles,
  Calendar,
  ArrowRight,
  ChevronDown,
  MessageSquarePlus,
  ExternalLink,
  Play,
} from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { BrandLogoBadge } from '../ui/ProjectBrandLogo';
import { ProjectItem, ViewMode } from '../../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isExpanded: boolean;
  viewMode: ViewMode;
  onToggleExpand: (id: string) => void;
  onRequestSimilar: (project: ProjectItem) => void;
}

// Thẻ hiển thị từng dự án thực chiến kèm Logo, Sơ đồ kiến trúc và nút đặt dự án tương tự
export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  isExpanded,
  viewMode,
  onToggleExpand,
  onRequestSimilar,
}) => {
  const detailsId = `project-details-${project.id}`;

  return (
    <BentoCard
      id={`project-${project.id}`}
      className="flex flex-col justify-between overflow-hidden"
    >
      <div>
        {/* Visual Header Banner với Logo Thương hiệu & Sơ đồ Kiến trúc 3 bước */}
        <div
          className={`p-4 sm:p-6 bg-gradient-to-r ${project.accentGradient} text-white relative overflow-hidden`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <BrandLogoBadge brandKey={project.brandLogo} size="sm" />

            <div className="flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-black/25 backdrop-blur-md border border-white/20">
                {project.badgeText}
              </span>
              <span className="px-2 py-0.5 rounded-xl text-xs font-mono font-bold bg-white/15 backdrop-blur-md">
                #{index + 1}
              </span>
            </div>
          </div>

          {/* Sơ đồ luồng kiến trúc trực quan */}
          <div className="mt-3 pt-2.5 border-t border-white/20">
            <div className="text-[10px] font-mono uppercase tracking-wider text-white/80 mb-1.5">
              System Architecture Flow:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2">
              {project.architectureFlow.map((step, stepIdx) => (
                <div
                  key={step}
                  className="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/25 backdrop-blur-xs border border-white/15 text-xs font-mono font-semibold"
                >
                  <span className="break-words leading-snug">{step}</span>
                  {stepIdx < 2 && (
                    <ArrowRight className="w-3.5 h-3.5 text-amber-300 shrink-0 hidden sm:inline" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Nội dung chi tiết dự án */}
        <div className="p-4 sm:p-6 pb-3">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1.5">
            <span className="font-bold text-indigo-600 dark:text-indigo-400">
              {project.clientOrEvent}
            </span>
            <span className="inline-flex items-center gap-1 font-mono shrink-0">
              <Calendar className="w-3.5 h-3.5" />
              {project.period}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
            {project.title}
          </h3>
          <p
            className={`mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed ${
              isExpanded ? '' : 'line-clamp-2 sm:line-clamp-none print:line-clamp-none'
            }`}
          >
            {project.summary}
          </p>

          {/* Chỉ số nổi bật của dự án */}
          <div className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-2">
            {project.metrics.map((metric) => (
              <div
                key={metric}
                className="px-2 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-800 text-center"
              >
                <span className="text-[11px] sm:text-xs font-extrabold text-indigo-700 dark:text-indigo-300 font-mono">
                  {metric}
                </span>
              </div>
            ))}
          </div>

          {/* Hàng nút Xem chi tiết & Đặt dự án tương tự */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 print:hidden">
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              onClick={() => onToggleExpand(project.id)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors cursor-pointer"
            >
              <span>{isExpanded ? 'Thu gọn' : 'Xem chi tiết kỹ thuật'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              />
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-xs transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Dùng thử trực tiếp</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}

              {viewMode === 'freelance' && (
                <button
                  type="button"
                  onClick={() => onRequestSimilar(project)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white dark:bg-indigo-950/70 dark:hover:bg-indigo-600 dark:text-indigo-300 dark:hover:text-white border border-indigo-200/80 dark:border-indigo-800/80 transition-colors cursor-pointer"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>Đặt dự án tương tự</span>
                </button>
              )}
            </div>
          </div>

          {/* Khối Giải pháp kỹ thuật & Thành tựu (luôn hiện khi in PDF) */}
          <div id={detailsId} className={isExpanded ? 'block' : 'hidden print:block'}>
            <div className="mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-2">
                <Cpu className="w-3.5 h-3.5 text-indigo-500" />
                Giải pháp &amp; Đóng góp kỹ thuật:
              </h4>
              <ul className="space-y-1.5">
                {project.technicalContributions.map((item) => (
                  <li
                    key={item}
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2 leading-relaxed"
                  >
                    <CheckCircle className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3 p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5 mb-1">
                <Award className="w-3.5 h-3.5" />
                Thành tựu thực tế:
              </h4>
              <ul className="space-y-1">
                {project.achievements.map((ach) => (
                  <li
                    key={ach}
                    className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 flex items-start gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Danh sách công nghệ sử dụng */}
      <div className="px-4 sm:px-6 pb-3.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center gap-1">
        <Layers className="w-3.5 h-3.5 text-slate-400 mr-1" />
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 rounded-lg text-[11px] sm:text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </BentoCard>
  );
};
