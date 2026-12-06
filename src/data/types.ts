export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  featured?: boolean;
  ctaLabel: string;
}

export interface ProcessStep {
  step: number;
  code: string;
  title: string;
  shortTitle: string;
  phase: 'Discovery' | 'Design' | 'Engineering' | 'Launch';
  duration: string;
  summary: string;
  activities: string[];
  deliverables: string[];
  tools: string[];
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Mobile & Tools';
  iconKey: string;
  learning?: boolean;
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  items: { name: string; learning?: boolean }[];
}

export interface ProjectCaseStudy {
  challenge: string;
  solution: string;
  architecture: string[];
  outcomes: { label: string; value: string }[];
  clientType: string;
  timeline: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: 'Live' | 'Client Work' | 'In Development' | 'Planned' | 'Shipped';
  mediaType?: 'screenshot' | 'video';
  overview: string;
  image: string;
  imageAlt?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  videoUrl?: string;
  youtubeId?: string;
  primaryCtaLabel?: string;
  highlights?: string[];
  featured?: boolean;
  caseStudy?: ProjectCaseStudy;
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  priceUsd: string;
  billingNote: string;
  deliveryTime: string;
  description: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
}

export interface TestimonialItem {
  id: string;
  username: string;
  initials: string;
  avatarBg: string;
  country: string;
  flag: string;
  rating: number;
  projectTag: string;
  quote: string;
  verifiedUrl: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
}

export type InquiryStatus =
  | 'New'
  | 'Reviewing'
  | 'Contacted'
  | 'Proposal Sent'
  | 'Negotiation'
  | 'Accepted'
  | 'Rejected'
  | 'Converted';

export const INQUIRY_STATUSES: InquiryStatus[] = [
  'New',
  'Reviewing',
  'Contacted',
  'Proposal Sent',
  'Negotiation',
  'Accepted',
  'Rejected',
  'Converted',
];

export type ProposalStatus =
  | 'Draft'
  | 'Sent'
  | 'Under Review'
  | 'Accepted'
  | 'Declined'
  | 'Expired';

export const PROPOSAL_STATUSES: ProposalStatus[] = [
  'Draft',
  'Sent',
  'Under Review',
  'Accepted',
  'Declined',
  'Expired',
];

export interface CategoryRecord {
  id: string;
  name: string;
  slug: string;
  description: string;
  display_order: number;
  created_at?: string;
}

export interface AgencySettings {
  studio_name: string;
  availability_status: string;
  accepting_projects: boolean;
  response_sla: string;
  currency: string;
  hourly_rate_usd: number;
  contact_email: string;
}

export interface ProfileRecord {
  id: string;
  email: string | null;
  full_name: string;
  headline: string;
  bio: string;
  role: 'admin' | 'editor' | 'viewer';
  avatar_url: string | null;
  location: string;
  github_url: string | null;
  linkedin_url: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  youtube_url: string | null;
  resume_url: string | null;
  agency_settings: AgencySettings;
}

export interface InquiryRecord {
  id: string;
  reference_code: string;
  client_name: string;
  client_email: string;
  client_phone: string | null;
  company_name: string | null;
  project_type: string;
  package_id: string | null;
  budget_range: string;
  timeline: string;
  reference_website: string | null;
  project_description: string;
  status: InquiryStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
  inquiry_services?: { service_id: string; services?: { id: string; title: string } }[];
}

export interface ProposalRecord {
  id: string;
  inquiry_id: string;
  proposal_number: string;
  title: string;
  project_scope: string;
  deliverables: string[];
  quotation_amount_usd: number;
  estimated_delivery: string;
  valid_until: string | null;
  status: ProposalStatus;
  payment_status: 'Not Enabled' | 'Pending' | 'Paid' | 'Refunded';
  created_by: string | null;
  created_at: string;
  updated_at: string;
  inquiries?: {
    id: string;
    reference_code: string;
    client_name: string;
    client_email: string;
  };
}

export interface ContactRecord {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

