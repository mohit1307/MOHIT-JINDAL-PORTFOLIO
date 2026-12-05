import { DollarSign, FileText, FolderKanban, Inbox, MessageSquare } from 'lucide-react';
import {
  INQUIRY_STATUSES,
  type ContactRecord,
  type InquiryRecord,
  type ProposalRecord,
} from '../../data/types';

interface AdminAnalyticsProps {
  inquiries: InquiryRecord[];
  proposals: ProposalRecord[];
  contacts: ContactRecord[];
  projectsCount: number;
  servicesCount: number;
  onNavigateTab: (tab: string) => void;
}

export function AdminAnalytics({
  inquiries,
  proposals,
  contacts,
  projectsCount,
  servicesCount,
  onNavigateTab,
}: AdminAnalyticsProps) {
  const totalPipelineUsd = proposals
    .filter((p) => p.status !== 'Declined' && p.status !== 'Expired')
    .reduce((sum, p) => sum + Number(p.quotation_amount_usd || 0), 0);

  const acceptedUsd = proposals
    .filter((p) => p.status === 'Accepted')
    .reduce((sum, p) => sum + Number(p.quotation_amount_usd || 0), 0);

  const unreadContacts = contacts.filter((c) => !c.is_read).length;
  const convertedCount = inquiries.filter(
    (i) => i.status === 'Accepted' || i.status === 'Converted',
  ).length;
  const conversionRate =
    inquiries.length > 0 ? Math.round((convertedCount / inquiries.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigateTab('inquiries')}
          className="bg-[#0c0c10] p-5 text-left transition-colors hover:bg-zinc-900 cursor-pointer"
        >
          <div className="flex items-center justify-between text-zinc-400">
            <span className="font-mono text-[11px] uppercase tracking-wider">Total Inquiries</span>
            <Inbox className="h-4 w-4" />
          </div>
          <div className="mt-3 font-display text-3xl font-bold text-zinc-50">
            {inquiries.length}
          </div>
          <div className="mt-1 text-xs text-zinc-400">{conversionRate}% accepted/converted</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('proposals')}
          className="bg-[#0c0c10] p-5 text-left transition-colors hover:bg-zinc-900 cursor-pointer"
        >
          <div className="flex items-center justify-between text-zinc-400">
            <span className="font-mono text-[11px] uppercase tracking-wider">
              Proposal Pipeline
            </span>
            <DollarSign className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-3 font-display text-3xl font-bold text-zinc-50">
            ${totalPipelineUsd.toLocaleString('en-US')}
          </div>
          <div className="mt-1 text-xs text-emerald-400">
            ${acceptedUsd.toLocaleString('en-US')} accepted USD
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('contacts')}
          className="bg-[#0c0c10] p-5 text-left transition-colors hover:bg-zinc-900 cursor-pointer"
        >
          <div className="flex items-center justify-between text-zinc-400">
            <span className="font-mono text-[11px] uppercase tracking-wider">
              Contact Messages
            </span>
            <MessageSquare className="h-4 w-4" />
          </div>
          <div className="mt-3 font-display text-3xl font-bold text-zinc-50">
            {contacts.length}
          </div>
          <div className="mt-1 text-xs text-amber-300">{unreadContacts} unread</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('projects')}
          className="bg-[#0c0c10] p-5 text-left transition-colors hover:bg-zinc-900 cursor-pointer"
        >
          <div className="flex items-center justify-between text-zinc-400">
            <span className="font-mono text-[11px] uppercase tracking-wider">Catalog Items</span>
            <FolderKanban className="h-4 w-4" />
          </div>
          <div className="mt-3 font-display text-3xl font-bold text-zinc-50">{projectsCount}</div>
          <div className="mt-1 text-xs text-zinc-400">{servicesCount} active services</div>
        </button>
      </div>

      {/* Inquiry Funnel Breakdown (All 8 Statuses) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-white/[0.08] bg-[#0c0c10] p-6 lg:col-span-7">
          <h3 className="font-display text-base font-bold text-zinc-100">
            Inquiry Pipeline by Status
          </h3>
          <div className="mt-5 space-y-3">
            {INQUIRY_STATUSES.map((status) => {
              const count = inquiries.filter((i) => i.status === status).length;
              const pct = inquiries.length > 0 ? Math.round((count / inquiries.length) * 100) : 0;
              return (
                <div key={status}>
                  <div className="flex justify-between font-mono text-xs text-zinc-300">
                    <span>{status}</span>
                    <span>
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full bg-zinc-900">
                    <div
                      className="h-full bg-zinc-200 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border border-white/[0.08] bg-[#0c0c10] p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-zinc-100">Recent Inquiries</h3>
            <FileText className="h-4 w-4 text-zinc-500" />
          </div>

          <div className="mt-4 divide-y divide-white/[0.07]">
            {inquiries.slice(0, 5).map((inq) => (
              <div key={inq.id} className="py-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-zinc-100">{inq.client_name}</span>
                  <span className="border border-white/15 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                    {inq.status}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                  <span>{inq.project_type}</span>
                  <span>{inq.budget_range}</span>
                </div>
              </div>
            ))}
            {inquiries.length === 0 && (
              <p className="py-6 text-center text-xs text-zinc-500">
                No inquiries recorded yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
