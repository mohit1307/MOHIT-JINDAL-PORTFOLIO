import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Loader2,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { BUDGET_OPTIONS } from '../data/inquiry';
import type { PricingTier, ServiceItem } from '../data/types';
import type { PublicAgencyProfile } from '../hooks/useAgencyData';
import {
  isSupabaseConfigured,
  submitContactMessage,
  submitHireUsInquiry,
} from '../lib/supabase';
import { validateContactInput, validateInquiryInput } from '../lib/validation';
import { RevealBlock } from './MotionPrimitives';
import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from './TechIcon';

export interface HireUsDraft {
  projectType: string;
  serviceIds: string[];
  packageId: string | null;
  budgetRange: string;
  timeline: string;
  projectDescription: string;
}

interface ContactSectionProps {
  services: ServiceItem[];
  pricingPlans: PricingTier[];
  agencyProfile: PublicAgencyProfile;
  draft: HireUsDraft;
  onDraftChange: (patch: Partial<HireUsDraft>) => void;
  onOpenResume: () => void;
}

const PROJECT_TYPES = [
  'New Website',
  'Full-Stack Web App',
  'AI & Automation System',
  'UI/UX Redesign',
  'API Integration / Bug Fix',
];

export function ContactSection({
  services,
  pricingPlans,
  agencyProfile,
  draft,
  onDraftChange,
  onOpenResume,
}: ContactSectionProps) {
  const [activeTab, setActiveTab] = useState<'hire' | 'message'>('hire');
  const formMountTime = useRef<number>(0);

  useEffect(() => {
    formMountTime.current = Date.now();
  }, []);

  // Hire Us state
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [referenceWebsite, setReferenceWebsite] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submittingHire, setSubmittingHire] = useState(false);
  const [hireError, setHireError] = useState('');
  const [hireSuccess, setHireSuccess] = useState<{
    referenceCode: string;
    status: string;
  } | null>(null);

  // Quick Contact Message state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [messageText, setMessageText] = useState('');
  const [submittingContact, setSubmittingContact] = useState(false);
  const [contactError, setContactError] = useState('');
  const [contactSuccessId, setContactSuccessId] = useState<string | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);

  const contactEmail =
    agencyProfile.agency_settings?.contact_email || 'jindalm817@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const toggleServiceId = (id: string) => {
    const exists = draft.serviceIds.includes(id);
    const next = exists
      ? draft.serviceIds.filter((item) => item !== id)
      : [...draft.serviceIds, id];
    onDraftChange({ serviceIds: next });
  };

  const handleHireSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setHireError('');
    setHireSuccess(null);

    const validation = validateInquiryInput({
      clientName,
      clientEmail,
      clientPhone,
      companyName,
      projectType: draft.projectType,
      serviceIds: draft.serviceIds,
      packageId: draft.packageId,
      budgetRange: draft.budgetRange,
      timeline: draft.timeline,
      referenceWebsite,
      projectDescription: draft.projectDescription,
      honeypot,
    });

    if (!validation.valid || !validation.sanitized) {
      setHireError(validation.error ?? 'Please check your inquiry details.');
      return;
    }

    setSubmittingHire(true);
    const result = await submitHireUsInquiry({
      ...validation.sanitized,
      elapsedMs: Date.now() - formMountTime.current,
    });
    setSubmittingHire(false);

    if (!result.ok || !result.inquiry) {
      setHireError(result.error ?? 'Failed to submit inquiry to Supabase.');
      return;
    }

    setHireSuccess({
      referenceCode: result.inquiry.reference_code,
      status: result.inquiry.status,
    });
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setContactError('');
    setContactSuccessId(null);

    const validation = validateContactInput({
      senderName,
      senderEmail,
      subject,
      message: messageText,
      honeypot,
    });

    if (!validation.valid || !validation.sanitized) {
      setContactError(validation.error ?? 'Please check your message fields.');
      return;
    }

    setSubmittingContact(true);
    const result = await submitContactMessage({
      ...validation.sanitized,
      elapsedMs: Date.now() - formMountTime.current,
    });
    setSubmittingContact(false);

    if (!result.ok || !result.contact) {
      setContactError(result.error ?? 'Failed to save message to Supabase.');
      return;
    }

    setContactSuccessId(result.contact.id);
    setMessageText('');
  };

  return (
    <section id="contact" className="border-b border-white/[0.08]">
      <RevealBlock className="mx-auto max-w-6xl border-x border-white/[0.08]">
        {/* CTA Banner */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] bg-[#0c0c10] px-6 py-10 sm:px-10 lg:flex-row lg:items-center">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              // Hire Us &amp; Project Inquiry
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Have an interesting project or opportunity? Let&apos;s build something meaningful.
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                {agencyProfile.agency_settings?.response_sla || 'Response within 24h'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Custom USD Quotations &amp; Scope Proposals
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                {isSupabaseConfigured ? 'Live PostgreSQL Backend' : 'Supabase Backend Ready'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 border border-white/[0.1] bg-[#09090b] px-4 py-3">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <div className="text-xs">
              <div className="font-semibold text-zinc-100">{agencyProfile.full_name}</div>
              <div className="inline-flex items-center gap-1 text-zinc-400">
                <MapPin className="h-3 w-3" /> {agencyProfile.location} · Remote Worldwide
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <div className="flex flex-col justify-between border-b border-white/[0.08] p-6 sm:p-10 lg:col-span-4 lg:border-b-0 lg:border-r">
            <div>
              <h3 className="font-display text-xl font-bold text-zinc-50">Direct Channels</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                Submit a structured Hire Us inquiry for a custom proposal, or send a quick direct
                message.
              </p>

              {/* Direct Email Card */}
              <div className="mt-6 border border-white/[0.09] bg-[#0c0c10] p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Direct Email
                </span>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${contactEmail}`}
                    title={`Send email to ${contactEmail}`}
                    aria-label={`Send email to ${contactEmail}`}
                    className="inline-flex items-center gap-2 truncate text-xs font-medium text-zinc-100 hover:underline sm:text-sm"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-zinc-400" />
                    <span className="truncate">{contactEmail}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 border border-white/[0.1] bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social & Contact Links (All 6 Platforms) */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={`mailto:${contactEmail}`}
                  title={`Email ${contactEmail}`}
                  aria-label={`Email Mohit Jindal at ${contactEmail}`}
                  className="flex items-center justify-between border border-white/[0.09] bg-[#0c0c10] px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </span>
                  <ArrowRight className="h-3 w-3 text-zinc-500" />
                </a>
                <a
                  href={agencyProfile.github_url || 'https://github.com/mohit1307'}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub Profile"
                  aria-label="Visit Mohit Jindal on GitHub"
                  className="flex items-center justify-between border border-white/[0.09] bg-[#0c0c10] px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <GithubIcon className="h-4 w-4" />
                    GitHub
                  </span>
                  <ArrowRight className="h-3 w-3 text-zinc-500" />
                </a>
                <a
                  href={
                    agencyProfile.linkedin_url ||
                    'https://www.linkedin.com/in/mohit-jindal-95819621b/'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn Profile"
                  aria-label="Visit Mohit Jindal on LinkedIn"
                  className="flex items-center justify-between border border-white/[0.09] bg-[#0c0c10] px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <LinkedinIcon className="h-4 w-4" />
                    LinkedIn
                  </span>
                  <ArrowRight className="h-3 w-3 text-zinc-500" />
                </a>
                <a
                  href={
                    agencyProfile.facebook_url ||
                    'https://www.facebook.com/share/19ruCpyQsq/?mibextid=wwXIfr'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Facebook Profile"
                  aria-label="Visit Mohit Jindal on Facebook"
                  className="flex items-center justify-between border border-white/[0.09] bg-[#0c0c10] px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <FacebookIcon className="h-4 w-4" />
                    Facebook
                  </span>
                  <ArrowRight className="h-3 w-3 text-zinc-500" />
                </a>
                <a
                  href={
                    agencyProfile.youtube_url ||
                    'https://youtube.com/@codingwithmoji?si=PopqDHf7lKn7bryn'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  title="YouTube Channel"
                  aria-label="Visit Coding With Moji on YouTube"
                  className="flex items-center justify-between border border-white/[0.09] bg-[#0c0c10] px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <YoutubeIcon className="h-4 w-4" />
                    YouTube
                  </span>
                  <ArrowRight className="h-3 w-3 text-zinc-500" />
                </a>
                <a
                  href={
                    agencyProfile.instagram_url ||
                    'https://www.instagram.com/codeand_tech?evlk=MTJxdnY3NHpqcWU3&utm_source=qr'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram Profile"
                  aria-label="Visit Code and Tech on Instagram"
                  className="flex items-center justify-between border border-white/[0.09] bg-[#0c0c10] px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <InstagramIcon className="h-4 w-4" />
                    Instagram
                  </span>
                  <ArrowRight className="h-3 w-3 text-zinc-500" />
                </a>
              </div>

              <button
                type="button"
                onClick={onOpenResume}
                className="mt-3 flex w-full items-center justify-between border border-white/[0.12] bg-zinc-950 px-4 py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <FileDown className="h-4 w-4 text-zinc-400" />
                  View / Download Resume
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-zinc-400" />
              </button>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-5 font-mono text-xs text-zinc-500">
              <div className="flex items-center gap-2 text-zinc-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>
                  {agencyProfile.agency_settings?.availability_status || 'Available for Projects'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Hire Us & Quick Message Forms */}
          <div className="bg-[#09090b] p-6 sm:p-10 lg:col-span-8">
            {/* Mode Switcher */}
            <div className="mb-6 flex border border-white/[0.1] bg-[#0c0c10] p-1">
              <button
                type="button"
                onClick={() => setActiveTab('hire')}
                className={`flex-1 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'hire'
                    ? 'bg-zinc-50 text-zinc-950'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Hire Us — Project Inquiry
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('message')}
                className={`flex-1 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'message'
                    ? 'bg-zinc-50 text-zinc-950'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Quick Contact Message
              </button>
            </div>

            {/* Honeypot hidden field for anti-spam */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
            />

            {activeTab === 'hire' ? (
              hireSuccess ? (
                <div className="border border-emerald-500/25 bg-emerald-500/[0.04] p-7">
                  <div className="flex h-11 w-11 items-center justify-center border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="mt-5 font-display text-2xl font-bold text-zinc-50">
                    Inquiry Saved to Database
                  </h4>
                  <p className="mt-2 text-sm text-zinc-300">
                    Your project inquiry has been recorded with status{' '}
                    <span className="font-mono text-emerald-400">{hireSuccess.status}</span>.
                  </p>
                  <div className="mt-5 border border-white/[0.08] bg-[#09090b] p-4 font-mono text-xs text-zinc-300">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Reference Code:</span>
                      <span className="font-bold text-zinc-100">{hireSuccess.referenceCode}</span>
                    </div>
                    <div className="mt-2 flex justify-between">
                      <span className="text-zinc-500">Project Type:</span>
                      <span>{draft.projectType}</span>
                    </div>
                    <div className="mt-2 flex justify-between">
                      <span className="text-zinc-500">Budget (USD):</span>
                      <span className="text-emerald-400">{draft.budgetRange}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setHireSuccess(null);
                      onDraftChange({ projectDescription: '' });
                    }}
                    className="mt-6 border border-white/15 bg-zinc-950 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-white/35 hover:text-white cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleHireSubmit} noValidate className="space-y-4">
                  {/* Client Details */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="hire-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                      >
                        Full Name *
                      </label>
                      <input
                        id="hire-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="hire-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                      >
                        Email Address *
                      </label>
                      <input
                        id="hire-email"
                        type="email"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="hire-phone"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                      >
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="hire-phone"
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="+1 555 234 5678"
                        className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="hire-company"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                      >
                        Company / Startup (Optional)
                      </label>
                      <input
                        id="hire-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Acme Labs"
                        className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Project Type & Optional Package */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="hire-project-type"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                      >
                        Project Type *
                      </label>
                      <select
                        id="hire-project-type"
                        value={draft.projectType}
                        onChange={(e) => onDraftChange({ projectType: e.target.value })}
                        className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-zinc-200 focus:outline-none"
                      >
                        {PROJECT_TYPES.map((pt) => (
                          <option key={pt} value={pt}>
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="hire-package"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                      >
                        Preferred Package (USD)
                      </label>
                      <select
                        id="hire-package"
                        value={draft.packageId ?? ''}
                        onChange={(e) =>
                          onDraftChange({ packageId: e.target.value ? e.target.value : null })
                        }
                        className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-zinc-200 focus:outline-none"
                      >
                        <option value="">Custom Quotation</option>
                        {pricingPlans.map((plan) => (
                          <option key={plan.id} value={plan.id}>
                            {plan.name} ({plan.priceUsd})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Required Services Multi-Select */}
                  <div>
                    <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      Required Services *
                    </span>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {services.map((svc) => {
                        const checked = draft.serviceIds.includes(svc.id);
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => toggleServiceId(svc.id)}
                            aria-pressed={checked}
                            className={`flex items-center justify-between border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                              checked
                                ? 'border-zinc-100 bg-zinc-900 text-zinc-50'
                                : 'border-white/[0.1] bg-[#0c0c10] text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                            }`}
                          >
                            <span>{svc.title}</span>
                            <span
                              className={`flex h-4 w-4 items-center justify-center border ${
                                checked
                                  ? 'border-zinc-100 bg-zinc-50 text-zinc-950'
                                  : 'border-white/20'
                              }`}
                            >
                              {checked && <Check className="h-3 w-3" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget, Timeline, Reference URL */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="hire-budget"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                      >
                        Budget (USD) *
                      </label>
                      <select
                        id="hire-budget"
                        value={draft.budgetRange}
                        onChange={(e) => onDraftChange({ budgetRange: e.target.value })}
                        className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-zinc-200 focus:outline-none"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="hire-timeline"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                      >
                        Timeline *
                      </label>
                      <select
                        id="hire-timeline"
                        value={draft.timeline}
                        onChange={(e) => onDraftChange({ timeline: e.target.value })}
                        className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-zinc-200 focus:outline-none"
                      >
                        <option value="ASAP (1–2 Weeks)">ASAP (1–2 Weeks)</option>
                        <option value="2–4 Weeks">2–4 Weeks</option>
                        <option value="1–2 Months">1–2 Months</option>
                        <option value="Flexible / Ongoing">Flexible / Ongoing</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="hire-ref-url"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                      >
                        Reference Website
                      </label>
                      <input
                        id="hire-ref-url"
                        type="url"
                        value={referenceWebsite}
                        onChange={(e) => setReferenceWebsite(e.target.value)}
                        placeholder="https://example.com"
                        className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label
                      htmlFor="hire-description"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                    >
                      Project Description &amp; Requirements *
                    </label>
                    <textarea
                      id="hire-description"
                      rows={4}
                      value={draft.projectDescription}
                      onChange={(e) => onDraftChange({ projectDescription: e.target.value })}
                      placeholder="Describe your product goals, key features, user roles, or integrations needed..."
                      className="w-full resize-y border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
                    />
                  </div>

                  {hireError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{hireError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submittingHire}
                    className="inline-flex w-full items-center justify-center gap-2 bg-zinc-50 px-6 py-3.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {submittingHire ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting to Supabase...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )
            ) : contactSuccessId ? (
              <div className="border border-emerald-500/25 bg-emerald-500/[0.04] p-7">
                <div className="flex h-11 w-11 items-center justify-center border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="mt-5 font-display text-2xl font-bold text-zinc-50">
                  Message Saved
                </h4>
                <p className="mt-2 text-sm text-zinc-300">
                  Your contact message was stored in Supabase (ID:{' '}
                  <span className="font-mono text-zinc-100">{contactSuccessId.slice(0, 8)}</span>).
                </p>
                <button
                  type="button"
                  onClick={() => setContactSuccessId(null)}
                  className="mt-6 border border-white/15 bg-zinc-950 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-white/35 hover:text-white cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Collaboration, Internship, or Quick Question"
                    className="w-full border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Write your message here..."
                    className="w-full resize-y border border-white/[0.12] bg-[#0c0c10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
                  />
                </div>

                {contactError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{contactError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submittingContact}
                  className="inline-flex w-full items-center justify-center gap-2 bg-zinc-50 px-6 py-3.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {submittingContact ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Contact Message</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </RevealBlock>
    </section>
  );
}
