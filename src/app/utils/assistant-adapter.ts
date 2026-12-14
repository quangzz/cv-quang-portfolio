import type { ChatModelAdapter, ThreadMessage } from '@assistant-ui/react';
import { buildLocalKnowledgeAnswer } from './chatbot-knowledge';

export type AssistantEngineMode = 'detecting' | 'live_llm' | 'local_knowledge';

interface HybridAdapterOptions {
  onModeChange?: (mode: AssistantEngineMode, providerLabel?: string) => void;
  onSuggestedContext?: (ctx: { serviceId?: string; referenceProject?: string }) => void;
}

interface ChatApiSuccess {
  reply: string;
  provider?: string;
}

interface ChatApiError {
  code?: string;
  error?: string;
}

// Trích xuất nội dung chữ thuần từ lịch sử hội thoại của assistant-ui
function extractPlainMessages(messages: readonly ThreadMessage[]) {
  return messages
    .filter((m) => m.role === 'user' || m.role === 'assistant')
    .slice(-10)
    .map((m) => ({
      role: m.role,
      content: m.content
        .filter((part): part is { type: 'text'; text: string } => part.type === 'text')
        .map((part) => part.text)
        .join('\n')
        .trim(),
    }))
    .filter((m) => m.content.length > 0);
}

// Tạo hiệu ứng gõ streaming mượt mà cho câu trả lời và tôn trọng tín hiệu hủy (AbortSignal)
async function* streamTextChunks(
  fullText: string,
  signal: AbortSignal
): AsyncGenerator<string, void> {
  const words = fullText.split(/(\s+)/);
  let accumulated = '';
  const step = Math.max(2, Math.ceil(words.length / 45));

  for (let i = 0; i < words.length; i += step) {
    if (signal.aborted) return;
    accumulated += words.slice(i, i + step).join('');
    yield accumulated;
    await new Promise<void>((resolve) => {
      const id = setTimeout(resolve, 18);
      signal.addEventListener(
        'abort',
        () => {
          clearTimeout(id);
          resolve();
        },
        { once: true }
      );
    });
  }
}

// Khởi tạo ChatModelAdapter chế độ Hybrid: ưu tiên gọi /api/chat (LLM server-side), tự động dùng tri thức cục bộ 0đ khi chưa bật API key
export function createHybridChatAdapter(options: HybridAdapterOptions = {}): ChatModelAdapter {
  let isServerLlmAvailable: boolean | null = null;

  return {
    async *run({ messages, abortSignal }) {
      const plainHistory = extractPlainMessages(messages);
      const lastUserMsg =
        [...plainHistory].reverse().find((m) => m.role === 'user')?.content ?? '';

      const localAnswer = buildLocalKnowledgeAnswer(lastUserMsg);
      options.onSuggestedContext?.({
        serviceId: localAnswer.matchedServiceId,
        referenceProject: localAnswer.referenceProject,
      });

      // Thử kết nối Vercel Serverless Function /api/chat nếu chưa xác định trạng thái không cấu hình
      if (isServerLlmAvailable !== false) {
        try {
          const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({ messages: plainHistory }),
            signal: abortSignal,
          });

          const contentType = response.headers.get('content-type') || '';

          if (response.ok && contentType.includes('application/json')) {
            const data = (await response.json()) as ChatApiSuccess;
            if (typeof data.reply === 'string' && data.reply.trim()) {
              isServerLlmAvailable = true;
              options.onModeChange?.('live_llm', data.provider || 'LLM Live');
              for await (const chunk of streamTextChunks(data.reply.trim(), abortSignal)) {
                yield { content: [{ type: 'text', text: chunk }] };
              }
              return;
            }
          }

          // Nếu endpoint trả HTML (local vite preview) hoặc 404/503 LLM_NOT_CONFIGURED -> chuyển minh bạch sang tri thức cục bộ 0đ
          if (!contentType.includes('application/json') || response.status === 404) {
            isServerLlmAvailable = false;
            options.onModeChange?.('local_knowledge', 'Tri thức Cục bộ (0đ)');
          } else {
            const errBody = (await response.json().catch(() => ({}))) as ChatApiError;
            if (response.status === 503 && errBody.code === 'LLM_NOT_CONFIGURED') {
              isServerLlmAvailable = false;
              options.onModeChange?.('local_knowledge', 'Tri thức Cục bộ (0đ)');
            } else {
              // Không nuốt lỗi hệ thống / giới hạn tần suất (AGENTS.md Mục 4): báo rõ lý do kèm kết quả tra cứu cục bộ
              const notice =
                response.status === 429
                  ? '⚠️ Bạn gửi quá nhanh tới cổng AI trực tuyến (HTTP 429). Dưới đây là thông tin tra cứu nhanh từ kho tri thức cục bộ:\n\n'
                  : `⚠️ Cổng AI trực tuyến đang tạm gián đoạn (HTTP ${response.status}). Dưới đây là thông tin tra cứu nhanh từ kho tri thức cục bộ:\n\n`;
              for await (const chunk of streamTextChunks(notice + localAnswer.text, abortSignal)) {
                yield { content: [{ type: 'text', text: chunk }] };
              }
              return;
            }
          }
        } catch (err) {
          if (abortSignal.aborted) return;
          if (isServerLlmAvailable === true) {
            console.error('Lỗi kết nối cổng AI /api/chat:', err);
            const fallbackNotice =
              '⚠️ Mất kết nối tới cổng AI trực tuyến. Dưới đây là thông tin tra cứu nhanh từ kho tri thức cục bộ:\n\n';
            for await (const chunk of streamTextChunks(
              fallbackNotice + localAnswer.text,
              abortSignal
            )) {
              yield { content: [{ type: 'text', text: chunk }] };
            }
            return;
          }
          isServerLlmAvailable = false;
          options.onModeChange?.('local_knowledge', 'Tri thức Cục bộ (0đ)');
        }
      }

      // Chế độ Tra cứu Tri thức Cục bộ 0đ (streaming mượt, không tốn API key)
      for await (const chunk of streamTextChunks(localAnswer.text, abortSignal)) {
        yield { content: [{ type: 'text', text: chunk }] };
      }
    },
  };
}
