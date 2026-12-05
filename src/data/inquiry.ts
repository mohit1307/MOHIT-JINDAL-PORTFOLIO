export interface InquiryDraft {
  service: string;
  selectedPackage: string;
  budget: string;
  details: string;
}

export const SERVICE_OPTIONS = [
  'Full-Stack Web Apps',
  'Business & SaaS Websites',
  'UI/UX & Design Systems',
  'APIs, Bug Fixes & Scaling',
];

export const PACKAGE_OPTIONS = [
  'Starter Website ($499)',
  'Growth Web App ($1,299)',
  'Custom Platform ($2,499+)',
  'Hourly / Bug Fix ($35/hr)',
];

export const BUDGET_OPTIONS = ['$400 – $800', '$800 – $1,500', '$1,500 – $2,500', '$2,500+'];
