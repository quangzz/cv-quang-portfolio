import React, { lazy, Suspense } from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { FloatingZaloButton } from './components/ui/FloatingZaloButton';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroBento } from './components/features/HeroBento';
import { FeaturedDemoSection } from './components/features/FeaturedDemoSection';
import { ServicesSection } from './components/features/ServicesSection';
import { ProjectsShowcase } from './components/features/ProjectsShowcase';
import { WorkflowFaqSection } from './components/features/WorkflowFaqSection';
import { ContactSection } from './components/features/ContactSection';
import {
  loadEducationHardware,
  loadExperienceTimeline,
  loadSkillsGrid,
} from './utils/cv-sections-loader';

const SkillsGrid = lazy(loadSkillsGrid);
const ExperienceTimeline = lazy(loadExperienceTimeline);
const EducationHardwareSection = lazy(loadEducationHardware);

const CvSectionFallback: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    className="py-12 flex items-center justify-center text-sm font-semibold text-slate-500 dark:text-slate-400"
  >
    Đang tải phần hồ sơ CV...
  </div>
);

// Bố cục nội dung chính chuyển đổi mượt giữa góc nhìn Bán dịch vụ Freelance và Hồ sơ CV
const PortfolioLayout: React.FC = () => {
  const { viewMode } = usePortfolio();

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      {/* Liên kết bỏ qua điều hướng cho người dùng bàn phím & trình đọc màn hình */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-indigo-600 focus:text-white focus:text-sm focus:font-bold focus:shadow-lg"
      >
        Chuyển tới nội dung chính
      </a>

      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 focus:outline-none"
      >
        <HeroBento />
        {viewMode === 'freelance' ? (
          <>
            <FeaturedDemoSection />
            <ServicesSection />
            <ProjectsShowcase />
            <WorkflowFaqSection />
          </>
        ) : (
          <Suspense fallback={<CvSectionFallback />}>
            <SkillsGrid />
            <ProjectsShowcase />
            <ExperienceTimeline />
            <EducationHardwareSection />
          </Suspense>
        )}
        <ContactSection />
      </main>
      <Footer />
      {viewMode === 'freelance' && <FloatingZaloButton />}
    </div>
  );
};

// Component chính kết nối các phân khu của trang Freelance & Portfolio Phạm Phúc Quang
export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <PortfolioProvider>
        <PortfolioLayout />
      </PortfolioProvider>
    </ErrorBoundary>
  );
};

export default App;
