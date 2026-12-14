import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from 'react';
import { flushSync } from 'react-dom';
import { RoleMode, ServiceInquiryPrefill, ViewMode } from '../types/portfolio';
import { preloadCvSections } from '../utils/cv-sections-loader';

interface PortfolioContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  roleMode: RoleMode;
  setRoleMode: (mode: RoleMode) => void;
  inquiryPrefill: ServiceInquiryPrefill | null;
  setInquiryPrefill: (prefill: ServiceInquiryPrefill | null) => void;
  requestQuote: (prefill: ServiceInquiryPrefill) => void;
  printCvPdf: () => Promise<void>;
  isAssistantOpen: boolean;
  openAssistant: () => void;
  closeAssistant: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | undefined>(undefined);

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch (err) {
    console.warn('Không thể lưu vào localStorage:', err);
  }
}

// Provider quản lý giao diện Sáng/Tối, chế độ Freelance/CV và ngữ cảnh yêu cầu báo giá
export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = safeGet('quang_portfolio_theme');
      if (savedTheme === 'dark' || savedTheme === 'light') {
        return savedTheme;
      }
    }
    return 'light';
  });

  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    if (typeof window !== 'undefined') {
      const savedMode = safeGet('quang_portfolio_view_mode');
      if (savedMode === 'freelance' || savedMode === 'cv') {
        return savedMode;
      }
    }
    return 'freelance';
  });

  const [roleMode, setRoleMode] = useState<RoleMode>('all');
  const [inquiryPrefill, setInquiryPrefill] = useState<ServiceInquiryPrefill | null>(null);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const restoreViewAfterPrintRef = useRef<ViewMode | null>(null);

  const openAssistant = useCallback(() => setIsAssistantOpen(true), []);
  const closeAssistant = useCallback(() => setIsAssistantOpen(false), []);

  // Auto-wipe các khóa token nhạy cảm cũ trong localStorage theo chuẩn CWE-522 (frontend-security-audit)
  useEffect(() => {
    const sensitiveKeys = ['token', 'accessToken', 'jwt', 'auth'];
    sensitiveKeys.forEach((key) => {
      if (safeGet(key)) {
        try {
          localStorage.removeItem(key);
        } catch (err) {
          console.warn('Không thể xóa khóa nhạy cảm khỏi localStorage:', err);
        }
      }
    });
  }, []);

  // Đồng bộ class 'dark' lên thẻ html và lưu tùy chọn giao diện
  useEffect(() => {
    const rootElement = document.documentElement;
    if (theme === 'dark') {
      rootElement.classList.add('dark');
    } else {
      rootElement.classList.remove('dark');
    }
    safeSet('quang_portfolio_theme', theme);
  }, [theme]);

  const setViewMode = useCallback((mode: ViewMode) => {
    setViewModeState(mode);
    safeSet('quang_portfolio_view_mode', mode);
  }, []);

  // Chuyển sang giao diện sáng khi in PDF và khôi phục lại trạng thái sau khi in
  useEffect(() => {
    const handleBeforePrint = () => {
      document.documentElement.classList.remove('dark');
    };
    const handleAfterPrint = () => {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      if (restoreViewAfterPrintRef.current) {
        const prevMode = restoreViewAfterPrintRef.current;
        restoreViewAfterPrintRef.current = null;
        setViewModeState(prevMode);
      }
    };

    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  // Chọn nhanh gói dịch vụ hoặc dự án tham chiếu rồi cuộn mượt tới biểu mẫu báo giá
  const requestQuote = useCallback((prefill: ServiceInquiryPrefill) => {
    setInquiryPrefill(prefill);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Tải trước các phân khu CV rồi chuyển chế độ và mở hộp thoại in PDF
  const printCvPdf = useCallback(async () => {
    try {
      await preloadCvSections();
    } catch (err) {
      console.error('Không thể tải trước phân khu CV để in:', err);
    }
    if (viewMode !== 'cv') {
      restoreViewAfterPrintRef.current = viewMode;
      flushSync(() => {
        setViewModeState('cv');
      });
    }
    window.print();
  }, [viewMode]);

  const contextValue = useMemo(
    () => ({
      theme,
      toggleTheme,
      viewMode,
      setViewMode,
      roleMode,
      setRoleMode,
      inquiryPrefill,
      setInquiryPrefill,
      requestQuote,
      printCvPdf,
      isAssistantOpen,
      openAssistant,
      closeAssistant,
    }),
    [
      theme,
      toggleTheme,
      viewMode,
      setViewMode,
      roleMode,
      inquiryPrefill,
      requestQuote,
      printCvPdf,
      isAssistantOpen,
      openAssistant,
      closeAssistant,
    ]
  );

  return <PortfolioContext.Provider value={contextValue}>{children}</PortfolioContext.Provider>;
};

// Custom hook truy cập trạng thái PortfolioContext
export function usePortfolio(): PortfolioContextValue {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio phải được sử dụng bên trong PortfolioProvider');
  }
  return context;
}
