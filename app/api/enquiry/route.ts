import { NextRequest, NextResponse } from 'next/server';
import {
  BUSINESS_INDUSTRY_OPTIONS,
  MONTHLY_BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  STARTING_TIMELINE_OPTIONS,
  type BusinessIndustryOption,
  type MonthlyBudgetOption,
  type ServiceOption,
  type StartingTimelineOption,
} from '@/lib/agency-data';
import { saveEnquiryRecord } from '@/lib/enquiry-store';

interface EnquiryPayload {
  fullName?: unknown;
  phone?: unknown;
  email?: unknown;
  company?: unknown;
  businessIndustry?: unknown;
  otherIndustry?: unknown;
  services?: unknown;
  monthlyBudget?: unknown;
  startingTimeline?: unknown;
  details?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_REGEX = /\d/g;
const ALLOWED_INDUSTRIES = new Set<string>(BUSINESS_INDUSTRY_OPTIONS);
const ALLOWED_SERVICES = new Set<string>(SERVICE_OPTIONS);
const ALLOWED_BUDGETS = new Set<string>(MONTHLY_BUDGET_OPTIONS);
const ALLOWED_TIMELINES = new Set<string>(STARTING_TIMELINE_OPTIONS);
const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

const MAX_LENGTHS = {
  fullName: 100,
  phone: 30,
  email: 150,
  company: 120,
  otherIndustry: 100,
  details: 2000,
} as const;

export async function POST(req: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid request payload.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return NextResponse.json(
      { ok: false, message: 'Invalid request payload.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const body = rawBody as EnquiryPayload;

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const businessIndustry =
      typeof body.businessIndustry === 'string' ? body.businessIndustry.trim() : '';
    const otherIndustry =
      typeof body.otherIndustry === 'string' ? body.otherIndustry.trim() : '';
    const monthlyBudget =
      typeof body.monthlyBudget === 'string' ? body.monthlyBudget.trim() : '';
    const startingTimeline =
      typeof body.startingTimeline === 'string' ? body.startingTimeline.trim() : '';
    const details = typeof body.details === 'string' ? body.details.trim() : '';

    const rawServices = Array.isArray(body.services) ? body.services : [];
    const normalizedServices: ServiceOption[] = [];
    let hasInvalidService = false;

    for (const item of rawServices) {
      if (typeof item !== 'string') {
        hasInvalidService = true;
        break;
      }
      const trimmed = item.trim();
      if (!ALLOWED_SERVICES.has(trimmed)) {
        hasInvalidService = true;
        break;
      }
      if (!normalizedServices.includes(trimmed as ServiceOption)) {
        normalizedServices.push(trimmed as ServiceOption);
      }
    }

    const errors: Record<string, string> = {};

    if (fullName.length < 2 || fullName.length > MAX_LENGTHS.fullName) {
      errors.fullName = 'Please enter your full name (2–100 characters).';
    }

    const phoneDigits = (phone.match(PHONE_DIGITS_REGEX) || []).length;
    if (phone.length > MAX_LENGTHS.phone || phoneDigits < 7 || phoneDigits > 15) {
      errors.phone = 'Please enter a valid phone number.';
    }

    if (email.length > MAX_LENGTHS.email || !EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (company.length > MAX_LENGTHS.company) {
      errors.company = 'Company name must be 120 characters or fewer.';
    }

    if (!businessIndustry || !ALLOWED_INDUSTRIES.has(businessIndustry)) {
      errors.businessIndustry = 'Please select the type of business you operate.';
    } else if (
      businessIndustry === 'Other' &&
      (otherIndustry.length < 2 || otherIndustry.length > MAX_LENGTHS.otherIndustry)
    ) {
      errors.otherIndustry = 'Please specify your business type (2–100 characters).';
    }

    if (
      !Array.isArray(body.services) ||
      hasInvalidService ||
      normalizedServices.length === 0
    ) {
      errors.services = 'Please select at least one service.';
    }

    if (!monthlyBudget || !ALLOWED_BUDGETS.has(monthlyBudget)) {
      errors.monthlyBudget = 'Please select your approximate monthly marketing budget.';
    }

    if (!startingTimeline || !ALLOWED_TIMELINES.has(startingTimeline)) {
      errors.startingTimeline = 'Please select when you are planning to start.';
    }

    if (details.length < 10 || details.length > MAX_LENGTHS.details) {
      errors.details =
        'Please share a brief overview of your project (10–2000 characters).';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, message: 'Please review the highlighted fields.', errors },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const validIndustry = businessIndustry as BusinessIndustryOption;
    const resolvedOtherIndustry =
      validIndustry === 'Other' ? otherIndustry : null;
    const resolvedIndustry =
      validIndustry === 'Other' && resolvedOtherIndustry
        ? `Other (${resolvedOtherIndustry})`
        : validIndustry;

    const referenceId = `CM-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const receivedAt = new Date().toISOString();

    const storedRecord = saveEnquiryRecord({
      referenceId,
      receivedAt,
      fullName,
      phone,
      email,
      company: company || null,
      businessIndustry: validIndustry,
      otherIndustry: resolvedOtherIndustry,
      resolvedIndustry,
      services: normalizedServices,
      monthlyBudget: monthlyBudget as MonthlyBudgetOption,
      startingTimeline: startingTimeline as StartingTimelineOption,
      details,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId: storedRecord.referenceId,
        receivedAt: storedRecord.receivedAt,
        summary: {
          fullName: storedRecord.fullName,
          company: storedRecord.company,
          businessIndustry: storedRecord.businessIndustry,
          otherIndustry: storedRecord.otherIndustry,
          resolvedIndustry: storedRecord.resolvedIndustry,
          services: storedRecord.services,
          monthlyBudget: storedRecord.monthlyBudget,
          startingTimeline: storedRecord.startingTimeline,
        },
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to process your enquiry right now. Please try again.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
