import React from 'react';
import type { TextMessagePartProps } from '@assistant-ui/react';

// Phân tách dòng chữ an toàn (không dùng dangerouslySetInnerHTML - chuẩn CWE-79) để hiển thị in đậm, in nghiêng, code và liên kết
function renderInlineTokens(line: string, lineIndex: number): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|https:\/\/[^\s)]+)/g;
  const parts = line.split(tokenRegex);

  return parts.map((part, idx) => {
    const key = `${lineIndex}-${idx}`;
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={key} className="font-bold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={key} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={key}
          className="px-1.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-slate-700/80 font-mono text-[11px] text-indigo-700 dark:text-indigo-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('https://')) {
      return (
        <a
          key={key}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700 break-all"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

// Component hiển thị nội dung tin nhắn streaming cho assistant-ui MessagePrimitive.Parts
export const AssistantMessageText: React.FC<TextMessagePartProps> = ({ text }) => {
  const lines = text.split('\n');

  return (
    <div className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed break-words">
      {lines.map((line, idx) => {
        if (!line.trim()) {
          return <div key={idx} className="h-1" aria-hidden="true" />;
        }
        return <p key={idx}>{renderInlineTokens(line, idx)}</p>;
      })}
    </div>
  );
};
