import React from 'react';
import { Mail, Phone, MapPin, ArrowUp, Sparkles, MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../../utils/portfolio-data';
import { FREELANCE_CONTACT } from '../../utils/freelance-data';
import { usePortfolio } from '../../context/PortfolioContext';

// Chân trang hiển thị liên hệ trực tiếp (Zalo, SĐT, Email) và nút cuộn lên đầu trang
export const Footer: React.FC = () => {
  const { viewMode } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`mt-16 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md ${
        viewMode === 'freelance' ? 'pb-16 sm:pb-12' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 font-extrabold text-lg text-slate-900 dark:text-white">
              <img
                src={PERSONAL_INFO.avatarUrl}
                alt=""
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className="w-8 h-8 rounded-xl object-cover object-[50%_20%] ring-1 ring-indigo-500/30 shrink-0"
              />
              <span>{PERSONAL_INFO.fullName}</span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl">
              {viewMode === 'freelance'
                ? 'Freelance AI Engineer & Full-Stack Developer • Website, AI Sự Kiện & Tự Động Hóa'
                : `${PERSONAL_INFO.primaryTitle} • ${PERSONAL_INFO.secondaryTitle}`}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <a
                href={FREELANCE_CONTACT.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-sky-600 dark:text-sky-400 hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Zalo: {PERSONAL_INFO.phone}
              </a>
              <a
                href={FREELANCE_CONTACT.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-indigo-500" />
                {PERSONAL_INFO.phone}
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-500" />
                {PERSONAL_INFO.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                {viewMode === 'freelance'
                  ? FREELANCE_CONTACT.workingArea
                  : PERSONAL_INFO.shortAddress}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end md:self-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Built with Vibe Coding &amp; React + Tailwind v4
            </div>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Lên đầu trang"
              className="p-2.5 rounded-2xl bg-slate-100 hover:bg-indigo-600 hover:text-white dark:bg-slate-900 dark:hover:bg-indigo-600 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
