import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Check, Copy, MailCheck, Trash2, Upload } from 'lucide-react';
import type { ContactRecord, ProfileRecord } from '../../data/types';
import { getSupabaseClient } from '../../lib/supabase';

export interface MediaFileItem {
  name: string;
  publicUrl: string;
}

interface AdminOpsPanelProps {
  activeSection: 'media' | 'contacts' | 'settings';
  mediaFiles: MediaFileItem[];
  contacts: ContactRecord[];
  profile: ProfileRecord | null;
  onRefresh: () => Promise<void>;
  onError: (msg: string) => void;
}

export function AdminOpsPanel({
  activeSection,
  mediaFiles,
  contacts,
  profile,
  onRefresh,
  onError,
}: AdminOpsPanelProps) {
  const [uploading, setUploading] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  // Settings form
  const [fullName, setFullName] = useState(profile?.full_name ?? 'Mohit Jindal');
  const [headline, setHeadline] = useState(profile?.headline ?? '');
  const [location, setLocation] = useState(profile?.location ?? 'India');
  const [githubUrl, setGithubUrl] = useState(profile?.github_url ?? '');
  const [linkedinUrl, setLinkedinUrl] = useState(profile?.linkedin_url ?? '');
  const [instagramUrl, setInstagramUrl] = useState(profile?.instagram_url ?? '');
  const [facebookUrl, setFacebookUrl] = useState(profile?.facebook_url ?? '');
  const [youtubeUrl, setYoutubeUrl] = useState(profile?.youtube_url ?? '');
  const [resumeUrl, setResumeUrl] = useState(profile?.resume_url ?? '');
  const [studioName, setStudioName] = useState(
    profile?.agency_settings?.studio_name ?? 'Mohit Jindal Web Studio',
  );
  const [availabilityStatus, setAvailabilityStatus] = useState(
    profile?.agency_settings?.availability_status ?? 'Available for Projects',
  );
  const [contactEmail, setContactEmail] = useState(
    profile?.agency_settings?.contact_email ?? 'jindalm817@gmail.com',
  );
  const [hourlyRateUsd, setHourlyRateUsd] = useState(
    String(profile?.agency_settings?.hourly_rate_usd ?? 35),
  );
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const handleUploadMedia = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const client = getSupabaseClient();
    if (!file || !client) return;

    setUploading(true);
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const { error } = await client.storage.from('agency-media').upload(safeName, file, {
      upsert: false,
    });
    setUploading(false);
    if (error) {
      onError(error.message);
      return;
    }
    await onRefresh();
  };

  const handleDeleteMedia = async (name: string) => {
    const client = getSupabaseClient();
    if (!client) return;
    const { error } = await client.storage.from('agency-media').remove([name]);
    if (error) onError(error.message);
    else await onRefresh();
  };

  const handleCopyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch {
      setCopiedUrl(null);
    }
  };

  const handleToggleContactRead = async (id: string, isRead: boolean) => {
    const client = getSupabaseClient();
    if (!client) return;
    const { error } = await client.from('contacts').update({ is_read: !isRead }).eq('id', id);
    if (error) onError(error.message);
    else await onRefresh();
  };

  const handleDeleteContact = async (id: string) => {
    const client = getSupabaseClient();
    if (!client) return;
    const { error } = await client.from('contacts').delete().eq('id', id);
    if (error) onError(error.message);
    else await onRefresh();
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    const client = getSupabaseClient();
    if (!client || !profile) return;
    setSavingSettings(true);
    setSettingsSaved(false);

    const { error } = await client
      .from('profiles')
      .update({
        full_name: fullName.trim(),
        headline: headline.trim(),
        location: location.trim(),
        github_url: githubUrl.trim() || null,
        linkedin_url: linkedinUrl.trim() || null,
        instagram_url: instagramUrl.trim() || null,
        facebook_url: facebookUrl.trim() || null,
        youtube_url: youtubeUrl.trim() || null,
        resume_url: resumeUrl.trim() || null,
        agency_settings: {
          ...profile.agency_settings,
          studio_name: studioName.trim(),
          availability_status: availabilityStatus.trim(),
          contact_email: contactEmail.trim(),
          hourly_rate_usd: Number(hourlyRateUsd) || 35,
        },
      })
      .eq('id', profile.id);

    setSavingSettings(false);
    if (error) {
      onError(error.message);
      return;
    }
    setSettingsSaved(true);
    await onRefresh();
  };

  if (activeSection === 'media') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border border-white/[0.08] bg-[#0c0c10] p-5">
          <div>
            <h3 className="font-display text-base font-bold text-zinc-50">
              Media Manager (`agency-media` Storage Bucket)
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              Upload project thumbnails, case study images, or resume PDFs (max 5 MB).
            </p>
          </div>

          <label className="inline-flex items-center gap-2 bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 cursor-pointer">
            <Upload className="h-3.5 w-3.5" />
            <span>{uploading ? 'Uploading...' : 'Upload Asset'}</span>
            <input
              type="file"
              accept="image/*,application/pdf"
              disabled={uploading}
              onChange={(e) => void handleUploadMedia(e)}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mediaFiles.map((file) => (
            <div key={file.name} className="border border-white/[0.08] bg-[#0c0c10] p-4">
              <div className="aspect-video overflow-hidden border border-white/[0.06] bg-zinc-950">
                <img
                  src={file.publicUrl}
                  alt={file.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 truncate font-mono text-xs text-zinc-200">{file.name}</div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyUrl(file.publicUrl)}
                  className="inline-flex items-center gap-1 border border-white/10 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300 cursor-pointer"
                >
                  {copiedUrl === file.publicUrl ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" /> Copied URL
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy URL
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => void handleDeleteMedia(file.name)}
                  className="border border-white/10 bg-zinc-950 p-1.5 text-rose-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
          {mediaFiles.length === 0 && (
            <div className="col-span-full border border-white/[0.08] bg-[#0c0c10] p-10 text-center text-xs text-zinc-500">
              No uploaded files in `agency-media` bucket yet.
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activeSection === 'contacts') {
    return (
      <div className="space-y-3">
        {contacts.map((msg) => (
          <div
            key={msg.id}
            className={`border p-5 ${
              msg.is_read
                ? 'border-white/[0.08] bg-[#0c0c10]'
                : 'border-amber-400/25 bg-[#0e0e14]'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-zinc-100">{msg.sender_name}</span>
                  <span className="font-mono text-xs text-zinc-400">{msg.sender_email}</span>
                  {!msg.is_read && (
                    <span className="border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                      UNREAD
                    </span>
                  )}
                </div>
                <div className="mt-1 font-mono text-xs text-zinc-300">{msg.subject}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleToggleContactRead(msg.id, msg.is_read)}
                  className="inline-flex items-center gap-1 border border-white/10 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-300 cursor-pointer"
                >
                  <MailCheck className="h-3.5 w-3.5" />
                  <span>{msg.is_read ? 'Mark Unread' : 'Mark Read'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleDeleteContact(msg.id)}
                  className="border border-white/10 bg-zinc-950 p-1.5 text-rose-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-300">{msg.message}</p>
          </div>
        ))}
        {contacts.length === 0 && (
          <div className="border border-white/[0.08] bg-[#0c0c10] p-10 text-center text-xs text-zinc-500">
            No contact messages received yet.
          </div>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSaveSettings}
      className="max-w-3xl space-y-4 border border-white/[0.08] bg-[#0c0c10] p-6"
    >
      <h3 className="font-display text-lg font-bold text-zinc-50">
        Agency &amp; Profile Settings
      </h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
            Founder / Developer Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
            Studio Name
          </label>
          <input
            type="text"
            value={studioName}
            onChange={(e) => setStudioName(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
            Availability Status
          </label>
          <input
            type="text"
            value={availabilityStatus}
            onChange={(e) => setAvailabilityStatus(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
            Contact Email
          </label>
          <input
            type="email"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
            Hourly Rate (USD)
          </label>
          <input
            type="number"
            value={hourlyRateUsd}
            onChange={(e) => setHourlyRateUsd(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block font-mono text-[10px] uppercase text-zinc-400">
          Headline
        </label>
        <input
          type="text"
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="url"
          placeholder="GitHub URL"
          value={githubUrl}
          onChange={(e) => setGithubUrl(e.target.value)}
          className="border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
        />
        <input
          type="url"
          placeholder="LinkedIn URL"
          value={linkedinUrl}
          onChange={(e) => setLinkedinUrl(e.target.value)}
          className="border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
        />
        <input
          type="url"
          placeholder="Instagram URL"
          value={instagramUrl}
          onChange={(e) => setInstagramUrl(e.target.value)}
          className="border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
        />
        <input
          type="url"
          placeholder="Facebook URL"
          value={facebookUrl}
          onChange={(e) => setFacebookUrl(e.target.value)}
          className="border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
        />
        <input
          type="url"
          placeholder="YouTube URL"
          value={youtubeUrl}
          onChange={(e) => setYoutubeUrl(e.target.value)}
          className="border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
        />
      </div>

      <input
        type="url"
        placeholder="Resume Public URL (optional)"
        value={resumeUrl}
        onChange={(e) => setResumeUrl(e.target.value)}
        className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
      />

      {settingsSaved && (
        <p className="font-mono text-xs text-emerald-400">Settings saved to Supabase profiles.</p>
      )}

      <button
        type="submit"
        disabled={savingSettings}
        className="bg-zinc-50 px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 cursor-pointer"
      >
        {savingSettings ? 'Saving...' : 'Save Agency Settings'}
      </button>
    </form>
  );
}
