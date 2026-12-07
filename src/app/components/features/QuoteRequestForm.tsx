import React, { useEffect, useState } from 'react';
import { Send, X, Loader2, Sparkles } from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { BriefStatusBanner } from './BriefStatusBanner';
import { QuoteFreelanceFields } from './QuoteFreelanceFields';
import { PERSONAL_INFO } from '../../utils/portfolio-data';
import {
  BUDGET_OPTIONS,
  SERVICE_PACKAGES,
  TIMELINE_OPTIONS,
} from '../../utils/freelance-data';
import {
  buildBriefText,
  buildMailtoHref,
  EMAIL_REGEX,
  getConfiguredLeadEndpoint,
  isValidPhone,
  LeadFormPayload,
  submitLeadToEndpoint,
  validateLeadPayload,
} from '../../utils/lead-submission';
import { usePortfolio } from '../../context/PortfolioContext';

const CUSTOM_SERVICE_OPTION = 'Tư vấn giải pháp tùy chỉnh / Hợp tác theo tháng';
const CV_POSITIONS = [
  'AI-Driven Software Engineer / Creative Technologist',
  'Full-Stack Web & Interactive Developer',
  'IT Helpdesk & System Support Specialist',
  'Hợp tác Dự án Sự kiện Tương tác / AI',
];
const FREELANCE_SERVICE_OPTIONS = [
  ...SERVICE_PACKAGES.map((pkg) => pkg.title),
  CUSTOM_SERVICE_OPTION,
];
const INPUT_CLASS =
  'w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500';
const LABEL_CLASS =
  'block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5';

// Biểu mẫu gửi yêu cầu báo giá dự án (hỗ trợ Webhook/Formspree thật và fallback Brief -> Zalo/Email)
export const QuoteRequestForm: React.FC = () => {
  const { viewMode, inquiryPrefill, setInquiryPrefill } = usePortfolio();
  const hasWebhookEndpoint = Boolean(getConfiguredLeadEndpoint());

  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [selectedService, setSelectedService] = useState(FREELANCE_SERVICE_OPTIONS[0]);
  const [selectedPosition, setSelectedPosition] = useState(CV_POSITIONS[0]);
  const [budgetRange, setBudgetRange] = useState(BUDGET_OPTIONS[1]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [message, setMessage] = useState('');

  const [validationError, setValidationError] = useState('');
  const [systemError, setSystemError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'sent' | 'ready_to_send'>('idle');
  const [preparedBrief, setPreparedBrief] = useState('');
  const [preparedMailto, setPreparedMailto] = useState('');

  // Đồng bộ lựa chọn dịch vụ & ngân sách khi người dùng bấm CTA; không ghi đè nội dung đã nhập
  useEffect(() => {
    if (!inquiryPrefill) return;
    setSelectedService(
      FREELANCE_SERVICE_OPTIONS.includes(inquiryPrefill.serviceName)
        ? inquiryPrefill.serviceName
        : CUSTOM_SERVICE_OPTION
    );
    if (inquiryPrefill.budgetRange && BUDGET_OPTIONS.includes(inquiryPrefill.budgetRange)) {
      setBudgetRange(inquiryPrefill.budgetRange);
    }
    setSubmitState('idle');
    setSystemError('');
  }, [inquiryPrefill]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    setSystemError('');
    setSubmitState('idle');

    const validationMsg = validateLeadPayload({
      mode: viewMode,
      senderName,
      senderPhone,
      senderEmail,
      message,
    });
    if (validationMsg) {
      setValidationError(validationMsg);
      return;
    }

    const payload: LeadFormPayload = {
      mode: viewMode,
      senderName,
      senderPhone,
      senderEmail,
      topic: viewMode === 'freelance' ? selectedService : selectedPosition,
      budgetRange: viewMode === 'freelance' ? budgetRange : undefined,
      timeline: viewMode === 'freelance' ? timeline : undefined,
      referenceProject: inquiryPrefill?.referenceProject,
      message,
    };

    setPreparedBrief(buildBriefText(payload));
    setPreparedMailto(buildMailtoHref(payload));
    setIsSubmitting(true);
    const result = await submitLeadToEndpoint(payload);
    setIsSubmitting(false);

    if (result.status === 'sent') {
      setSubmitState('sent');
      setSenderName('');
      setSenderPhone('');
      setSenderEmail('');
      setMessage('');
      setInquiryPrefill(null);
      return;
    }

    if (result.status !== 'not_configured') {
      setSystemError(result.errorMessage);
    }
    setSubmitState('ready_to_send');
  };

  const hasValError = Boolean(validationError);
  const isNameInvalid = hasValError && !senderName.trim();
  const isPhoneInvalid =
    viewMode === 'freelance' &&
    hasValError &&
    (!senderPhone.trim() || !isValidPhone(senderPhone.trim()));
  const isEmailInvalid =
    hasValError &&
    (viewMode === 'cv'
      ? !senderEmail.trim() || !EMAIL_REGEX.test(senderEmail.trim())
      : Boolean(senderEmail.trim()) && !EMAIL_REGEX.test(senderEmail.trim()));
  const isMessageInvalid = hasValError && !message.trim();

  return (
    <BentoCard className="lg:col-span-7 p-6 sm:p-8">
      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1.5">
        {viewMode === 'freelance'
          ? 'Gửi Yêu Cầu Báo Giá Dự Án'
          : `Gửi Lời Nhắn Cho ${PERSONAL_INFO.fullName}`}
      </h3>
      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-5">
        {hasWebhookEndpoint
          ? 'Điền nhanh nhu cầu bên dưới — yêu cầu sẽ được gửi trực tiếp tới Quang không cần mở ứng dụng Email.'
          : 'Điền nhanh nhu cầu bên dưới để tạo bản tóm tắt Brief chuẩn, sẵn sàng gửi ngay qua Zalo hoặc Email trong 1 chạm.'}
      </p>

      {viewMode === 'freelance' && inquiryPrefill && (
        <div className="mb-4 p-3 rounded-2xl bg-indigo-50/90 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800/80 flex items-start justify-between gap-2.5 text-xs">
          <div className="flex items-start gap-2 text-indigo-800 dark:text-indigo-200">
            <Sparkles className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Đang hỏi báo giá: </span>
              <span>{inquiryPrefill.serviceName}</span>
              {inquiryPrefill.referenceProject && (
                <div className="mt-0.5 text-indigo-700 dark:text-indigo-300">
                  Tham chiếu dự án: <strong>{inquiryPrefill.referenceProject}</strong>
                </div>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setInquiryPrefill(null)}
            aria-label="Xóa tham chiếu đã chọn"
            className="p-1 rounded-lg text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900 cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <BriefStatusBanner
          validationError={validationError}
          systemError={systemError}
          submitState={submitState}
          preparedBrief={preparedBrief}
          preparedMailto={preparedMailto}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="senderName" className={LABEL_CLASS}>Họ tên / Công ty *</label>
            <input
              id="senderName"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder={viewMode === 'freelance' ? 'VD: Minh Anh - Agency ABC' : 'VD: Nguyễn Văn A - HR TechCorp'}
              aria-invalid={isNameInvalid || undefined}
              aria-describedby={isNameInvalid ? 'contact-form-error' : undefined}
              className={INPUT_CLASS}
            />
          </div>

          {viewMode === 'freelance' ? (
            <div>
              <label htmlFor="senderPhone" className={LABEL_CLASS}>Số điện thoại / Zalo *</label>
              <input
                id="senderPhone"
                type="tel"
                value={senderPhone}
                onChange={(e) => setSenderPhone(e.target.value)}
                placeholder="VD: 09xx xxx xxx"
                aria-invalid={isPhoneInvalid || undefined}
                aria-describedby={isPhoneInvalid ? 'contact-form-error' : undefined}
                className={INPUT_CLASS}
              />
            </div>
          ) : (
            <div>
              <label htmlFor="senderEmail" className={LABEL_CLASS}>Email liên hệ *</label>
              <input
                id="senderEmail"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="hr@company.com"
                aria-invalid={isEmailInvalid || undefined}
                aria-describedby={isEmailInvalid ? 'contact-form-error' : undefined}
                className={INPUT_CLASS}
              />
            </div>
          )}
        </div>

        {viewMode === 'freelance' ? (
          <QuoteFreelanceFields
            serviceOptions={FREELANCE_SERVICE_OPTIONS}
            selectedService={selectedService}
            onServiceChange={setSelectedService}
            senderEmail={senderEmail}
            onEmailChange={setSenderEmail}
            isEmailInvalid={isEmailInvalid}
            budgetRange={budgetRange}
            onBudgetChange={setBudgetRange}
            timeline={timeline}
            onTimelineChange={setTimeline}
            inputClass={INPUT_CLASS}
            labelClass={LABEL_CLASS}
          />
        ) : (
          <div>
            <label htmlFor="selectedPosition" className={LABEL_CLASS}>Vị trí / Lĩnh vực hợp tác</label>
            <select id="selectedPosition" value={selectedPosition} onChange={(e) => setSelectedPosition(e.target.value)} className={INPUT_CLASS}>
              {CV_POSITIONS.map((pos) => <option key={pos} value={pos}>{pos}</option>)}
            </select>
          </div>
        )}

        <div>
          <label htmlFor="message" className={LABEL_CLASS}>
            {viewMode === 'freelance' ? 'Mô tả nhanh nhu cầu dự án *' : 'Nội dung tin nhắn *'}
          </label>
          <textarea
            id="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              viewMode === 'freelance'
                ? 'VD: Cần làm Landing Page bán khóa học + form đổ Google Sheets, hoặc Photobooth AI cho sự kiện 500 khách...'
                : 'Nhập lời nhắn, lịch hẹn phỏng vấn hoặc yêu cầu hợp tác...'
            }
            aria-invalid={isMessageInvalid || undefined}
            aria-describedby={isMessageInvalid ? 'contact-form-error' : undefined}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 disabled:opacity-60 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Đang gửi yêu cầu...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>
                  {hasWebhookEndpoint
                    ? 'Gửi Yêu Cầu Báo Giá'
                    : viewMode === 'freelance'
                      ? 'Tạo Brief & Gửi Báo Giá'
                      : 'Tạo Nội Dung Liên Hệ'}
                </span>
              </>
            )}
          </button>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {hasWebhookEndpoint
              ? 'Thông tin của bạn được bảo mật và chỉ dùng để tư vấn báo giá.'
              : 'Sau khi bấm, bạn có thể sao chép Brief gửi thẳng qua Zalo hoặc mở ứng dụng Email có sẵn nội dung.'}
          </p>
        </div>
      </form>
    </BentoCard>
  );
};
