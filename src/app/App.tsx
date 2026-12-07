import React from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { FloatingZaloButton } from './components/ui/FloatingZaloButton';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroBento } from './components/features/HeroBento';
import { FeaturedDemoSection } from './components/features/FeaturedDemoSection';
import { ServicesSection } from './components/features/ServicesSection';
import { SkillsGrid } from './components/features/SkillsGrid';
import { ProjectsShowcase } from './components/features/ProjectsShowcase';
import { WorkflowFaqSection } from './components/features/WorkflowFaqSection';
import { ExperienceTimeline } from './components/features/ExperienceTimeline';
import { EducationHardwareSection } from './components/features/EducationHardwareSection';
import { ContactSection } from './components/features/ContactSection';

// Bố cục nội dung chính chuyển đổi mượt giữa góc nhìn Bán dịch vụ Freelance và Hồ sơ CV
const PortfolioLayout: React.FC = () => {
  const { viewMode } = usePortfolio();

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Navbar />
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <HeroBento />
        {viewMode === 'freelance' ? (
          <>
            <FeaturedDemoSection />
            <ServicesSection />
            <ProjectsShowcase />
            <WorkflowFaqSection />
          </>
        ) : (
          <>
            <SkillsGrid />
            <ProjectsShowcase />
            <ExperienceTimeline />
            <EducationHardwareSection />
          </>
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
