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
  CONTACT_INFO,
  SERVICE_BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  type ServiceOption,
} from '@/lib/agency-data';

export interface SubmissionSuccess {
  referenceId: string;
  fullName: string;
  service: string;
  budget: string;
}

interface EnquiryFormProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  submitted: SubmissionSuccess | null;
  onSubmittedChange: (result: SubmissionSuccess | null) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  company: string;
  details: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  budget?: string;
  details?: string;
  general?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EnquiryForm({
  selectedService,
  onServiceChange,
  submitted,
  onSubmittedChange,
  nameInputRef,
}: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    company: '',
    details: '',
  });
  const [selectedBudget, setSelectedBudget] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Custom brand-matched service dropdown state
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const dropdownContainerRef = useRef<HTMLDivElement | null>(null);
  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);

  // Custom brand-matched dynamic budget dropdown state
  const [budgetDropdownOpen, setBudgetDropdownOpen] = useState(false);
  const [budgetHighlightedIndex, setBudgetHighlightedIndex] = useState<number>(-1);
  const budgetDropdownContainerRef = useRef<HTMLDivElement | null>(null);
  const budgetTriggerButtonRef = useRef<HTMLButtonElement | null>(null);

  const availableBudgets: readonly string[] = selectedService
    ? (SERVICE_BUDGET_OPTIONS[selectedService as ServiceOption] ?? [])
    : [];

  // Close custom dropdowns when clicking outside or pressing Escape
  useEffect(() => {
    if (!dropdownOpen && !budgetDropdownOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        dropdownOpen &&
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(target)
      ) {
        setDropdownOpen(false);
      }
      if (
        budgetDropdownOpen &&
        budgetDropdownContainerRef.current &&
        !budgetDropdownContainerRef.current.contains(target)
      ) {
        setBudgetDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (budgetDropdownOpen) {
          setBudgetDropdownOpen(false);
          budgetTriggerButtonRef.current?.focus();
        } else if (dropdownOpen) {
          setDropdownOpen(false);
          triggerButtonRef.current?.focus();
        }
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen, budgetDropdownOpen]);

  const validate = (
    data: FormValues,
    service: string,
    budget: string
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
    if (!service) {
      nextErrors.service = 'Select a service.';
    } else {
      const allowedBudgets = SERVICE_BUDGET_OPTIONS[service as ServiceOption] ?? [];
      if (!budget || !allowedBudgets.includes(budget)) {
        nextErrors.budget = 'Select a budget range.';
      }
    }
    if (data.details.trim().length < 10) {
      nextErrors.details = 'Add a short note about your project (10+ characters).';
    }
    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined, general: undefined }));
    }
  };

  const handleServiceSelect = (value: string) => {
    onServiceChange(value);
    setSelectedBudget('');
    setBudgetDropdownOpen(false);
    setBudgetHighlightedIndex(-1);
    setDropdownOpen(false);
    if (errors.service || errors.budget) {
      setErrors((prev) => ({
        ...prev,
        service: undefined,
        budget: undefined,
        general: undefined,
      }));
    }
    triggerButtonRef.current?.focus();
  };

  const handleBudgetSelect = (value: string) => {
    setSelectedBudget(value);
    setBudgetDropdownOpen(false);
    if (errors.budget) {
      setErrors((prev) => ({ ...prev, budget: undefined, general: undefined }));
    }
    budgetTriggerButtonRef.current?.focus();
  };

  const toggleDropdown = () => {
    setBudgetDropdownOpen(false);
    setDropdownOpen((prev) => {
      const next = !prev;
      if (next) {
        const activeIdx = SERVICE_OPTIONS.findIndex((s) => s === selectedService);
        setHighlightedIndex(activeIdx >= 0 ? activeIdx : 0);
      }
      return next;
    });
  };

  const toggleBudgetDropdown = () => {
    if (!selectedService || availableBudgets.length === 0) return;
    setDropdownOpen(false);
    setBudgetDropdownOpen((prev) => {
      const next = !prev;
      if (next) {
        const activeIdx = availableBudgets.findIndex((b) => b === selectedBudget);
        setBudgetHighlightedIndex(activeIdx >= 0 ? activeIdx : 0);
      }
      return next;
    });
  };

  const handleDropdownKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!dropdownOpen) {
        const activeIdx = SERVICE_OPTIONS.findIndex((s) => s === selectedService);
        setHighlightedIndex(activeIdx >= 0 ? activeIdx : 0);
        setDropdownOpen(true);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % SERVICE_OPTIONS.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!dropdownOpen) {
        const activeIdx = SERVICE_OPTIONS.findIndex((s) => s === selectedService);
        setHighlightedIndex(activeIdx >= 0 ? activeIdx : SERVICE_OPTIONS.length - 1);
        setDropdownOpen(true);
      } else {
        setHighlightedIndex((prev) =>
          prev <= 0 ? SERVICE_OPTIONS.length - 1 : prev - 1
        );
      }
    } else if ((e.key === 'Enter' || e.key === ' ') && dropdownOpen) {
      e.preventDefault();
      const target = SERVICE_OPTIONS[highlightedIndex];
      if (target) {
        handleServiceSelect(target);
      }
    }
  };

  const handleBudgetDropdownKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (!selectedService || availableBudgets.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!budgetDropdownOpen) {
        const activeIdx = availableBudgets.findIndex((b) => b === selectedBudget);
        setBudgetHighlightedIndex(activeIdx >= 0 ? activeIdx : 0);
        setBudgetDropdownOpen(true);
      } else {
        setBudgetHighlightedIndex(
          (prev) => (prev + 1) % availableBudgets.length
        );
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!budgetDropdownOpen) {
        const activeIdx = availableBudgets.findIndex((b) => b === selectedBudget);
        setBudgetHighlightedIndex(
          activeIdx >= 0 ? activeIdx : availableBudgets.length - 1
        );
        setBudgetDropdownOpen(true);
      } else {
        setBudgetHighlightedIndex((prev) =>
          prev <= 0 ? availableBudgets.length - 1 : prev - 1
        );
      }
    } else if ((e.key === 'Enter' || e.key === ' ') && budgetDropdownOpen) {
      e.preventDefault();
      const target = availableBudgets[budgetHighlightedIndex];
      if (target) {
        handleBudgetSelect(target);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values, selectedService, selectedBudget);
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
          ...values,
          service: selectedService,
          budget: selectedBudget,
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

      onSubmittedChange({
        referenceId: payload.referenceId,
        fullName: values.fullName.trim(),
        service: selectedService,
        budget: selectedBudget,
      });
      setValues({
        fullName: '',
        phone: '',
        email: '',
        company: '',
        details: '',
      });
      onServiceChange('');
      setSelectedBudget('');
    } catch {
      setErrors({
        general: 'Connection interrupted. Please try submitting again or call us directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const labelBaseClass =
    'block font-mono text-[11px] font-medium tracking-[0.14em] text-[#555555] uppercase mb-2';

  const inputBaseClass =
    'w-full bg-[#F1F2F4] text-[#0F0F0F] placeholder-[#6B7280] text-[14.5px] px-4 py-2.5 min-h-[44px] rounded-[2px] border transition-colors duration-150 focus:bg-white focus:outline-none focus:border-[#FF4D00]';

  if (submitted) {
    return (
      <div
        id="enquiry-form"
        className="scroll-mt-20 w-full bg-white/85 backdrop-blur-sm border border-black/[0.09] rounded-[2px] p-6 sm:p-8 flex flex-col justify-between min-h-[460px]"
      >
        <div>
          <div className="inline-flex items-center gap-2 text-[#D43B00] text-[12px] font-mono tracking-[0.06em] mb-4">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Enquiry Confirmed · Ref {submitted.referenceId}</span>
          </div>
          <h2 className="font-display text-[28px] sm:text-[30px] font-black tracking-[-0.03em] text-[#0F0F0F] leading-[1.05] mb-3">
            Thank you, {submitted.fullName}.
          </h2>
          <p className="text-[15px] text-[#4A4A4F] leading-relaxed mb-6">
            Your consultation request for{' '}
            <span className="text-[#0F0F0F] font-semibold">{submitted.service}</span>{' '}
            with an estimated budget of{' '}
            <span className="text-[#0F0F0F] font-semibold font-mono tabular-nums">
              {submitted.budget}
            </span>{' '}
            has been received by the Creative Monk team. A strategist will review your brief
            and reach out within one business day.
          </p>

          <div className="border-t border-black/[0.08] pt-5 space-y-2.5 text-[14px] text-[#4A4A4F]">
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

        <div className="mt-8 pt-5 border-t border-black/[0.08]">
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
      className="scroll-mt-20 w-full bg-white/85 backdrop-blur-sm border border-black/[0.09] rounded-[2px] p-5 sm:p-7"
    >
      <div className="mb-5">
        <h2 className="font-display text-[23px] sm:text-[25px] font-black tracking-[-0.03em] text-[#0F0F0F] leading-[1.08]">
          Let&apos;s Talk About Your Project
        </h2>
      </div>

      {errors.general && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 p-3 rounded-[2px] bg-red-50 border border-red-200 text-[13px] text-red-800"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errors.general}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
                className="mt-1 flex items-center gap-1 text-[12px] text-red-700"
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
                className="mt-1 flex items-center gap-1 text-[12px] text-red-700"
              >
                <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Phone Number + Company / Brand Name */}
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
                className="mt-1 flex items-center gap-1 text-[12px] text-red-700"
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

        {/* Row 3: Custom Brand-Styled Service Required + Dynamic Budget Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div ref={dropdownContainerRef} className="relative">
            <label
              id="enquiry-service-label"
              htmlFor="enquiry-service-trigger"
              className={labelBaseClass}
            >
              Service Required <span className="text-[#FF4D00]">*</span>
            </label>
            <button
              ref={triggerButtonRef}
              id="enquiry-service-trigger"
              type="button"
              role="combobox"
              aria-labelledby="enquiry-service-label"
              aria-controls="enquiry-service-listbox"
              aria-expanded={dropdownOpen}
              aria-haspopup="listbox"
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? 'error-service' : undefined}
              onClick={toggleDropdown}
              onKeyDown={handleDropdownKeyDown}
              className={`${inputBaseClass} flex items-center justify-between gap-2 text-left cursor-pointer ${
                dropdownOpen
                  ? 'bg-white border-[#FF4D00]'
                  : errors.service
                    ? 'border-red-500 bg-red-50/40'
                    : 'border-[#D4D6DC] hover:border-black/25'
              }`}
            >
              <span
                className={`truncate ${
                  selectedService ? 'text-[#0F0F0F] font-medium' : 'text-[#6B7280]'
                }`}
              >
                {selectedService || 'Select a service'}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#0F0F0F] shrink-0 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180 text-[#FF4D00]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.ul
                  id="enquiry-service-listbox"
                  role="listbox"
                  aria-labelledby="enquiry-service-label"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute z-30 left-0 right-0 mt-1.5 bg-white border border-black/[0.15] rounded-[2px] shadow-[0_14px_34px_rgba(15,15,15,0.1)] max-h-[252px] overflow-y-auto divide-y divide-black/[0.06]"
                >
                  {SERVICE_OPTIONS.map((service, idx) => {
                    const isSelected = selectedService === service;
                    const isHighlighted = highlightedIndex === idx;

                    return (
                      <li
                        key={service}
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setHighlightedIndex(idx)}
                        onClick={() => handleServiceSelect(service)}
                        className={`px-3.5 py-2.5 min-h-[42px] flex items-center justify-between gap-2 cursor-pointer transition-colors duration-100 select-none ${
                          isSelected
                            ? 'bg-[#FF4D00] text-[#0F0F0F] font-semibold'
                            : isHighlighted
                              ? 'bg-[#FF4D00]/[0.09] text-[#0F0F0F]'
                              : 'bg-white text-[#1A1A1A]'
                        }`}
                      >
                        <span className="text-[13.5px] leading-snug min-w-0">
                          {service}
                        </span>

                        {isSelected && (
                          <Check
                            className="w-4 h-4 text-[#0F0F0F] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>

            {errors.service && (
              <p
                id="error-service"
                className="mt-1 flex items-center gap-1 text-[12px] text-red-700"
              >
                <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{errors.service}</span>
              </p>
            )}
          </div>

          <div ref={budgetDropdownContainerRef} className="relative">
            <label
              id="enquiry-budget-label"
              htmlFor="enquiry-budget-trigger"
              className={labelBaseClass}
            >
              Estimated Budget <span className="text-[#FF4D00]">*</span>
            </label>
            <button
              ref={budgetTriggerButtonRef}
              id="enquiry-budget-trigger"
              type="button"
              role="combobox"
              disabled={!selectedService}
              aria-labelledby="enquiry-budget-label"
              aria-controls="enquiry-budget-listbox"
              aria-expanded={budgetDropdownOpen}
              aria-haspopup="listbox"
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={errors.budget ? 'error-budget' : undefined}
              onClick={toggleBudgetDropdown}
              onKeyDown={handleBudgetDropdownKeyDown}
              className={`${inputBaseClass} flex items-center justify-between gap-2 text-left ${
                !selectedService
                  ? 'opacity-65 cursor-not-allowed border-[#D4D6DC]'
                  : budgetDropdownOpen
                    ? 'bg-white border-[#FF4D00] cursor-pointer'
                    : errors.budget
                      ? 'border-red-500 bg-red-50/40 cursor-pointer'
                      : 'border-[#D4D6DC] hover:border-black/25 cursor-pointer'
              }`}
            >
              <span
                className={`truncate ${
                  selectedBudget
                    ? 'text-[#0F0F0F] font-medium font-mono text-[13.5px] tabular-nums'
                    : 'text-[#6B7280]'
                }`}
              >
                {selectedBudget ||
                  (selectedService ? 'Select a budget' : 'Select a service first')}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#0F0F0F] shrink-0 transition-transform duration-150 ${
                  budgetDropdownOpen ? 'rotate-180 text-[#FF4D00]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {budgetDropdownOpen && selectedService && availableBudgets.length > 0 && (
                <motion.ul
                  id="enquiry-budget-listbox"
                  role="listbox"
                  aria-labelledby="enquiry-budget-label"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute z-30 left-0 right-0 mt-1.5 bg-white border border-black/[0.15] rounded-[2px] shadow-[0_14px_34px_rgba(15,15,15,0.1)] max-h-[252px] overflow-y-auto divide-y divide-black/[0.06]"
                >
                  {availableBudgets.map((budget, idx) => {
                    const isSelected = selectedBudget === budget;
                    const isHighlighted = budgetHighlightedIndex === idx;

                    return (
                      <li
                        key={`${selectedService}-${budget}`}
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setBudgetHighlightedIndex(idx)}
                        onClick={() => handleBudgetSelect(budget)}
                        className={`px-3.5 py-2.5 min-h-[42px] flex items-center justify-between gap-2 cursor-pointer transition-colors duration-100 select-none ${
                          isSelected
                            ? 'bg-[#FF4D00] text-[#0F0F0F] font-semibold'
                            : isHighlighted
                              ? 'bg-[#FF4D00]/[0.09] text-[#0F0F0F]'
                              : 'bg-white text-[#1A1A1A]'
                        }`}
                      >
                        <span className="font-mono text-[13px] tabular-nums min-w-0">
                          {budget}
                        </span>

                        {isSelected && (
                          <Check
                            className="w-4 h-4 text-[#0F0F0F] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>

            {errors.budget && (
              <p
                id="error-budget"
                className="mt-1 flex items-center gap-1 text-[12px] text-red-700"
              >
                <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{errors.budget}</span>
              </p>
            )}
          </div>
        </div>

        {/* Row 4: Project Details */}
        <div>
          <label htmlFor="enquiry-details" className={labelBaseClass}>
            Project Details <span className="text-[#FF4D00]">*</span>
          </label>
          <textarea
            id="enquiry-details"
            name="details"
            rows={3}
            maxLength={2000}
            placeholder="Tell us about your project..."
            value={values.details}
            onChange={(e) => handleFieldChange('details', e.target.value)}
            aria-invalid={Boolean(errors.details)}
            aria-describedby={errors.details ? 'error-details' : undefined}
            className={`${inputBaseClass} resize-y leading-relaxed ${
              errors.details ? 'border-red-500 bg-red-50/40' : 'border-[#D4D6DC]'
            }`}
          />
          {errors.details && (
            <p
              id="error-details"
              className="mt-1 flex items-center gap-1 text-[12px] text-red-700"
            >
              <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{errors.details}</span>
            </p>
          )}
        </div>

        {/* Submit Row — Sharp orange CTA matching header menu button typography */}
        <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 sm:px-6 py-2.5 sm:py-3 min-h-[44px] font-mono text-[11.5px] sm:text-[12px] font-semibold tracking-[0.06em] sm:tracking-[0.08em] text-[#0F0F0F] bg-[#FF4D00] hover:bg-[#E64500] active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed rounded-[2px] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F0F0F]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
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
