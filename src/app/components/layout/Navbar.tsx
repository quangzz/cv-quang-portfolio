import React, { useEffect, useRef, useState } from 'react';
import {
  Sun,
  Moon,
  Menu,
  X,
  Printer,
  Briefcase,
  FileText,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { PERSONAL_INFO } from '../../utils/portfolio-data';
import { preloadCvSections } from '../../utils/cv-sections-loader';
import { ViewMode } from '../../types/portfolio';

const freelanceNavLinks = [
  { label: 'Demo AI', href: '#demo' },
  { label: 'Dịch vụ', href: '#services' },
  { label: 'Dự án', href: '#projects' },
  { label: 'Quy trình', href: '#process' },
  { label: 'Báo giá', href: '#contact' },
];

const cvNavLinks = [
  { label: 'Giới thiệu', href: '#hero' },
  { label: 'Kỹ năng', href: '#skills' },
  { label: 'Dự án', href: '#projects' },
  { label: 'Kinh nghiệm', href: '#experience' },
  { label: 'Liên hệ', href: '#contact' },
];

const viewModeOptions: { id: ViewMode; label: string; shortLabel: string }[] = [
  { id: 'freelance', label: 'Thuê Freelance', shortLabel: 'Freelance' },
  { id: 'cv', label: 'Hồ sơ CV', shortLabel: 'CV' },
];

// Thanh điều hướng thích ứng giữa chế độ Bán dịch vụ Freelance và Hồ sơ CV
export const Navbar: React.FC = () => {
  const { theme, toggleTheme, viewMode, setViewMode, printCvPdf } = usePortfolio();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const navLinks = viewMode === 'freelance' ? freelanceNavLinks : cvNavLinks;
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const sectionIds = Array.from(
      new Set(['hero', ...navLinks.map((item) => item.href.replace(/^#/, ''))])
    );
    setActiveId('hero');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [navLinks]);

  // Đóng menu di động bằng phím Escape và trả focus về nút mở menu theo chuẩn A11y
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const handleSelectViewMode = (mode: ViewMode) => {
    setViewMode(mode);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/85 dark:bg-slate-950/85 border-b border-slate-200/60 dark:border-slate-800/70 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-14 sm:h-16">
          {/* Logo & Họ tên tối giản */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 min-w-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded-xl"
            aria-label="Trang chủ Phạm Phúc Quang"
          >
            <div className="w-9 h-9 rounded-xl p-0.5 bg-gradient-to-tr from-indigo-600 via-cyan-500 to-amber-500 shadow-sm group-hover:scale-105 transition-transform shrink-0 overflow-hidden">
              <img
                src={PERSONAL_INFO.avatarUrl}
                alt=""
                width={36}
                height={36}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full rounded-[10px] object-cover object-[50%_20%]"
              />
            </div>
            <span className="truncate font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
              Phạm Phúc Quang
            </span>
          </a>

          {/* Menu điều hướng chính gọn gàng */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Điều hướng chính">
            {navLinks.map((item) => {
              const sectionId = item.href.replace(/^#/, '');
              const isActive = activeId === sectionId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold hover:bg-slate-100/80 dark:hover:bg-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isActive
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Cụm chuyển chế độ Freelance / CV & công cụ */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              role="group"
              aria-label="Chuyển chế độ xem website"
              className="hidden sm:inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
            >
              {viewModeOptions.map((option) => {
                const isActive = viewMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={option.id === 'cv' ? () => void preloadCvSections() : undefined}
                    onFocus={option.id === 'cv' ? () => void preloadCvSections() : undefined}
                    onClick={() => handleSelectViewMode(option.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {option.id === 'freelance' ? (
                      <Briefcase className="w-3.5 h-3.5" />
                    ) : (
                      <FileText className="w-3.5 h-3.5" />
                    )}
                    <span>{option.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Nút In / Lưu hồ sơ CV PDF */}
            <button
              type="button"
              onMouseEnter={() => void preloadCvSections()}
              onClick={() => void printCvPdf()}
              title="In hoặc Lưu hồ sơ CV PDF"
              aria-label="Lưu hồ sơ CV PDF"
              className="hidden sm:inline-flex p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Printer className="w-4 h-4" />
            </button>

            {/* Nút Đổi giao diện Sáng / Tối */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Chế độ tối' : 'Chế độ sáng'}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400" />
              )}
            </button>

            {/* Nút Menu trên Mobile / Tablet */}
            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav"
              className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu thả xuống trên Mobile / Tablet */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-4 space-y-2"
        >
          <div
            role="group"
            aria-label="Chuyển chế độ xem trên di động"
            className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
          >
            {viewModeOptions.map((option) => {
              const isActive = viewMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectViewMode(option.id)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {option.id === 'freelance' ? (
                    <Briefcase className="w-3.5 h-3.5" />
                  ) : (
                    <FileText className="w-3.5 h-3.5" />
                  )}
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-1">
            {navLinks.map((item) => {
              const sectionId = item.href.replace(/^#/, '');
              const isActive = activeId === sectionId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-50 dark:hover:bg-slate-900 hover:text-indigo-600 ${
                    isActive
                      ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/60 dark:bg-slate-900'
                      : 'text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              void printCvPdf();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>In / Lưu Hồ Sơ CV PDF</span>
          </button>
        </div>
      )}
    </header>
  );
};
