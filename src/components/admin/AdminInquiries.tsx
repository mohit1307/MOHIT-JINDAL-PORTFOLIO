import { useState } from 'react';
import { ExternalLink, FilePlus2, Search, Trash2 } from 'lucide-react';
import { INQUIRY_STATUSES, type InquiryRecord, type InquiryStatus } from '../../data/types';
import { getSupabaseClient } from '../../lib/supabase';

interface AdminInquiriesProps {
  inquiries: InquiryRecord[];
  onRefresh: () => Promise<void>;
  onCreateProposal: (inquiry: InquiryRecord) => void;
  onError: (msg: string) => void;
}

export function AdminInquiries({
  inquiries,
  onRefresh,
  onCreateProposal,
  onError,
}: AdminInquiriesProps) {
  const [filterStatus, setFilterStatus] = useState<'All' | InquiryStatus>('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<InquiryRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [saving, setSaving] = useState(false);

  const visible = inquiries.filter((item) => {
    const matchesStatus = filterStatus === 'All' || item.status === filterStatus;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.client_name.toLowerCase().includes(q) ||
      item.client_email.toLowerCase().includes(q) ||
      item.reference_code.toLowerCase().includes(q) ||
      item.project_type.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleSelect = (inq: InquiryRecord) => {
    setSelected(inq);
    setNotesDraft(inq.admin_notes || '');
  };

  const handleStatusChange = async (id: string, status: InquiryStatus) => {
    const client = getSupabaseClient();
    if (!client) return;
    setSaving(true);
    const { error } = await client.from('inquiries').update({ status }).eq('id', id);
    setSaving(false);
    if (error) {
      onError(error.message);
      return;
    }
    if (selected?.id === id) {
      setSelected({ ...selected, status });
    }
    await onRefresh();
  };

  const handleSaveNotes = async () => {
    if (!selected) return;
    const client = getSupabaseClient();
    if (!client) return;
    setSaving(true);
    const { error } = await client
      .from('inquiries')
      .update({ admin_notes: notesDraft })
      .eq('id', selected.id);
    setSaving(false);
    if (error) {
      onError(error.message);
      return;
    }
    await onRefresh();
  };

  const handleDelete = async (id: string) => {
    const client = getSupabaseClient();
    if (!client) return;
    setSaving(true);
    const { error } = await client.from('inquiries').delete().eq('id', id);
    setSaving(false);
    if (error) {
      onError(error.message);
      return;
    }
    if (selected?.id === id) setSelected(null);
    await onRefresh();
  };

  return (
    <div className="space-y-5">
      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-3 border border-white/[0.08] bg-[#0c0c10] p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by client name, email, reference code, or project type..."
            className="w-full border border-white/[0.1] bg-[#09090b] py-2 pr-3 pl-9 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-300 focus:outline-none"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as 'All' | InquiryStatus)}
          className="border border-white/[0.1] bg-[#09090b] px-3 py-2 font-mono text-xs text-zinc-200 focus:border-zinc-300 focus:outline-none"
        >
          <option value="All">All Statuses ({inquiries.length})</option>
          {INQUIRY_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st} ({inquiries.filter((i) => i.status === st).length})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Inquiries Table */}
        <div className="overflow-x-auto border border-white/[0.08] bg-[#0c0c10] lg:col-span-7">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/[0.08] bg-[#09090b] font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="px-4 py-3">Ref / Client</th>
                <th className="px-4 py-3">Scope / Budget</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {visible.map((inq) => (
                <tr
                  key={inq.id}
                  onClick={() => handleSelect(inq)}
                  className={`cursor-pointer transition-colors ${
                    selected?.id === inq.id ? 'bg-white/[0.05]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="font-mono text-[10px] text-zinc-500">{inq.reference_code}</div>
                    <div className="font-semibold text-zinc-100">{inq.client_name}</div>
                    <div className="text-[11px] text-zinc-400">{inq.client_email}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-zinc-200">{inq.project_type}</div>
                    <div className="font-mono text-[11px] text-emerald-400">
                      {inq.budget_range}
                    </div>
                  </td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={inq.status}
                      disabled={saving}
                      onChange={(e) =>
                        void handleStatusChange(inq.id, e.target.value as InquiryStatus)
                      }
                      className="border border-white/[0.12] bg-[#09090b] px-2 py-1 font-mono text-[11px] text-zinc-200"
                    >
                      {INQUIRY_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        title="Create Custom Proposal"
                        onClick={() => onCreateProposal(inq)}
                        className="border border-white/[0.12] bg-zinc-950 p-1.5 text-zinc-300 hover:border-white/30 hover:text-white cursor-pointer"
                      >
                        <FilePlus2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        title="Delete Inquiry"
                        onClick={() => void handleDelete(inq.id)}
                        className="border border-white/[0.12] bg-zinc-950 p-1.5 text-rose-400 hover:border-rose-500/40 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-zinc-500">
                    No matching inquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Selected Inquiry Inspector */}
        <div className="border border-white/[0.08] bg-[#0c0c10] p-5 lg:col-span-5">
          {selected ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between border-b border-white/[0.08] pb-3">
                <div>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {selected.reference_code}
                  </span>
                  <h3 className="font-display text-lg font-bold text-zinc-50">
                    {selected.client_name}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {selected.client_email}
                    {selected.client_phone ? ` · ${selected.client_phone}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onCreateProposal(selected)}
                  className="inline-flex items-center gap-1.5 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 cursor-pointer"
                >
                  <FilePlus2 className="h-3.5 w-3.5" />
                  <span>Create Proposal</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="border border-white/[0.07] bg-[#09090b] p-2.5">
                  <span className="text-[10px] text-zinc-500">Company</span>
                  <div className="mt-0.5 text-zinc-200">{selected.company_name || '—'}</div>
                </div>
                <div className="border border-white/[0.07] bg-[#09090b] p-2.5">
                  <span className="text-[10px] text-zinc-500">Timeline</span>
                  <div className="mt-0.5 text-zinc-200">{selected.timeline}</div>
                </div>
              </div>

              {selected.reference_website && (
                <a
                  href={selected.reference_website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-400 hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{selected.reference_website}</span>
                </a>
              )}

              {selected.inquiry_services && selected.inquiry_services.length > 0 && (
                <div>
                  <span className="font-mono text-[10px] uppercase text-zinc-500">
                    Requested Services
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {selected.inquiry_services.map((link) => (
                      <span
                        key={link.service_id}
                        className="border border-white/[0.1] bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {link.services?.title ?? link.service_id}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <span className="font-mono text-[10px] uppercase text-zinc-500">
                  Project Description
                </span>
                <p className="mt-1.5 border border-white/[0.07] bg-[#09090b] p-3 text-xs leading-relaxed text-zinc-300">
                  {selected.project_description}
                </p>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase text-zinc-500">
                  Admin Internal Notes
                </label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  className="w-full border border-white/[0.1] bg-[#09090b] p-2.5 text-xs text-zinc-100 focus:border-zinc-300 focus:outline-none"
                />
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSaveNotes()}
                  className="mt-2 border border-white/15 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-white/35 cursor-pointer"
                >
                  Save Notes
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-64 items-center justify-center text-xs text-zinc-500">
              Select an inquiry row to inspect details, notes, and create proposals.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
