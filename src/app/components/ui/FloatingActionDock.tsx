import React, { lazy, Suspense, useRef } from 'react';
import { Bot, MessageCircle } from 'lucide-react';
import { FREELANCE_CONTACT } from '../../utils/freelance-data';
import { usePortfolio } from '../../context/PortfolioContext';

const loadAiAssistantPanel = () =>
  import('../features/AiAssistantPanel').then((m) => ({ default: m.AiAssistantPanel }));

const AiAssistantPanel = lazy(loadAiAssistantPanel);

// Cụm nút nổi góc phải dưới: Trợ lý AI (nạp lười assistant-ui) & Chat Zalo nhanh
export const FloatingActionDock: React.FC = () => {
  const { viewMode, isAssistantOpen, openAssistant, closeAssistant } = usePortfolio();
  const launcherRef = useRef<HTMLButtonElement | null>(null);

  const handleClose = () => {
    closeAssistant();
    requestAnimationFrame(() => {
      launcherRef.current?.focus();
    });
  };

  if (isAssistantOpen) {
    return (
      <Suspense
        fallback={
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl bg-indigo-600 text-white text-xs font-bold shadow-xl print:hidden"
          >
            Đang mở Trợ lý AI...
          </div>
        }
      >
        <AiAssistantPanel onClose={handleClose} />
      </Suspense>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 print:hidden">
      <button
        ref={launcherRef}
        type="button"
        onMouseEnter={() => void loadAiAssistantPanel()}
        onFocus={() => void loadAiAssistantPanel()}
        onClick={openAssistant}
        aria-label="Mở Trợ lý AI tư vấn báo giá (assistant-ui)"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm shadow-xl shadow-violet-600/30 transition-transform hover:scale-105 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2"
      >
        <span className="relative flex items-center justify-center">
          <Bot className="w-5 h-5 shrink-0" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-violet-600 animate-pulse motion-reduce:animate-none" />
        </span>
        <span className="hidden sm:inline">Hỏi Trợ lý AI</span>
      </button>

      {viewMode === 'freelance' && (
        <a
          href={FREELANCE_CONTACT.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nhắn Zalo tư vấn và báo giá nhanh"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-bold text-xs sm:text-sm shadow-xl shadow-sky-600/30 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
        >
          <MessageCircle className="w-5 h-5 shrink-0" />
          <span className="hidden sm:inline">Chat Zalo Ngay</span>
        </a>
      )}
    </div>
  );
};
