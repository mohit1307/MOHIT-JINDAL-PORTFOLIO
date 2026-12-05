import { useState, type FormEvent } from 'react';
import { CreditCard, Plus, Trash2 } from 'lucide-react';
import {
  PROPOSAL_STATUSES,
  type InquiryRecord,
  type ProposalRecord,
  type ProposalStatus,
} from '../../data/types';
import { paymentAdapter } from '../../lib/payments';
import { getSupabaseClient } from '../../lib/supabase';

interface AdminProposalsProps {
  proposals: ProposalRecord[];
  inquiries: InquiryRecord[];
  initialInquiry: InquiryRecord | null;
  adminUserId: string;
  onRefresh: () => Promise<void>;
  onError: (msg: string) => void;
}

export function AdminProposals({
  proposals,
  inquiries,
  initialInquiry,
  adminUserId,
  onRefresh,
  onError,
}: AdminProposalsProps) {
  const [inquiryId, setInquiryId] = useState(initialInquiry?.id || inquiries[0]?.id || '');
  const [title, setTitle] = useState(
    initialInquiry ? `${initialInquiry.project_type} Proposal` : '',
  );
  const [scope, setScope] = useState('');
  const [deliverablesText, setDeliverablesText] = useState(
    'Responsive Frontend\nBackend API & Database\nTesting & Deployment',
  );
  const [amountUsd, setAmountUsd] = useState('1299');
  const [estimatedDelivery, setEstimatedDelivery] = useState('3 Weeks');
  const [validUntil, setValidUntil] = useState('');
  const [saving, setSaving] = useState(false);

  const handleCreateProposal = async (e: FormEvent) => {
    e.preventDefault();
    const client = getSupabaseClient();
    if (!client) return;

    const numericAmount = Number(amountUsd);
    if (!inquiryId || !title.trim() || !scope.trim() || !(numericAmount > 0)) {
      onError('Select an inquiry and provide title, project scope, and valid USD amount > 0.');
      return;
    }

    const deliverables = deliverablesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const proposalNumber = `PRP-${Date.now().toString().slice(-6)}`;

    setSaving(true);
    const { error } = await client.from('proposals').insert({
      inquiry_id: inquiryId,
      proposal_number: proposalNumber,
      title: title.trim(),
      project_scope: scope.trim(),
      deliverables,
      quotation_amount_usd: numericAmount,
      estimated_delivery: estimatedDelivery.trim() || '2–4 Weeks',
      valid_until: validUntil || null,
      status: 'Draft',
      payment_status: 'Not Enabled',
      created_by: adminUserId,
    });

    if (!error) {
      await client.from('inquiries').update({ status: 'Proposal Sent' }).eq('id', inquiryId);
    }
    setSaving(false);

    if (error) {
      onError(error.message);
      return;
    }

    setTitle('');
    setScope('');
    await onRefresh();
  };

  const handleStatusUpdate = async (id: string, status: ProposalStatus) => {
    const client = getSupabaseClient();
    if (!client) return;
    const { error } = await client.from('proposals').update({ status }).eq('id', id);
    if (error) {
      onError(error.message);
      return;
    }
    await onRefresh();
  };

  const handleDelete = async (id: string) => {
    const client = getSupabaseClient();
    if (!client) return;
    const { error } = await client.from('proposals').delete().eq('id', id);
    if (error) {
      onError(error.message);
      return;
    }
    await onRefresh();
  };

  return (
    <div className="space-y-6">
      {/* Modular Payment Boundary Notice */}
      <div className="flex items-center justify-between border border-white/[0.08] bg-[#0c0c10] px-5 py-3 text-xs text-zinc-400">
        <div className="flex items-center gap-2.5">
          <CreditCard className="h-4 w-4 text-zinc-300" />
          <span>
            Payment Module Status:{' '}
            <code className="font-mono text-zinc-200">{paymentAdapter.providerName}</code> (v1
            custom quotations only)
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase text-amber-300">Payments Modular</span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Create Custom Proposal Form */}
        <form
          onSubmit={handleCreateProposal}
          className="space-y-4 border border-white/[0.08] bg-[#0c0c10] p-6 lg:col-span-5"
        >
          <div className="flex items-center gap-2 border-b border-white/[0.08] pb-3">
            <Plus className="h-4 w-4 text-zinc-200" />
            <h3 className="font-display text-base font-bold text-zinc-50">
              Create Custom Proposal
            </h3>
          </div>

          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
              Client Inquiry *
            </label>
            <select
              value={inquiryId}
              onChange={(e) => setInquiryId(e.target.value)}
              className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
            >
              <option value="">Select Inquiry...</option>
              {inquiries.map((inq) => (
                <option key={inq.id} value={inq.id}>
                  {inq.reference_code} — {inq.client_name} ({inq.project_type})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
              Proposal Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Custom Full-Stack SaaS Build"
              className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
                Quotation (USD) *
              </label>
              <input
                type="number"
                min="1"
                step="0.01"
                value={amountUsd}
                onChange={(e) => setAmountUsd(e.target.value)}
                className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
                Est. Delivery *
              </label>
              <input
                type="text"
                value={estimatedDelivery}
                onChange={(e) => setEstimatedDelivery(e.target.value)}
                placeholder="3 Weeks"
                className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
              Valid Until (Optional)
            </label>
            <input
              type="date"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
              className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
              Project Scope *
            </label>
            <textarea
              rows={3}
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              placeholder="Detailed architecture, milestones, and technical scope..."
              className="w-full border border-white/[0.12] bg-[#09090b] p-2.5 text-xs text-zinc-100"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
              Deliverables (One per line)
            </label>
            <textarea
              rows={3}
              value={deliverablesText}
              onChange={(e) => setDeliverablesText(e.target.value)}
              className="w-full border border-white/[0.12] bg-[#09090b] p-2.5 font-mono text-xs text-zinc-100"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-zinc-50 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 cursor-pointer"
          >
            {saving ? 'Saving Proposal...' : 'Save Quotation Proposal'}
          </button>
        </form>

        {/* Proposals List */}
        <div className="space-y-3 lg:col-span-7">
          {proposals.map((prop) => (
            <div key={prop.id} className="border border-white/[0.08] bg-[#0c0c10] p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {prop.proposal_number} · {prop.inquiries?.reference_code ?? 'Inquiry'} (
                    {prop.inquiries?.client_name ?? 'Client'})
                  </span>
                  <h4 className="mt-1 font-display text-base font-bold text-zinc-50">
                    {prop.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-lg font-bold text-emerald-400">
                    ${Number(prop.quotation_amount_usd).toLocaleString('en-US')} USD
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleDelete(prop.id)}
                    aria-label="Delete proposal"
                    className="border border-white/[0.1] bg-zinc-950 p-1.5 text-rose-400 hover:border-rose-500/40 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-zinc-300">{prop.project_scope}</p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3">
                <div className="font-mono text-[11px] text-zinc-400">
                  Delivery: {prop.estimated_delivery} · Payment: {prop.payment_status}
                </div>

                <select
                  value={prop.status}
                  onChange={(e) =>
                    void handleStatusUpdate(prop.id, e.target.value as ProposalStatus)
                  }
                  className="border border-white/[0.12] bg-[#09090b] px-2.5 py-1 font-mono text-xs text-zinc-200"
                >
                  {PROPOSAL_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}

          {proposals.length === 0 && (
            <div className="flex h-64 items-center justify-center border border-white/[0.08] bg-[#0c0c10] text-xs text-zinc-500">
              No custom proposals created yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
