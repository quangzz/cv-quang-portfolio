import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { DirectContactCard } from './DirectContactCard';
import { QuoteRequestForm } from './QuoteRequestForm';
import { usePortfolio } from '../../context/PortfolioContext';

// Khu vực Liên hệ / Nhận Yêu Cầu Báo Giá gồm thẻ liên hệ trực tiếp và biểu mẫu
export const ContactSection: React.FC = () => {
  const { viewMode } = usePortfolio();

  return (
    <section id="contact" className="py-14 md:py-20">
      <SectionHeader
        badgeText={viewMode === 'freelance' ? 'Nhận Báo Giá & Tư Vấn' : 'Kết Nối Ngay'}
        title={viewMode === 'freelance' ? 'Bắt Đầu' : 'Liên Hệ'}
        highlightText={viewMode === 'freelance' ? 'Dự Án Của Bạn' : 'Hợp Tác'}
        subtitle={
          viewMode === 'freelance'
            ? 'Nhắn Zalo trực tiếp hoặc gửi mô tả ngắn bên dưới — nhận tư vấn kiến trúc và báo giá rõ ràng trong 24 giờ.'
            : 'Sẵn sàng trao đổi cơ hội AI Engineer, Creative Technologist hoặc IT Support tại Hà Nội.'
        }
        badgeVariant="rose"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <DirectContactCard />
        <QuoteRequestForm />
      </div>
    </section>
  );
};
