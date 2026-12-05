import { useState, type FormEvent } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { CategoryRecord } from '../../data/types';
import { getSupabaseClient } from '../../lib/supabase';

export interface AdminProjectRow {
  id: string;
  category_id: string | null;
  index_code: string;
  title: string;
  slug: string;
  subtitle: string;
  status: 'In Development' | 'Planned' | 'Shipped';
  overview: string;
  thumbnail_url: string | null;
  live_url: string | null;
  github_url: string | null;
  is_published: boolean;
  project_technologies?: { name: string }[];
}

export interface AdminServiceRow {
  id: string;
  slug: string;
  index_code: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  is_featured: boolean;
  is_active: boolean;
}

export interface AdminPricingRow {
  id: string;
  slug: string;
  name: string;
  badge: string | null;
  price_usd: number;
  price_label: string;
  billing_note: string;
  delivery_time: string;
  description: string;
  features: string[];
  is_popular: boolean;
  is_active: boolean;
}

export interface AdminTestimonialRow {
  id: string;
  client_name: string;
  username: string;
  country: string;
  flag: string;
  rating: number;
  project_tag: string;
  quote: string;
  is_published: boolean;
}

interface AdminContentPanelProps {
  activeSection: 'projects' | 'categories' | 'services' | 'pricing' | 'testimonials';
  projects: AdminProjectRow[];
  categories: CategoryRecord[];
  services: AdminServiceRow[];
  pricingPlans: AdminPricingRow[];
  testimonials: AdminTestimonialRow[];
  onRefresh: () => Promise<void>;
  onError: (msg: string) => void;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function AdminContentPanel({
  activeSection,
  projects,
  categories,
  services,
  pricingPlans,
  testimonials,
  onRefresh,
  onError,
}: AdminContentPanelProps) {
  // Project form
  const [projTitle, setProjTitle] = useState('');
  const [projSubtitle, setProjSubtitle] = useState('');
  const [projCategoryId, setProjCategoryId] = useState(categories[0]?.id ?? '');
  const [projStatus, setProjStatus] = useState<'In Development' | 'Planned' | 'Shipped'>(
    'In Development',
  );
  const [projOverview, setProjOverview] = useState('');
  const [projThumb, setProjThumb] = useState('');
  const [projLiveUrl, setProjLiveUrl] = useState('');
  const [projGithubUrl, setProjGithubUrl] = useState('');
  const [projTechs, setProjTechs] = useState('React, TypeScript, Supabase');

  // Category form
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');

  // Service form
  const [svcTitle, setSvcTitle] = useState('');
  const [svcTagline, setSvcTagline] = useState('');
  const [svcDesc, setSvcDesc] = useState('');
  const [svcDeliverables, setSvcDeliverables] = useState('Clean UI\nREST API\nDeployment');

  // Pricing form
  const [planName, setPlanName] = useState('');
  const [planPrice, setPlanPrice] = useState('999');
  const [planDelivery, setPlanDelivery] = useState('2 Weeks');
  const [planDesc, setPlanDesc] = useState('');
  const [planFeatures, setPlanFeatures] = useState('Responsive Design\nSupabase Backend\nSEO Setup');

  // Testimonial form
  const [revName, setRevName] = useState('');
  const [revCountry, setRevCountry] = useState('United States');
  const [revRating, setRevRating] = useState('5.0');
  const [revTag, setRevTag] = useState('Full-Stack App');
  const [revQuote, setRevQuote] = useState('');

  const [saving, setSaving] = useState(false);

  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    const client = getSupabaseClient();
    if (!client || !projTitle.trim() || !projOverview.trim()) {
      onError('Project title and overview are required.');
      return;
    }
    setSaving(true);
    const { data, error } = await client
      .from('projects')
      .insert({
        category_id: projCategoryId || null,
        index_code: String(projects.length + 1).padStart(2, '0'),
        title: projTitle.trim(),
        slug: `${slugify(projTitle)}-${Date.now().toString().slice(-4)}`,
        subtitle: projSubtitle.trim() || 'Full-Stack Project',
        status: projStatus,
        overview: projOverview.trim(),
        thumbnail_url: projThumb.trim() || null,
        live_url: projLiveUrl.trim() || null,
        github_url: projGithubUrl.trim() || null,
        is_published: true,
        display_order: projects.length + 1,
      })
      .select('id')
      .single();

    if (!error && data) {
      const techs = projTechs
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      if (techs.length > 0) {
        await client.from('project_technologies').insert(
          techs.map((name, idx) => ({
            project_id: data.id,
            name,
            display_order: idx + 1,
          })),
        );
      }
    }

    setSaving(false);
    if (error) {
      onError(error.message);
      return;
    }
    setProjTitle('');
    setProjOverview('');
    await onRefresh();
  };

  const handleToggleProjectPublish = async (id: string, current: boolean) => {
    const client = getSupabaseClient();
    if (!client) return;
    const { error } = await client
      .from('projects')
      .update({ is_published: !current })
      .eq('id', id);
    if (error) onError(error.message);
    else await onRefresh();
  };

  const handleDeleteRow = async (table: string, id: string) => {
    const client = getSupabaseClient();
    if (!client) return;
    const { error } = await client.from(table).delete().eq('id', id);
    if (error) onError(error.message);
    else await onRefresh();
  };

  const handleAddCategory = async (e: FormEvent) => {
    e.preventDefault();
    const client = getSupabaseClient();
    if (!client || !catName.trim()) {
      onError('Category name is required.');
      return;
    }
    setSaving(true);
    const { error } = await client.from('project_categories').insert({
      name: catName.trim(),
      slug: slugify(catName),
      description: catDesc.trim(),
      display_order: categories.length + 1,
    });
    setSaving(false);
    if (error) onError(error.message);
    else {
      setCatName('');
      setCatDesc('');
      await onRefresh();
    }
  };

  const handleAddService = async (e: FormEvent) => {
    e.preventDefault();
    const client = getSupabaseClient();
    if (!client || !svcTitle.trim() || !svcDesc.trim()) {
      onError('Service title and description are required.');
      return;
    }
    setSaving(true);
    const { error } = await client.from('services').insert({
      slug: `${slugify(svcTitle)}-${Date.now().toString().slice(-4)}`,
      index_code: String(services.length + 1).padStart(2, '0'),
      title: svcTitle.trim(),
      tagline: svcTagline.trim(),
      description: svcDesc.trim(),
      deliverables: svcDeliverables
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      is_active: true,
      display_order: services.length + 1,
    });
    setSaving(false);
    if (error) onError(error.message);
    else {
      setSvcTitle('');
      setSvcDesc('');
      await onRefresh();
    }
  };

  const handleAddPricing = async (e: FormEvent) => {
    e.preventDefault();
    const client = getSupabaseClient();
    const num = Number(planPrice);
    if (!client || !planName.trim() || !(num >= 0)) {
      onError('Plan name and valid USD price are required.');
      return;
    }
    setSaving(true);
    const { error } = await client.from('pricing_plans').insert({
      slug: `${slugify(planName)}-${Date.now().toString().slice(-4)}`,
      name: planName.trim(),
      price_usd: num,
      price_label: `$${num.toLocaleString('en-US')}`,
      billing_note: 'One-time · USD',
      delivery_time: planDelivery.trim() || '2 Weeks',
      description: planDesc.trim() || 'Custom development package',
      features: planFeatures
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      is_active: true,
      display_order: pricingPlans.length + 1,
    });
    setSaving(false);
    if (error) onError(error.message);
    else {
      setPlanName('');
      setPlanDesc('');
      await onRefresh();
    }
  };

  const handleAddTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    const client = getSupabaseClient();
    if (!client || !revName.trim() || !revQuote.trim()) {
      onError('Client name and testimonial quote are required.');
      return;
    }
    setSaving(true);
    const { error } = await client.from('testimonials').insert({
      client_name: revName.trim(),
      username: revName.trim().toLowerCase().replace(/\s+/g, '_'),
      country: revCountry.trim() || 'Global',
      flag: '🌐',
      rating: Number(revRating) || 5.0,
      project_tag: revTag.trim() || 'Web Build',
      quote: revQuote.trim(),
      is_published: true,
      display_order: testimonials.length + 1,
    });
    setSaving(false);
    if (error) onError(error.message);
    else {
      setRevName('');
      setRevQuote('');
      await onRefresh();
    }
  };

  if (activeSection === 'projects') {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleAddProject}
          className="space-y-3 border border-white/[0.08] bg-[#0c0c10] p-5 lg:col-span-5"
        >
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-zinc-50">
            <Plus className="h-4 w-4" /> Add Project
          </h3>
          <input
            type="text"
            placeholder="Project Title *"
            value={projTitle}
            onChange={(e) => setProjTitle(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
          <input
            type="text"
            placeholder="Subtitle (e.g., Full-Stack | AI Automation)"
            value={projSubtitle}
            onChange={(e) => setProjSubtitle(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={projCategoryId}
              onChange={(e) => setProjCategoryId(e.target.value)}
              className="border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
            >
              <option value="">No Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <select
              value={projStatus}
              onChange={(e) =>
                setProjStatus(e.target.value as 'In Development' | 'Planned' | 'Shipped')
              }
              className="border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
            >
              <option value="In Development">In Development</option>
              <option value="Planned">Planned</option>
              <option value="Shipped">Shipped</option>
            </select>
          </div>
          <input
            type="text"
            placeholder="Thumbnail URL (or Media Storage URL)"
            value={projThumb}
            onChange={(e) => setProjThumb(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
          <input
            type="text"
            placeholder="Live Demo URL"
            value={projLiveUrl}
            onChange={(e) => setProjLiveUrl(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
          <input
            type="text"
            placeholder="GitHub Repo URL"
            value={projGithubUrl}
            onChange={(e) => setProjGithubUrl(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
          <input
            type="text"
            placeholder="Technologies (comma-separated)"
            value={projTechs}
            onChange={(e) => setProjTechs(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
          <textarea
            rows={3}
            placeholder="Overview *"
            value={projOverview}
            onChange={(e) => setProjOverview(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] p-2.5 text-xs text-zinc-100"
          />
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-zinc-50 py-2.5 text-xs font-semibold text-zinc-950 cursor-pointer"
          >
            Save Project
          </button>
        </form>

        <div className="space-y-3 lg:col-span-7">
          {projects.map((p) => (
            <div
              key={p.id}
              className="flex items-start justify-between gap-4 border border-white/[0.08] bg-[#0c0c10] p-4"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500">
                  <span>{p.index_code}</span>
                  <span>·</span>
                  <span>{p.status}</span>
                </div>
                <h4 className="mt-1 font-display text-sm font-bold text-zinc-100">{p.title}</h4>
                <p className="mt-1 line-clamp-2 text-xs text-zinc-400">{p.overview}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleToggleProjectPublish(p.id, p.is_published)}
                  className={`border px-2.5 py-1 font-mono text-[10px] cursor-pointer ${
                    p.is_published
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                      : 'border-white/10 bg-zinc-950 text-zinc-400'
                  }`}
                >
                  {p.is_published ? 'Published' : 'Hidden'}
                </button>
                <button
                  type="button"
                  onClick={() => void handleDeleteRow('projects', p.id)}
                  className="border border-white/10 bg-zinc-950 p-1.5 text-rose-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeSection === 'categories') {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleAddCategory}
          className="space-y-3 border border-white/[0.08] bg-[#0c0c10] p-5 lg:col-span-4"
        >
          <h3 className="font-display text-base font-bold text-zinc-50">Add Category</h3>
          <input
            type="text"
            placeholder="Category Name *"
            value={catName}
            onChange={(e) => setCatName(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
          <textarea
            rows={2}
            placeholder="Description"
            value={catDesc}
            onChange={(e) => setCatDesc(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] p-2.5 text-xs text-zinc-100"
          />
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-zinc-50 py-2 text-xs font-semibold text-zinc-950 cursor-pointer"
          >
            Save Category
          </button>
        </form>
        <div className="space-y-2 lg:col-span-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between border border-white/[0.08] bg-[#0c0c10] p-4"
            >
              <div>
                <div className="font-semibold text-zinc-100">{cat.name}</div>
                <div className="font-mono text-[11px] text-zinc-500">/{cat.slug}</div>
              </div>
              <button
                type="button"
                onClick={() => void handleDeleteRow('project_categories', cat.id)}
                className="border border-white/10 bg-zinc-950 p-1.5 text-rose-400 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeSection === 'services') {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleAddService}
          className="space-y-3 border border-white/[0.08] bg-[#0c0c10] p-5 lg:col-span-5"
        >
          <h3 className="font-display text-base font-bold text-zinc-50">Add Service</h3>
          <input
            type="text"
            placeholder="Service Title *"
            value={svcTitle}
            onChange={(e) => setSvcTitle(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
          <input
            type="text"
            placeholder="Tagline"
            value={svcTagline}
            onChange={(e) => setSvcTagline(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
          <textarea
            rows={3}
            placeholder="Description *"
            value={svcDesc}
            onChange={(e) => setSvcDesc(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] p-2.5 text-xs text-zinc-100"
          />
          <textarea
            rows={3}
            placeholder="Deliverables (one per line)"
            value={svcDeliverables}
            onChange={(e) => setSvcDeliverables(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] p-2.5 font-mono text-xs text-zinc-100"
          />
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-zinc-50 py-2 text-xs font-semibold text-zinc-950 cursor-pointer"
          >
            Save Service
          </button>
        </form>
        <div className="space-y-3 lg:col-span-7">
          {services.map((svc) => (
            <div
              key={svc.id}
              className="flex items-start justify-between border border-white/[0.08] bg-[#0c0c10] p-4"
            >
              <div>
                <div className="font-mono text-[10px] text-zinc-500">{svc.index_code}</div>
                <div className="font-semibold text-zinc-100">{svc.title}</div>
                <p className="mt-1 text-xs text-zinc-400">{svc.description}</p>
              </div>
              <button
                type="button"
                onClick={() => void handleDeleteRow('services', svc.id)}
                className="border border-white/10 bg-zinc-950 p-1.5 text-rose-400 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeSection === 'pricing') {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleAddPricing}
          className="space-y-3 border border-white/[0.08] bg-[#0c0c10] p-5 lg:col-span-5"
        >
          <h3 className="font-display text-base font-bold text-zinc-50">Add USD Pricing Plan</h3>
          <input
            type="text"
            placeholder="Plan Name *"
            value={planName}
            onChange={(e) => setPlanName(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Price USD *"
              value={planPrice}
              onChange={(e) => setPlanPrice(e.target.value)}
              className="border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
            />
            <input
              type="text"
              placeholder="Delivery Time"
              value={planDelivery}
              onChange={(e) => setPlanDelivery(e.target.value)}
              className="border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Plan Description"
            value={planDesc}
            onChange={(e) => setPlanDesc(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] p-2.5 text-xs text-zinc-100"
          />
          <textarea
            rows={3}
            placeholder="Features (one per line)"
            value={planFeatures}
            onChange={(e) => setPlanFeatures(e.target.value)}
            className="w-full border border-white/[0.12] bg-[#09090b] p-2.5 font-mono text-xs text-zinc-100"
          />
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-zinc-50 py-2 text-xs font-semibold text-zinc-950 cursor-pointer"
          >
            Save Pricing Plan
          </button>
        </form>
        <div className="space-y-3 lg:col-span-7">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className="flex items-start justify-between border border-white/[0.08] bg-[#0c0c10] p-4"
            >
              <div>
                <div className="font-display text-base font-bold text-zinc-50">
                  {plan.name} — <span className="text-emerald-400">{plan.price_label} USD</span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">{plan.description}</p>
              </div>
              <button
                type="button"
                onClick={() => void handleDeleteRow('pricing_plans', plan.id)}
                className="border border-white/10 bg-zinc-950 p-1.5 text-rose-400 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleAddTestimonial}
        className="space-y-3 border border-white/[0.08] bg-[#0c0c10] p-5 lg:col-span-5"
      >
        <h3 className="font-display text-base font-bold text-zinc-50">Add Testimonial</h3>
        <input
          type="text"
          placeholder="Client Name *"
          value={revName}
          onChange={(e) => setRevName(e.target.value)}
          className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            placeholder="Country"
            value={revCountry}
            onChange={(e) => setRevCountry(e.target.value)}
            className="border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
          <input
            type="number"
            min="1"
            max="5"
            step="0.1"
            value={revRating}
            onChange={(e) => setRevRating(e.target.value)}
            className="border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
          />
        </div>
        <input
          type="text"
          placeholder="Project Tag"
          value={revTag}
          onChange={(e) => setRevTag(e.target.value)}
          className="w-full border border-white/[0.12] bg-[#09090b] px-3 py-2 text-xs text-zinc-100"
        />
        <textarea
          rows={3}
          placeholder="Testimonial Quote *"
          value={revQuote}
          onChange={(e) => setRevQuote(e.target.value)}
          className="w-full border border-white/[0.12] bg-[#09090b] p-2.5 text-xs text-zinc-100"
        />
        <button
          type="submit"
          disabled={saving}
          className="w-full bg-zinc-50 py-2 text-xs font-semibold text-zinc-950 cursor-pointer"
        >
          Save Testimonial
        </button>
      </form>
      <div className="space-y-3 lg:col-span-7">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="flex items-start justify-between border border-white/[0.08] bg-[#0c0c10] p-4"
          >
            <div>
              <div className="text-sm font-semibold text-zinc-100">
                {t.client_name} · {t.country} ({t.rating}★)
              </div>
              <p className="mt-1 text-xs text-zinc-400">&ldquo;{t.quote}&rdquo;</p>
            </div>
            <button
              type="button"
              onClick={() => void handleDeleteRow('testimonials', t.id)}
              className="border border-white/10 bg-zinc-950 p-1.5 text-rose-400 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
