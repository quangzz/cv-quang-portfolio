import React, { useEffect, useMemo, useState } from 'react';
import {
  ActionBarPrimitive,
  AssistantRuntimeProvider,
  ComposerPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
  useLocalRuntime,
} from '@assistant-ui/react';
import {
  Bot,
  Send,
  Square,
  X,
  Copy,
  Check,
  Sparkles,
  MessageCircle,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { AssistantMessageText } from './AssistantMessageText';
import { CHATBOT_SUGGESTIONS } from '../../utils/chatbot-knowledge';
import {
  AssistantEngineMode,
  createHybridChatAdapter,
} from '../../utils/assistant-adapter';
import { FREELANCE_CONTACT, SERVICE_PACKAGES } from '../../utils/freelance-data';
import { PERSONAL_INFO } from '../../utils/portfolio-data';
import { usePortfolio } from '../../context/PortfolioContext';

interface AiAssistantPanelProps {
  onClose: () => void;
}

// Tin nhắn người dùng trong luồng hội thoại assistant-ui
const UserMessage: React.FC = () => (
  <MessagePrimitive.Root className="flex justify-end">
    <div className="max-w-[85%] rounded-2xl rounded-br-md px-3.5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs sm:text-[13px] leading-relaxed shadow-xs">
      <MessagePrimitive.Parts />
    </div>
  </MessagePrimitive.Root>
);

// Tin nhắn trả lời từ Trợ lý AI kèm nút sao chép chuẩn ActionBarPrimitive
const AssistantMessage: React.FC = () => (
  <MessagePrimitive.Root className="flex items-start gap-2 group">
    <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
      <Bot className="w-4 h-4" />
    </div>
    <div className="min-w-0 flex-1 space-y-1">
      <div className="rounded-2xl rounded-tl-md px-3.5 py-2.5 bg-slate-100/95 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/80">
        <MessagePrimitive.Parts components={{ Text: AssistantMessageText }} />
      </div>
      <ActionBarPrimitive.Root
        hideWhenRunning
        autohide="not-last"
        className="flex items-center gap-1 pl-1"
      >
        <ActionBarPrimitive.Copy
          aria-label="Sao chép câu trả lời"
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <MessagePrimitive.If copied>
            <Check className="w-3 h-3 text-emerald-500" />
            <span>Đã chép</span>
          </MessagePrimitive.If>
          <MessagePrimitive.If copied={false}>
            <Copy className="w-3 h-3" />
            <span>Sao chép</span>
          </MessagePrimitive.If>
        </ActionBarPrimitive.Copy>
      </ActionBarPrimitive.Root>
    </div>
  </MessagePrimitive.Root>
);

// Khung Trợ lý AI tư vấn Freelance xây dựng trên thư viện mã nguồn mở @assistant-ui/react
export const AiAssistantPanel: React.FC<AiAssistantPanelProps> = ({ onClose }) => {
  const { requestQuote } = usePortfolio();
  const [engineMode, setEngineMode] = useState<AssistantEngineMode>('detecting');
  const [providerLabel, setProviderLabel] = useState('Chế độ Hybrid (0đ / LLM)');
  const [suggestedServiceId, setSuggestedServiceId] = useState<string | undefined>(undefined);
  const [suggestedProject, setSuggestedProject] = useState<string | undefined>(undefined);

  // Đóng hộp thoại bằng phím Escape theo chuẩn Accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const adapter = useMemo(
    () =>
      createHybridChatAdapter({
        onModeChange: (mode, label) => {
          setEngineMode(mode);
          if (label) setProviderLabel(label);
        },
        onSuggestedContext: ({ serviceId, referenceProject }) => {
          if (serviceId) setSuggestedServiceId(serviceId);
          if (referenceProject) setSuggestedProject(referenceProject);
        },
      }),
    []
  );

  const runtime = useLocalRuntime(adapter);

  const handleOpenQuote = () => {
    const matchedPkg = SERVICE_PACKAGES.find((p) => p.id === suggestedServiceId);
    onClose();
    requestQuote(
      matchedPkg
        ? {
            serviceId: matchedPkg.id,
            serviceName: matchedPkg.title,
            referenceProject: suggestedProject,
            budgetRange: matchedPkg.suggestedBudget,
          }
        : {
            serviceName: 'Tư vấn giải pháp tùy chỉnh / Hợp tác theo tháng',
            referenceProject: suggestedProject,
            budgetRange: 'Chưa xác định / Cần tư vấn',
          }
    );
  };

  return (
    <div
      role="dialog"
      aria-label="Trợ lý AI tư vấn dịch vụ Phạm Phúc Quang"
      className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[min(600px,calc(100vh-5rem))] rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/90 shadow-2xl shadow-indigo-950/25 flex flex-col overflow-hidden print:hidden"
    >
      {/* Thanh tiêu đề Trợ lý AI */}
      <div className="px-4 py-3.5 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 text-white flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={PERSONAL_INFO.avatarUrl}
            alt=""
            width={36}
            height={36}
            className="w-9 h-9 rounded-xl object-cover object-[50%_20%] ring-2 ring-white/40 shrink-0"
          />
          <div className="min-w-0">
            <div className="text-sm font-extrabold truncate">Trợ lý AI • Phạm Phúc Quang</div>
            <div className="flex items-center gap-1.5 text-[11px] text-indigo-100">
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  engineMode === 'live_llm' ? 'bg-emerald-300' : 'bg-amber-300'
                }`}
              />
              <span className="truncate">{providerLabel}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng Trợ lý AI"
          className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Khu vực hội thoại chính dùng primitives của @assistant-ui/react */}
      <AssistantRuntimeProvider runtime={runtime}>
        <ThreadPrimitive.Root className="flex-1 flex flex-col min-h-0">
          <ThreadPrimitive.Viewport className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
            <ThreadPrimitive.Empty>
              <div className="space-y-3.5">
                <div className="p-3.5 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-800/70 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  <div className="flex items-center gap-1.5 font-extrabold text-indigo-700 dark:text-indigo-300 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Hỏi nhanh về bảng giá, dự án &amp; công nghệ</span>
                  </div>
                  Chọn nhanh 1 câu hỏi gợi ý bên dưới hoặc gõ nhu cầu của bạn (VD: làm Landing Page, AI Photobooth, Chatbot RAG, dùng thử OmniOps).
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {CHATBOT_SUGGESTIONS.map((item) => (
                    <ThreadPrimitive.Suggestion
                      key={item.label}
                      prompt={item.prompt}
                      send
                      className="w-full text-left px-3.5 py-2.5 rounded-2xl bg-slate-50 hover:bg-indigo-50 dark:bg-slate-800/70 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 hover:border-indigo-400 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    </ThreadPrimitive.Suggestion>
                  ))}
                </div>
              </div>
            </ThreadPrimitive.Empty>

            <ThreadPrimitive.Messages
              components={{
                UserMessage,
                AssistantMessage,
              }}
            />
          </ThreadPrimitive.Viewport>

          {/* Thanh chuyển đổi chốt đơn & nguồn mã nguồn mở */}
          <div className="px-3.5 py-2 border-t border-slate-200/70 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleOpenQuote}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors cursor-pointer"
              >
                <span>Nhận báo giá ngay</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <a
                href={FREELANCE_CONTACT.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold transition-colors"
              >
                <MessageCircle className="w-3 h-3" />
                <span>Zalo</span>
              </a>
            </div>

            <a
              href="https://github.com/assistant-ui/assistant-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 font-mono transition-colors"
            >
              <span>assistant-ui</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>

          {/* Ô nhập câu hỏi ComposerPrimitive */}
          <ComposerPrimitive.Root className="p-3 border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-end gap-2">
            <ComposerPrimitive.Input
              rows={1}
              autoFocus
              maxLength={800}
              placeholder="Hỏi về bảng giá, dự án AI, quy trình..."
              aria-label="Nhập câu hỏi cho Trợ lý AI"
              className="flex-1 resize-none max-h-24 px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
            />

            <ThreadPrimitive.If running={false}>
              <ComposerPrimitive.Send
                aria-label="Gửi câu hỏi"
                className="p-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 disabled:opacity-40 text-white shadow-sm transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Send className="w-4 h-4" />
              </ComposerPrimitive.Send>
            </ThreadPrimitive.If>

            <ThreadPrimitive.If running>
              <ComposerPrimitive.Cancel
                aria-label="Dừng trả lời"
                className="p-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-all cursor-pointer shrink-0"
              >
                <Square className="w-4 h-4 fill-current" />
              </ComposerPrimitive.Cancel>
            </ThreadPrimitive.If>
          </ComposerPrimitive.Root>
        </ThreadPrimitive.Root>
      </AssistantRuntimeProvider>
    </div>
  );
};
