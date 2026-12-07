import React, { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectCard } from './ProjectCard';
import { PROJECTS_DATA } from '../../utils/portfolio-data';
import { SERVICE_PACKAGES } from '../../utils/freelance-data';
import { usePortfolio } from '../../context/PortfolioContext';
import { ProjectItem } from '../../types/portfolio';

type ProjectFilter = 'all' | 'ai-product' | 'interactive-event' | 'analytics-miniapp' | 'it-infrastructure';

const filterButtons: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: `Tất cả dự án (${PROJECTS_DATA.length})` },
  { id: 'ai-product', label: 'Generative AI / RAG / Digital Human' },
  { id: 'interactive-event', label: 'Tương tác Đa màn hình' },
  { id: 'analytics-miniapp', label: 'Zalo Mini App & Tracking' },
  { id: 'it-infrastructure', label: 'Hạ tầng Mạng & Thiết bị' },
];

// Ánh xạ nhóm dự án sang gói dịch vụ tương ứng khi khách bấm "Đặt dự án tương tự"
function resolveServiceForProject(project: ProjectItem) {
  if (project.category === 'it-infrastructure') {
    return SERVICE_PACKAGES[3];
  }
  if (project.id === 'cung-ai-sme-ecosystem') {
    return SERVICE_PACKAGES[0];
  }
  if (
    project.id === 'omniops-ai-studio' ||
    project.id === 'docnhanh-ai-cms' ||
    project.id === 'historical-ai-ambassador'
  ) {
    return SERVICE_PACKAGES[2];
  }
  return SERVICE_PACKAGES[1];
}

// Khu vực trưng bày các dự án thực chiến kèm Logo Thương hiệu & Sơ đồ Kiến trúc
export const ProjectsShowcase: React.FC = () => {
  const { viewMode, roleMode, setRoleMode, requestQuote } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilter>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  // Mở khóa bộ lọc đồng bộ khi bấm vào liên kết neo #project-* để thẻ có mặt trong DOM trước khi cuộn
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const a = (e.target as Element).closest('a[href^="#project-"]');
      if (a) {
        flushSync(() => {
          setSelectedCategory('all');
          setRoleMode('all');
        });
      }
    };
    document.addEventListener('click', handler, true);
    return () => {
      document.removeEventListener('click', handler, true);
    };
  }, [setRoleMode]);

  const toggleProjectDetails = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleRequestSimilar = (project: ProjectItem) => {
    const matchedPkg = resolveServiceForProject(project);
    requestQuote({
      serviceId: matchedPkg.id,
      serviceName: matchedPkg.title,
      referenceProject: `${project.title} (${project.clientOrEvent})`,
      budgetRange: matchedPkg.suggestedBudget,
    });
  };

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (selectedCategory !== 'all' && project.category !== selectedCategory) {
      return false;
    }
    if (viewMode === 'cv' && roleMode !== 'all') {
      return project.roleTag === roleMode || project.roleTag === 'all';
    }
    return true;
  });

  return (
    <section id="projects" className="py-10 md:py-20">
      <SectionHeader
        badgeText="Case Studies & Logo Dự Án Thực Chiến"
        title="Dự Án"
        highlightText="Đã Triển Khai"
        subtitle={
          viewMode === 'freelance'
            ? 'Năng lực được kiểm chứng qua các chiến dịch quy mô lớn cho tập đoàn quốc tế, ngân hàng và sự kiện quốc gia — bạn có thể đặt giải pháp tương tự.'
            : 'Các dự án thực tế cho tập đoàn quốc tế và sự kiện quốc gia, kèm sơ đồ kiến trúc và số liệu đo được.'
        }
        badgeVariant="cyan"
      />

      {/* Thanh bộ lọc danh mục dự án */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-5 sm:mb-8 print:hidden">
        {filterButtons.map((btn) => {
          const isActive = selectedCategory === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedCategory(btn.id)}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Lưới hiển thị chi tiết từng dự án */}
      {filteredProjects.length === 0 ? (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-4">
            Không có dự án phù hợp với bộ lọc hiện tại
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-all cursor-pointer"
          >
            Xem tất cả
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isExpanded={Boolean(expandedIds[project.id])}
              viewMode={viewMode}
              onToggleExpand={toggleProjectDetails}
              onRequestSimilar={handleRequestSimilar}
            />
          ))}
        </div>
      )}
    </section>
  );
};
