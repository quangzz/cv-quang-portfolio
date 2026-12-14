import { useCallback, useEffect, useRef, useState } from 'react';

// Custom hook sao chép văn bản dùng chung kèm trạng thái phản hồi và tự dọn timer
export function useClipboard<T extends string = string>(resetDelayMs = 2000) {
  const [copiedKey, setCopiedKey] = useState<T | null>(null);
  const [copyErrorKey, setCopyErrorKey] = useState<T | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyText = useCallback(
    async (text: string, key: T) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      try {
        if (!navigator.clipboard?.writeText) {
          throw new Error('Clipboard API unavailable');
        }
        await navigator.clipboard.writeText(text);
        setCopyErrorKey(null);
        setCopiedKey(key);
      } catch {
        setCopiedKey(null);
        setCopyErrorKey(key);
      }
      timerRef.current = setTimeout(() => {
        setCopiedKey(null);
        setCopyErrorKey(null);
      }, resetDelayMs);
    },
    [resetDelayMs]
  );

  return { copiedKey, copyErrorKey, copyText };
}
