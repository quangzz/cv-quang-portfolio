import React from 'react';
import { BUDGET_OPTIONS, TIMELINE_OPTIONS } from '../../utils/freelance-data';
import { FREELANCE_SERVICE_OPTIONS, QuoteFormValues } from '../../hooks/useQuoteForm';

interface QuoteFreelanceFieldsProps {
  values: QuoteFormValues;
  onFieldChange: (field: keyof QuoteFormValues, value: string) => void;
  isEmailInvalid: boolean;
  inputClass: string;
  labelClass: string;
}

// Nhóm trường tùy chọn dành riêng cho form yêu cầu báo giá Freelance (5 props tinh gọn)
export const QuoteFreelanceFields: React.FC<QuoteFreelanceFieldsProps> = ({
  values,
  onFieldChange,
  isEmailInvalid,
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
            value={values.selectedService}
            onChange={(e) => onFieldChange('selectedService', e.target.value)}
            className={inputClass}
          >
            {FREELANCE_SERVICE_OPTIONS.map((opt) => (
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
            value={values.senderEmail}
            onChange={(e) => onFieldChange('senderEmail', e.target.value)}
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
            value={values.budgetRange}
            onChange={(e) => onFieldChange('budgetRange', e.target.value)}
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
            value={values.timeline}
            onChange={(e) => onFieldChange('timeline', e.target.value)}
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
