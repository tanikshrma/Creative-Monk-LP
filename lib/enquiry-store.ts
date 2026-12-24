import type {
  BusinessIndustryOption,
  MonthlyBudgetOption,
  ServiceOption,
  StartingTimelineOption,
} from '@/lib/agency-data';

export interface EnquiryRecord {
  referenceId: string;
  receivedAt: string;
  fullName: string;
  phone: string;
  email: string;
  company: string | null;
  businessIndustry: BusinessIndustryOption;
  otherIndustry: string | null;
  resolvedIndustry: string;
  services: ServiceOption[];
  monthlyBudget: MonthlyBudgetOption;
  startingTimeline: StartingTimelineOption;
  details: string | null;
}

const MAX_STORED_ENQUIRIES = 500;

const globalStore = globalThis as typeof globalThis & {
  __creativeMonkEnquiries?: EnquiryRecord[];
};

function getEnquiryBuffer(): EnquiryRecord[] {
  if (!globalStore.__creativeMonkEnquiries) {
    globalStore.__creativeMonkEnquiries = [];
  }
  return globalStore.__creativeMonkEnquiries;
}

export function saveEnquiryRecord(record: EnquiryRecord): EnquiryRecord {
  const buffer = getEnquiryBuffer();
  buffer.unshift(record);
  if (buffer.length > MAX_STORED_ENQUIRIES) {
    buffer.length = MAX_STORED_ENQUIRIES;
  }
  return record;
}
