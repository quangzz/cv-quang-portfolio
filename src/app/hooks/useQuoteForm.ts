import { useCallback, useEffect, useReducer } from 'react';
import {
  BUDGET_OPTIONS,
  SERVICE_PACKAGES,
  TIMELINE_OPTIONS,
} from '../utils/freelance-data';
import {
  buildBriefText,
  buildMailtoHref,
  EMAIL_REGEX,
  getConfiguredLeadEndpoint,
  isValidPhone,
  LeadFormPayload,
  submitLeadToEndpoint,
  validateLeadPayload,
} from '../utils/lead-submission';
import { usePortfolio } from '../context/PortfolioContext';

export const CUSTOM_SERVICE_OPTION = 'Tư vấn giải pháp tùy chỉnh / Hợp tác theo tháng';

export const CV_POSITIONS = [
  'AI-Driven Software Engineer / Creative Technologist',
  'Full-Stack Web & Interactive Developer',
  'IT Helpdesk & System Support Specialist',
  'Hợp tác Dự án Sự kiện Tương tác / AI',
];

export const FREELANCE_SERVICE_OPTIONS = [
  ...SERVICE_PACKAGES.map((pkg) => pkg.title),
  CUSTOM_SERVICE_OPTION,
];

export interface QuoteFormValues {
  senderName: string;
  senderPhone: string;
  senderEmail: string;
  selectedService: string;
  selectedPosition: string;
  budgetRange: string;
  timeline: string;
  message: string;
}

interface QuoteFormState {
  values: QuoteFormValues;
  validationError: string;
  systemError: string;
  isSubmitting: boolean;
  submitState: 'idle' | 'sent' | 'ready_to_send';
  preparedBrief: string;
  preparedMailto: string;
}

type QuoteFormAction =
  | { type: 'SET_FIELD'; field: keyof QuoteFormValues; value: string }
  | { type: 'APPLY_PREFILL'; serviceName: string; budgetRange?: string }
  | { type: 'VALIDATION_ERROR'; message: string }
  | { type: 'SUBMIT_START'; brief: string; mailto: string }
  | { type: 'SUBMIT_SENT' }
  | { type: 'SUBMIT_FALLBACK'; systemError: string };

const INITIAL_VALUES: QuoteFormValues = {
  senderName: '',
  senderPhone: '',
  senderEmail: '',
  selectedService: FREELANCE_SERVICE_OPTIONS[0],
  selectedPosition: CV_POSITIONS[0],
  budgetRange: BUDGET_OPTIONS[1],
  timeline: TIMELINE_OPTIONS[1],
  message: '',
};

const INITIAL_STATE: QuoteFormState = {
  values: INITIAL_VALUES,
  validationError: '',
  systemError: '',
  isSubmitting: false,
  submitState: 'idle',
  preparedBrief: '',
  preparedMailto: '',
};

function quoteFormReducer(state: QuoteFormState, action: QuoteFormAction): QuoteFormState {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        values: { ...state.values, [action.field]: action.value },
      };
    case 'APPLY_PREFILL': {
      const nextService = FREELANCE_SERVICE_OPTIONS.includes(action.serviceName)
        ? action.serviceName
        : CUSTOM_SERVICE_OPTION;
      const nextBudget =
        action.budgetRange && BUDGET_OPTIONS.includes(action.budgetRange)
          ? action.budgetRange
          : state.values.budgetRange;
      return {
        ...state,
        values: {
          ...state.values,
          selectedService: nextService,
          budgetRange: nextBudget,
        },
        submitState: 'idle',
        systemError: '',
      };
    }
    case 'VALIDATION_ERROR':
      return {
        ...state,
        validationError: action.message,
        systemError: '',
        submitState: 'idle',
      };
    case 'SUBMIT_START':
      return {
        ...state,
        validationError: '',
        systemError: '',
        submitState: 'idle',
        isSubmitting: true,
        preparedBrief: action.brief,
        preparedMailto: action.mailto,
      };
    case 'SUBMIT_SENT':
      return {
        ...state,
        isSubmitting: false,
        submitState: 'sent',
        values: {
          ...state.values,
          senderName: '',
          senderPhone: '',
          senderEmail: '',
          message: '',
        },
      };
    case 'SUBMIT_FALLBACK':
      return {
        ...state,
        isSubmitting: false,
        systemError: action.systemError,
        submitState: 'ready_to_send',
      };
    default:
      return state;
  }
}

// Custom hook quản lý tập trung state biểu mẫu báo giá bằng useReducer
export function useQuoteForm() {
  const { viewMode, inquiryPrefill, setInquiryPrefill } = usePortfolio();
  const [state, dispatch] = useReducer(quoteFormReducer, INITIAL_STATE);
  const hasWebhookEndpoint = Boolean(getConfiguredLeadEndpoint());

  // Đồng bộ lựa chọn gói dịch vụ & ngân sách; không ghi đè nội dung người dùng đã nhập
  useEffect(() => {
    if (!inquiryPrefill) return;
    dispatch({
      type: 'APPLY_PREFILL',
      serviceName: inquiryPrefill.serviceName,
      budgetRange: inquiryPrefill.budgetRange,
    });
  }, [inquiryPrefill]);

  const setField = useCallback((field: keyof QuoteFormValues, value: string) => {
    dispatch({ type: 'SET_FIELD', field, value });
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const { values } = state;

      const validationMsg = validateLeadPayload({
        mode: viewMode,
        senderName: values.senderName,
        senderPhone: values.senderPhone,
        senderEmail: values.senderEmail,
        message: values.message,
      });

      if (validationMsg) {
        dispatch({ type: 'VALIDATION_ERROR', message: validationMsg });
        return;
      }

      const payload: LeadFormPayload = {
        mode: viewMode,
        senderName: values.senderName,
        senderPhone: values.senderPhone,
        senderEmail: values.senderEmail,
        topic: viewMode === 'freelance' ? values.selectedService : values.selectedPosition,
        budgetRange: viewMode === 'freelance' ? values.budgetRange : undefined,
        timeline: viewMode === 'freelance' ? values.timeline : undefined,
        referenceProject: inquiryPrefill?.referenceProject,
        message: values.message,
      };

      dispatch({
        type: 'SUBMIT_START',
        brief: buildBriefText(payload),
        mailto: buildMailtoHref(payload),
      });

      const result = await submitLeadToEndpoint(payload);

      if (result.status === 'sent') {
        dispatch({ type: 'SUBMIT_SENT' });
        setInquiryPrefill(null);
        return;
      }

      dispatch({
        type: 'SUBMIT_FALLBACK',
        systemError: result.status === 'not_configured' ? '' : result.errorMessage,
      });
    },
    [state, viewMode, inquiryPrefill, setInquiryPrefill]
  );

  const hasValError = Boolean(state.validationError);
  const { senderName, senderPhone, senderEmail, message } = state.values;

  const invalidFields = {
    name: hasValError && !senderName.trim(),
    phone:
      viewMode === 'freelance' &&
      hasValError &&
      (!senderPhone.trim() || !isValidPhone(senderPhone.trim())),
    email:
      hasValError &&
      (viewMode === 'cv'
        ? !senderEmail.trim() || !EMAIL_REGEX.test(senderEmail.trim())
        : Boolean(senderEmail.trim()) && !EMAIL_REGEX.test(senderEmail.trim())),
    message: hasValError && !message.trim(),
  };

  return {
    viewMode,
    inquiryPrefill,
    setInquiryPrefill,
    hasWebhookEndpoint,
    state,
    invalidFields,
    setField,
    handleSubmit,
  };
}
