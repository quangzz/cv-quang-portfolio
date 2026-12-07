import React from 'react';
import { MessageCircle } from 'lucide-react';
import { FREELANCE_CONTACT } from '../../utils/freelance-data';

// Nút nổi mở nhanh Zalo góc phải dưới màn hình dành cho khách cần hỏi báo giá ngay
export const FloatingZaloButton: React.FC = () => {
  return (
    <a
      href={FREELANCE_CONTACT.zaloUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nhắn Zalo tư vấn và báo giá nhanh"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-bold text-xs sm:text-sm shadow-xl shadow-sky-600/30 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 print:hidden"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline">Chat Zalo Ngay</span>
    </a>
  );
};
