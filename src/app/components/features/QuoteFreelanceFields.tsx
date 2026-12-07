import React from 'react';
import { BUDGET_OPTIONS, TIMELINE_OPTIONS } from '../../utils/freelance-data';

interface QuoteFreelanceFieldsProps {
  serviceOptions: string[];
  selectedService: string;
  onServiceChange: (value: string) => void;
  senderEmail: string;
  onEmailChange: (value: string) => void;
  isEmailInvalid: boolean;
  budgetRange: string;
  onBudgetChange: (value: string) => void;
  timeline: string;
  onTimelineChange: (value: string) => void;
  inputClass: string;
  labelClass: string;
}

// Nhóm trường tùy chọn dành riêng cho form yêu cầu báo giá Freelance
export const QuoteFreelanceFields: React.FC<QuoteFreelanceFieldsProps> = ({
  serviceOptions,
  selectedService,
  onServiceChange,
  senderEmail,
  onEmailChange,
  isEmailInvalid,
  budgetRange,
  onBudgetChange,
  timeline,
  onTimelineChange,
  inputClass,
  labelClass,
}) => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="selectedService" className={labelClass}>
            Gói dịch vụ quan tâm
          </label>
          <select
            id="selectedService"
            value={selectedService}
            onChange={(e) => onServiceChange(e.target.value)}
            className={inputClass}
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="senderEmailOptional" className={labelClass}>
            Email (tùy chọn)
          </label>
          <input
            id="senderEmailOptional"
            type="email"
            value={senderEmail}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="Nhận file báo giá qua email"
            aria-invalid={isEmailInvalid || undefined}
            aria-describedby={isEmailInvalid ? 'contact-form-error' : undefined}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="budgetRange" className={labelClass}>
            Ngân sách dự kiến
          </label>
          <select
            id="budgetRange"
            value={budgetRange}
            onChange={(e) => onBudgetChange(e.target.value)}
            className={inputClass}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="timeline" className={labelClass}>
            Thời gian mong muốn
          </label>
          <select
            id="timeline"
            value={timeline}
            onChange={(e) => onTimelineChange(e.target.value)}
            className={inputClass}
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>
    </>
  );
};
