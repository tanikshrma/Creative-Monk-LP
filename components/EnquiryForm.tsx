'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_INDUSTRY_OPTIONS,
  CONTACT_INFO,
  MONTHLY_BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  STARTING_TIMELINE_OPTIONS,
  type ServiceOption,
} from '@/lib/agency-data';

export interface SubmissionSuccess {
  referenceId: string;
  fullName: string;
  businessIndustry: string;
  services: string[];
  monthlyBudget: string;
  startingTimeline: string;
}

interface EnquiryFormProps {
  selectedServices?: string[];
  onServicesChange?: (services: string[]) => void;
  submitted: SubmissionSuccess | null;
  onSubmittedChange: (result: SubmissionSuccess | null) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  company: string;
  otherIndustry: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  businessIndustry?: string;
  otherIndustry?: string;
  services?: string;
  monthlyBudget?: string;
  startingTimeline?: string;
  general?: string;
}

type DropdownKey = 'industry' | 'services' | 'budget' | 'timeline';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EnquiryForm({
  selectedServices: propSelectedServices,
  onServicesChange,
  submitted,
  onSubmittedChange,
  nameInputRef,
}: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    company: '',
    otherIndustry: '',
  });
  const [businessIndustry, setBusinessIndustry] = useState<string>('');
  const [localServices, setLocalServices] = useState<string[]>([]);
  const [monthlyBudget, setMonthlyBudget] = useState<string>('');
  const [startingTimeline, setStartingTimeline] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Single active dropdown state so menus never overlap
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);

  const selectedServices = propSelectedServices ?? localServices;

  const updateSelectedServices = (updater: (prev: string[]) => string[]) => {
    const next = updater(selectedServices);
    if (onServicesChange) {
      onServicesChange(next);
    } else {
      setLocalServices(next);
    }
  };

  const industryContainerRef = useRef<HTMLDivElement | null>(null);
  const industryTriggerRef = useRef<HTMLButtonElement | null>(null);
  const servicesContainerRef = useRef<HTMLDivElement | null>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement | null>(null);
  const budgetContainerRef = useRef<HTMLDivElement | null>(null);
  const budgetTriggerRef = useRef<HTMLButtonElement | null>(null);
  const timelineContainerRef = useRef<HTMLDivElement | null>(null);
  const timelineTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!openDropdown) return;

    const getRefs = (key: DropdownKey) => {
      switch (key) {
        case 'industry':
          return { container: industryContainerRef, trigger: industryTriggerRef };
        case 'services':
          return { container: servicesContainerRef, trigger: servicesTriggerRef };
        case 'budget':
          return { container: budgetContainerRef, trigger: budgetTriggerRef };
        case 'timeline':
          return { container: timelineContainerRef, trigger: timelineTriggerRef };
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const { container } = getRefs(openDropdown);
      if (container.current && !container.current.contains(target)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const { trigger } = getRefs(openDropdown);
        setOpenDropdown(null);
        trigger.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  const validate = (
    data: FormValues,
    industry: string,
    services: string[],
    budget: string,
    timeline: string
  ): FormErrors => {
    const nextErrors: FormErrors = {};

    if (data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter your full name.';
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    const phoneDigits = (data.phone.match(/\d/g) || []).length;
    if (phoneDigits < 7 || phoneDigits > 15) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (!industry) {
      nextErrors.businessIndustry = 'Select your business industry.';
    } else if (industry === 'Other' && data.otherIndustry.trim().length < 2) {
      nextErrors.otherIndustry = 'Please specify your business type.';
    }
    if (services.length === 0) {
      nextErrors.services = 'Select at least one service.';
    }
    if (!budget) {
      nextErrors.monthlyBudget = 'Select your monthly budget.';
    }
    if (!timeline) {
      nextErrors.startingTimeline = 'Select your starting timeline.';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined, general: undefined }));
    }
  };

  const handleIndustrySelect = (industry: string) => {
    setBusinessIndustry(industry);
    setOpenDropdown(null);
    setErrors((prev) => ({
      ...prev,
      businessIndustry: undefined,
      otherIndustry: industry === 'Other' ? prev.otherIndustry : undefined,
      general: undefined,
    }));
    industryTriggerRef.current?.focus();
  };

  const handleServiceToggle = (service: ServiceOption) => {
    updateSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined, general: undefined }));
    }
  };

  const handleBudgetSelect = (budget: string) => {
    setMonthlyBudget(budget);
    setOpenDropdown(null);
    if (errors.monthlyBudget) {
      setErrors((prev) => ({
        ...prev,
        monthlyBudget: undefined,
        general: undefined,
      }));
    }
    budgetTriggerRef.current?.focus();
  };

  const handleTimelineSelect = (timeline: string) => {
    setStartingTimeline(timeline);
    setOpenDropdown(null);
    if (errors.startingTimeline) {
      setErrors((prev) => ({
        ...prev,
        startingTimeline: undefined,
        general: undefined,
      }));
    }
    timelineTriggerRef.current?.focus();
  };

  const toggleDropdown = (
    key: DropdownKey,
    options: readonly string[],
    currentValue: string | string[]
  ) => {
    if (openDropdown === key) {
      setOpenDropdown(null);
      return;
    }
    const activeIdx = Array.isArray(currentValue)
      ? options.findIndex((item) => currentValue.includes(item))
      : options.findIndex((item) => item === currentValue);
    setHighlightedIndex(activeIdx >= 0 ? activeIdx : 0);
    setOpenDropdown(key);
  };

  const handleDropdownKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    key: DropdownKey,
    options: readonly string[],
    currentValue: string | string[],
    onSelect: (option: string) => void
  ) => {
    const isOpen = openDropdown === key;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        const activeIdx = Array.isArray(currentValue)
          ? options.findIndex((item) => currentValue.includes(item))
          : options.findIndex((item) => item === currentValue);
        setHighlightedIndex(activeIdx >= 0 ? activeIdx : 0);
        setOpenDropdown(key);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        const activeIdx = Array.isArray(currentValue)
          ? options.findIndex((item) => currentValue.includes(item))
          : options.findIndex((item) => item === currentValue);
        setHighlightedIndex(activeIdx >= 0 ? activeIdx : options.length - 1);
        setOpenDropdown(key);
      } else {
        setHighlightedIndex((prev) =>
          prev <= 0 ? options.length - 1 : prev - 1
        );
      }
    } else if ((e.key === 'Enter' || e.key === ' ') && isOpen) {
      e.preventDefault();
      const target = options[highlightedIndex];
      if (target) {
        onSelect(target);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(
      values,
      businessIndustry,
      selectedServices,
      monthlyBudget,
      startingTimeline
    );
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: values.fullName,
          phone: values.phone,
          email: values.email,
          company: values.company,
          businessIndustry,
          otherIndustry: businessIndustry === 'Other' ? values.otherIndustry : '',
          services: selectedServices,
          monthlyBudget,
          startingTimeline,
        }),
      });

      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        setErrors({
          ...(payload.errors || {}),
          general: payload.message || 'Please check the form fields and try again.',
        });
        return;
      }

      const resolvedIndustry =
        payload.summary?.resolvedIndustry ||
        (businessIndustry === 'Other' && values.otherIndustry.trim()
          ? `Other (${values.otherIndustry.trim()})`
          : businessIndustry);

      onSubmittedChange({
        referenceId: payload.referenceId,
        fullName: values.fullName.trim(),
        businessIndustry: resolvedIndustry,
        services: payload.summary?.services || selectedServices,
        monthlyBudget: payload.summary?.monthlyBudget || monthlyBudget,
        startingTimeline: payload.summary?.startingTimeline || startingTimeline,
      });

      setValues({
        fullName: '',
        phone: '',
        email: '',
        company: '',
        otherIndustry: '',
      });
      setBusinessIndustry('');
      setLocalServices([]);
      onServicesChange?.([]);
      setMonthlyBudget('');
      setStartingTimeline('');
      setOpenDropdown(null);
    } catch {
      setErrors({
        general: 'Connection interrupted. Please try submitting again or call us directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const labelBaseClass =
    'block font-mono text-[10.5px] sm:text-[11px] font-medium tracking-[0.1em] text-[#4A4A4F] uppercase mb-2';

  const inputBaseClass =
    'w-full bg-[#F4F5F7] text-[#0F0F0F] placeholder-[#6B7280] text-[14px] px-3.5 py-2.5 min-h-[44px] rounded-[2px] border transition-colors duration-150 focus:bg-white focus:outline-none focus:border-[#FF4D00]';

  const servicesSummaryText =
    selectedServices.length === 0
      ? 'Select services'
      : selectedServices.length === 1
        ? selectedServices[0]
        : selectedServices.join(', ');

  if (submitted) {
    return (
      <div
        id="enquiry-form"
        className="scroll-mt-20 w-full bg-white/90 backdrop-blur-sm border border-black/[0.09] rounded-[2px] p-6 sm:p-8 flex flex-col justify-between min-h-[460px] shadow-[0_12px_36px_rgba(15,15,15,0.04)]"
      >
        <div>
          <div className="inline-flex items-center gap-2 text-[#D43B00] text-[12px] font-mono tracking-[0.06em] mb-4">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Enquiry Confirmed · Ref {submitted.referenceId}</span>
          </div>
          <h2 className="font-display text-[28px] sm:text-[30px] font-black tracking-[-0.03em] text-[#0F0F0F] leading-[1.05] mb-3">
            Thank you, {submitted.fullName}.
          </h2>
          <p className="text-[15px] text-[#4A4A4F] leading-relaxed mb-5">
            Your consultation brief has been received by the Creative Monk team. A strategist
            will review your requirements and reach out within one business day.
          </p>

          <dl className="border-t border-black/[0.08] pt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-[13.5px]">
            <div>
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280]">
                Business Industry
              </dt>
              <dd className="mt-0.5 font-medium text-[#0F0F0F]">
                {submitted.businessIndustry}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280]">
                Monthly Budget
              </dt>
              <dd className="mt-0.5 font-mono font-medium text-[#0F0F0F] tabular-nums">
                {submitted.monthlyBudget}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280]">
                Starting Timeline
              </dt>
              <dd className="mt-0.5 font-medium text-[#0F0F0F]">
                {submitted.startingTimeline}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280]">
                Selected Services
              </dt>
              <dd className="mt-0.5 font-medium text-[#0F0F0F]">
                {submitted.services.join(', ')}
              </dd>
            </div>
          </dl>

          <div className="mt-5 border-t border-black/[0.08] pt-5 space-y-2.5 text-[14px] text-[#4A4A4F]">
            <p className="text-[#0F0F0F] font-semibold">Need a faster response?</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-[#0F0F0F] hover:text-[#D43B00] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF4D00]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-black/[0.08]">
          <button
            type="button"
            onClick={() => onSubmittedChange(null)}
            className="px-6 py-2.5 min-h-[44px] font-mono text-[12px] font-semibold tracking-[0.06em] text-[#0F0F0F] bg-[#F1F2F4] hover:bg-[#E5E7EB] border border-[#D4D6DC] rounded-[2px] transition-colors cursor-pointer"
          >
            Submit Another Project Brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="enquiry-form"
      className="scroll-mt-20 w-full bg-white/90 backdrop-blur-sm border border-black/[0.09] rounded-[2px] p-5 sm:p-7 lg:p-8 shadow-[0_12px_36px_rgba(15,15,15,0.04)]"
    >
      <div className="mb-5 sm:mb-6 pb-4 border-b border-black/[0.07]">
        <h2 className="font-display text-[22px] sm:text-[25px] font-black tracking-[-0.03em] text-[#0F0F0F] leading-[1.1]">
          Let&apos;s Talk About Your Project
        </h2>
        <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-[#525252] leading-relaxed">
          Tell us a bit about your business and goals — we&apos;ll prepare a tailored plan.
        </p>
      </div>

      {errors.general && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 p-3 rounded-[2px] bg-red-50 border border-red-200 text-[13px] text-red-800"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errors.general}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
        {/* Row 1: Full Name + Email Address */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enquiry-full-name" className={labelBaseClass}>
              Full Name <span className="text-[#FF4D00]">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="enquiry-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              maxLength={100}
              placeholder="Your name"
              value={values.fullName}
              onChange={(e) => handleFieldChange('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-full-name' : undefined}
              className={`${inputBaseClass} ${
                errors.fullName ? 'border-red-500 bg-red-50/40' : 'border-[#D4D6DC]'
              }`}
            />
            {errors.fullName && (
              <p
                id="error-full-name"
                className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-700"
              >
                <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiry-email" className={labelBaseClass}>
              Email Address <span className="text-[#FF4D00]">*</span>
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={150}
              placeholder="you@company.com"
              value={values.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
              className={`${inputBaseClass} ${
                errors.email ? 'border-red-500 bg-red-50/40' : 'border-[#D4D6DC]'
              }`}
            />
            {errors.email && (
              <p
                id="error-email"
                className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-700"
              >
                <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Phone Number + Company / Brand */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enquiry-phone" className={labelBaseClass}>
              Phone Number <span className="text-[#FF4D00]">*</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={30}
              placeholder="+91 ..."
              value={values.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'error-phone' : undefined}
              className={`${inputBaseClass} ${
                errors.phone ? 'border-red-500 bg-red-50/40' : 'border-[#D4D6DC]'
              }`}
            />
            {errors.phone && (
              <p
                id="error-phone"
                className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-700"
              >
                <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiry-company" className={labelBaseClass}>
              Company / Brand
            </label>
            <input
              id="enquiry-company"
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={120}
              placeholder="Company name"
              value={values.company}
              onChange={(e) => handleFieldChange('company', e.target.value)}
              className={`${inputBaseClass} border-[#D4D6DC]`}
            />
          </div>
        </div>

        {/* Project Questions Section: 2-2 Grid with aligned labels & generous breathing room */}
        <div className="space-y-4 sm:space-y-5">
          {/* Row 3: Question 1 & Question 2 */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-4 items-start relative ${
              openDropdown === 'industry' || openDropdown === 'services' ? 'z-40' : 'z-20'
            }`}
          >
            {/* 1. What type of business do you operate? */}
            <div ref={industryContainerRef} className="relative">
              <label
                id="enquiry-industry-label"
                htmlFor="enquiry-industry-trigger"
                className="block text-[12.5px] font-semibold text-[#0F0F0F] leading-[1.35] sm:min-h-[2.25rem] sm:flex sm:items-end mb-2"
              >
                <span>
                  1. What type of business do you operate?{' '}
                  <span className="text-[#FF4D00]">*</span>
                </span>
              </label>
              <div className="relative">
                <button
                  ref={industryTriggerRef}
                  id="enquiry-industry-trigger"
                  type="button"
                  role="combobox"
                  aria-labelledby="enquiry-industry-label"
                  aria-controls="enquiry-industry-listbox"
                  aria-expanded={openDropdown === 'industry'}
                  aria-haspopup="listbox"
                  aria-invalid={Boolean(errors.businessIndustry)}
                  aria-describedby={
                    errors.businessIndustry ? 'error-business-industry' : undefined
                  }
                  onClick={() =>
                    toggleDropdown('industry', BUSINESS_INDUSTRY_OPTIONS, businessIndustry)
                  }
                  onKeyDown={(e) =>
                    handleDropdownKeyDown(
                      e,
                      'industry',
                      BUSINESS_INDUSTRY_OPTIONS,
                      businessIndustry,
                      handleIndustrySelect
                    )
                  }
                  className={`${inputBaseClass} flex items-center justify-between gap-2 text-left cursor-pointer ${
                    openDropdown === 'industry'
                      ? 'bg-white border-[#FF4D00]'
                      : errors.businessIndustry
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-[#D4D6DC] hover:border-black/25'
                  }`}
                >
                  <span
                    className={`truncate text-[13.5px] ${
                      businessIndustry ? 'text-[#0F0F0F] font-medium' : 'text-[#6B7280]'
                    }`}
                  >
                    {businessIndustry || 'Select business industry'}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#0F0F0F] shrink-0 transition-transform duration-150 ${
                      openDropdown === 'industry' ? 'rotate-180 text-[#FF4D00]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === 'industry' && (
                    <motion.ul
                      id="enquiry-industry-listbox"
                      role="listbox"
                      aria-labelledby="enquiry-industry-label"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute z-50 left-0 right-0 mt-1.5 bg-white border border-black/[0.15] rounded-[2px] shadow-[0_16px_36px_rgba(15,15,15,0.16)] max-h-[240px] overflow-y-auto divide-y divide-black/[0.06]"
                    >
                      {BUSINESS_INDUSTRY_OPTIONS.map((industry, idx) => {
                        const isSelected = businessIndustry === industry;
                        const isHighlighted = highlightedIndex === idx;

                        return (
                          <li
                            key={industry}
                            role="option"
                            aria-selected={isSelected}
                            onMouseEnter={() => setHighlightedIndex(idx)}
                            onClick={() => handleIndustrySelect(industry)}
                            className={`px-3.5 py-2.5 min-h-[40px] flex items-center justify-between gap-2 cursor-pointer transition-colors duration-100 select-none ${
                              isSelected
                                ? 'bg-[#FF4D00] text-[#0F0F0F] font-semibold'
                                : isHighlighted
                                  ? 'bg-[#FF4D00]/[0.09] text-[#0F0F0F]'
                                  : 'bg-white text-[#1A1A1A]'
                            }`}
                          >
                            <span className="text-[13px] leading-snug min-w-0">
                              {industry}
                            </span>
                            {isSelected && (
                              <Check
                                className="w-3.5 h-3.5 text-[#0F0F0F] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </li>
                        );
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              <AnimatePresence initial={false}>
                {businessIndustry === 'Other' && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-2.5"
                  >
                    <label htmlFor="enquiry-other-industry" className="sr-only">
                      Specify your business type
                    </label>
                    <input
                      id="enquiry-other-industry"
                      name="otherIndustry"
                      type="text"
                      maxLength={100}
                      placeholder="Specify business type..."
                      value={values.otherIndustry}
                      onChange={(e) => handleFieldChange('otherIndustry', e.target.value)}
                      aria-required="true"
                      aria-invalid={Boolean(errors.otherIndustry)}
                      aria-describedby={
                        errors.otherIndustry ? 'error-other-industry' : undefined
                      }
                      className={`${inputBaseClass} text-[13px] min-h-[40px] py-2 ${
                        errors.otherIndustry
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-[#D4D6DC]'
                      }`}
                    />
                    {errors.otherIndustry && (
                      <p
                        id="error-other-industry"
                        className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-700"
                      >
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{errors.otherIndustry}</span>
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {errors.businessIndustry && (
                <p
                  id="error-business-industry"
                  className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-700"
                >
                  <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{errors.businessIndustry}</span>
                </p>
              )}
            </div>

            {/* 2. Which services are you looking for? */}
            <div ref={servicesContainerRef} className="relative">
              <label
                id="enquiry-services-label"
                htmlFor="enquiry-services-trigger"
                className="block text-[12.5px] font-semibold text-[#0F0F0F] leading-[1.35] sm:min-h-[2.25rem] sm:flex sm:items-end mb-2"
              >
                <span>
                  2. Which services are you looking for?{' '}
                  <span className="text-[#FF4D00]">*</span>
                </span>
              </label>
              <div className="relative">
                <button
                  ref={servicesTriggerRef}
                  id="enquiry-services-trigger"
                  type="button"
                  role="combobox"
                  aria-labelledby="enquiry-services-label"
                  aria-controls="enquiry-services-listbox"
                  aria-expanded={openDropdown === 'services'}
                  aria-haspopup="listbox"
                  aria-invalid={Boolean(errors.services)}
                  aria-describedby={errors.services ? 'error-services' : undefined}
                  onClick={() =>
                    toggleDropdown('services', SERVICE_OPTIONS, selectedServices)
                  }
                  onKeyDown={(e) =>
                    handleDropdownKeyDown(
                      e,
                      'services',
                      SERVICE_OPTIONS,
                      selectedServices,
                      (option) => handleServiceToggle(option as ServiceOption)
                    )
                  }
                  className={`${inputBaseClass} flex items-center justify-between gap-2 text-left cursor-pointer ${
                    openDropdown === 'services'
                      ? 'bg-white border-[#FF4D00]'
                      : errors.services
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-[#D4D6DC] hover:border-black/25'
                  }`}
                >
                  <span className="flex items-center gap-1.5 min-w-0 truncate">
                    <span
                      className={`truncate text-[13.5px] ${
                        selectedServices.length > 0
                          ? 'text-[#0F0F0F] font-medium'
                          : 'text-[#6B7280]'
                      }`}
                    >
                      {servicesSummaryText}
                    </span>
                    {selectedServices.length > 1 && (
                      <span className="shrink-0 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#FF4D00] text-[#0F0F0F] leading-none">
                        {selectedServices.length}
                      </span>
                    )}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#0F0F0F] shrink-0 transition-transform duration-150 ${
                      openDropdown === 'services' ? 'rotate-180 text-[#FF4D00]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === 'services' && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute z-50 left-0 right-0 mt-1.5 bg-white border border-black/[0.15] rounded-[2px] shadow-[0_16px_36px_rgba(15,15,15,0.16)] overflow-hidden"
                    >
                      <ul
                        id="enquiry-services-listbox"
                        role="listbox"
                        aria-multiselectable="true"
                        aria-labelledby="enquiry-services-label"
                        className="max-h-[240px] overflow-y-auto divide-y divide-black/[0.06]"
                      >
                        {SERVICE_OPTIONS.map((service, idx) => {
                          const isSelected = selectedServices.includes(service);
                          const isHighlighted = highlightedIndex === idx;

                          return (
                            <li
                              key={service}
                              role="option"
                              aria-selected={isSelected}
                              onMouseEnter={() => setHighlightedIndex(idx)}
                              onClick={() => handleServiceToggle(service)}
                              className={`px-3.5 py-2.5 min-h-[40px] flex items-center gap-2.5 cursor-pointer transition-colors duration-100 select-none ${
                                isSelected
                                  ? 'bg-[#FF4D00]/[0.09] text-[#0F0F0F] font-medium'
                                  : isHighlighted
                                    ? 'bg-black/[0.04] text-[#0F0F0F]'
                                    : 'bg-white text-[#1A1A1A]'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 transition-colors ${
                                  isSelected
                                    ? 'bg-[#FF4D00] border-[#FF4D00] text-[#0F0F0F]'
                                    : 'bg-white border-[#9CA3AF]'
                                }`}
                              >
                                {isSelected && <Check className="w-3 h-3 stroke-[2.5]" />}
                              </span>
                              <span className="text-[13px] leading-snug min-w-0">
                                {service}
                              </span>
                            </li>
                          );
                        })}
                      </ul>

                      <div className="px-3.5 py-2 bg-[#FAFAFA] border-t border-black/[0.08] flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-[#6B7280] tabular-nums">
                          {selectedServices.length} selected
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setOpenDropdown(null);
                            servicesTriggerRef.current?.focus();
                          }}
                          className="font-mono text-[11px] font-semibold text-[#D43B00] hover:text-[#0F0F0F] transition-colors cursor-pointer"
                        >
                          Done
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {errors.services && (
                <p
                  id="error-services"
                  className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-700"
                >
                  <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{errors.services}</span>
                </p>
              )}
            </div>
          </div>

          {/* Row 4: Question 3 & Question 4 (Drop-up layout so menus never clip below section) */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-4 items-start relative ${
              openDropdown === 'budget' || openDropdown === 'timeline' ? 'z-40' : 'z-10'
            }`}
          >
            {/* 3. What is your approximate monthly marketing budget? */}
            <div ref={budgetContainerRef} className="relative">
              <label
                id="enquiry-budget-label"
                htmlFor="enquiry-budget-trigger"
                className="block text-[12.5px] font-semibold text-[#0F0F0F] leading-[1.35] sm:min-h-[2.25rem] sm:flex sm:items-end mb-2"
              >
                <span>
                  3. What is your approximate monthly marketing budget?{' '}
                  <span className="text-[#FF4D00]">*</span>
                </span>
              </label>
              <div className="relative">
                <button
                  ref={budgetTriggerRef}
                  id="enquiry-budget-trigger"
                  type="button"
                  role="combobox"
                  aria-labelledby="enquiry-budget-label"
                  aria-controls="enquiry-budget-listbox"
                  aria-expanded={openDropdown === 'budget'}
                  aria-haspopup="listbox"
                  aria-invalid={Boolean(errors.monthlyBudget)}
                  aria-describedby={
                    errors.monthlyBudget ? 'error-monthly-budget' : undefined
                  }
                  onClick={() =>
                    toggleDropdown('budget', MONTHLY_BUDGET_OPTIONS, monthlyBudget)
                  }
                  onKeyDown={(e) =>
                    handleDropdownKeyDown(
                      e,
                      'budget',
                      MONTHLY_BUDGET_OPTIONS,
                      monthlyBudget,
                      handleBudgetSelect
                    )
                  }
                  className={`${inputBaseClass} flex items-center justify-between gap-2 text-left cursor-pointer ${
                    openDropdown === 'budget'
                      ? 'bg-white border-[#FF4D00]'
                      : errors.monthlyBudget
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-[#D4D6DC] hover:border-black/25'
                  }`}
                >
                  <span
                    className={`truncate ${
                      monthlyBudget
                        ? 'text-[#0F0F0F] font-medium font-mono text-[13px] tabular-nums'
                        : 'text-[#6B7280] text-[13.5px]'
                    }`}
                  >
                    {monthlyBudget || 'Select monthly budget'}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#0F0F0F] shrink-0 transition-transform duration-150 ${
                      openDropdown === 'budget' ? 'rotate-180 text-[#FF4D00]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === 'budget' && (
                    <motion.ul
                      id="enquiry-budget-listbox"
                      role="listbox"
                      aria-labelledby="enquiry-budget-label"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute z-50 left-0 right-0 bottom-full mb-1.5 bg-white border border-black/[0.15] rounded-[2px] shadow-[0_16px_36px_rgba(15,15,15,0.16)] max-h-[220px] overflow-y-auto divide-y divide-black/[0.06]"
                    >
                      {MONTHLY_BUDGET_OPTIONS.map((budget, idx) => {
                        const isSelected = monthlyBudget === budget;
                        const isHighlighted = highlightedIndex === idx;

                        return (
                          <li
                            key={budget}
                            role="option"
                            aria-selected={isSelected}
                            onMouseEnter={() => setHighlightedIndex(idx)}
                            onClick={() => handleBudgetSelect(budget)}
                            className={`px-3.5 py-2.5 min-h-[40px] flex items-center justify-between gap-2 cursor-pointer transition-colors duration-100 select-none ${
                              isSelected
                                ? 'bg-[#FF4D00] text-[#0F0F0F] font-semibold'
                                : isHighlighted
                                  ? 'bg-[#FF4D00]/[0.09] text-[#0F0F0F]'
                                  : 'bg-white text-[#1A1A1A]'
                            }`}
                          >
                            <span className="font-mono text-[12.5px] tabular-nums min-w-0">
                              {budget}
                            </span>
                            {isSelected && (
                              <Check
                                className="w-3.5 h-3.5 text-[#0F0F0F] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </li>
                        );
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {errors.monthlyBudget && (
                <p
                  id="error-monthly-budget"
                  className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-700"
                >
                  <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{errors.monthlyBudget}</span>
                </p>
              )}
            </div>

            {/* 4. When are you planning to start? */}
            <div ref={timelineContainerRef} className="relative">
              <label
                id="enquiry-timeline-label"
                htmlFor="enquiry-timeline-trigger"
                className="block text-[12.5px] font-semibold text-[#0F0F0F] leading-[1.35] sm:min-h-[2.25rem] sm:flex sm:items-end mb-2"
              >
                <span>
                  4. When are you planning to start?{' '}
                  <span className="text-[#FF4D00]">*</span>
                </span>
              </label>
              <div className="relative">
                <button
                  ref={timelineTriggerRef}
                  id="enquiry-timeline-trigger"
                  type="button"
                  role="combobox"
                  aria-labelledby="enquiry-timeline-label"
                  aria-controls="enquiry-timeline-listbox"
                  aria-expanded={openDropdown === 'timeline'}
                  aria-haspopup="listbox"
                  aria-invalid={Boolean(errors.startingTimeline)}
                  aria-describedby={
                    errors.startingTimeline ? 'error-starting-timeline' : undefined
                  }
                  onClick={() =>
                    toggleDropdown('timeline', STARTING_TIMELINE_OPTIONS, startingTimeline)
                  }
                  onKeyDown={(e) =>
                    handleDropdownKeyDown(
                      e,
                      'timeline',
                      STARTING_TIMELINE_OPTIONS,
                      startingTimeline,
                      handleTimelineSelect
                    )
                  }
                  className={`${inputBaseClass} flex items-center justify-between gap-2 text-left cursor-pointer ${
                    openDropdown === 'timeline'
                      ? 'bg-white border-[#FF4D00]'
                      : errors.startingTimeline
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-[#D4D6DC] hover:border-black/25'
                  }`}
                >
                  <span
                    className={`truncate text-[13.5px] ${
                      startingTimeline ? 'text-[#0F0F0F] font-medium' : 'text-[#6B7280]'
                    }`}
                  >
                    {startingTimeline || 'Select timeline'}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#0F0F0F] shrink-0 transition-transform duration-150 ${
                      openDropdown === 'timeline' ? 'rotate-180 text-[#FF4D00]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === 'timeline' && (
                    <motion.ul
                      id="enquiry-timeline-listbox"
                      role="listbox"
                      aria-labelledby="enquiry-timeline-label"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute z-50 left-0 right-0 bottom-full mb-1.5 bg-white border border-black/[0.15] rounded-[2px] shadow-[0_16px_36px_rgba(15,15,15,0.16)] max-h-[220px] overflow-y-auto divide-y divide-black/[0.06]"
                    >
                      {STARTING_TIMELINE_OPTIONS.map((timeline, idx) => {
                        const isSelected = startingTimeline === timeline;
                        const isHighlighted = highlightedIndex === idx;

                        return (
                          <li
                            key={timeline}
                            role="option"
                            aria-selected={isSelected}
                            onMouseEnter={() => setHighlightedIndex(idx)}
                            onClick={() => handleTimelineSelect(timeline)}
                            className={`px-3.5 py-2.5 min-h-[40px] flex items-center justify-between gap-2 cursor-pointer transition-colors duration-100 select-none ${
                              isSelected
                                ? 'bg-[#FF4D00] text-[#0F0F0F] font-semibold'
                                : isHighlighted
                                  ? 'bg-[#FF4D00]/[0.09] text-[#0F0F0F]'
                                  : 'bg-white text-[#1A1A1A]'
                            }`}
                          >
                            <span className="text-[13px] leading-snug min-w-0">
                              {timeline}
                            </span>
                            {isSelected && (
                              <Check
                                className="w-3.5 h-3.5 text-[#0F0F0F] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </li>
                        );
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {errors.startingTimeline && (
                <p
                  id="error-starting-timeline"
                  className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-700"
                >
                  <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{errors.startingTimeline}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Submit Row */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] font-mono text-[11.5px] sm:text-[12px] font-semibold tracking-[0.07em] text-[#0F0F0F] bg-[#FF4D00] hover:bg-[#E64500] active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed rounded-[2px] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F0F0F]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </>
            )}
          </button>

          <p className="font-mono text-[11px] text-[#6B7280]">
            Response within 24 hours
          </p>
        </div>
      </form>
    </div>
  );
}
