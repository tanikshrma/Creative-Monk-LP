import { NextRequest, NextResponse } from 'next/server';
import {
  SERVICE_BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  type ServiceOption,
} from '@/lib/agency-data';

interface EnquiryPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  details?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_REGEX = /\d/g;
const ALLOWED_SERVICES = new Set<string>(SERVICE_OPTIONS);
const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

const MAX_LENGTHS = {
  fullName: 100,
  phone: 30,
  email: 150,
  company: 120,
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
    const service = typeof body.service === 'string' ? body.service.trim() : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
    const details = typeof body.details === 'string' ? body.details.trim() : '';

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

    if (!service || !ALLOWED_SERVICES.has(service)) {
      errors.service = 'Please select a service.';
    } else {
      const allowedBudgets = SERVICE_BUDGET_OPTIONS[service as ServiceOption];
      if (!budget || !allowedBudgets.includes(budget)) {
        errors.budget = 'Please select a budget range for the chosen service.';
      }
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

    const referenceId = `CM-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          fullName,
          company: company || null,
          service,
          budget,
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
