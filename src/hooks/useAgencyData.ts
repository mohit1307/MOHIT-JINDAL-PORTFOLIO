import { useEffect, useState } from 'react';
import { PRICING_TIERS } from '../data/pricing';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { TESTIMONIALS } from '../data/testimonials';
import type {
  AgencySettings,
  PricingTier,
  ProjectItem,
  ServiceItem,
  TestimonialItem,
} from '../data/types';
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';

export interface PublicAgencyProfile {
  full_name: string;
  headline: string;
  bio: string;
  location: string;
  github_url: string;
  linkedin_url: string;
  instagram_url: string;
  facebook_url: string;
  youtube_url: string;
  resume_url: string | null;
  agency_settings: AgencySettings;
}

const DEFAULT_PROFILE: PublicAgencyProfile = {
  full_name: 'Mohit Jindal',
  headline: 'Full-Stack Developer | Backend Engineering | AI & Automation',
  bio: '',
  location: 'India',
  github_url: 'https://github.com/mohit1307',
  linkedin_url: 'https://www.linkedin.com/in/mohit-jindal-95819621b/',
  instagram_url: 'https://www.instagram.com/codeand_tech?evlk=MTJxdnY3NHpqcWU3&utm_source=qr',
  facebook_url: 'https://www.facebook.com/share/19ruCpyQsq/?mibextid=wwXIfr',
  youtube_url: 'https://youtube.com/@codingwithmoji?si=PopqDHf7lKn7bryn',
  resume_url: null,
  agency_settings: {
    studio_name: 'Mohit Jindal Web Studio',
    availability_status: 'Open to Work',
    accepting_projects: true,
    response_sla: 'Within 24 hours',
    currency: 'USD',
    hourly_rate_usd: 35,
    contact_email: 'jindalm817@gmail.com',
  },
};

export interface AgencyDataState {
  services: ServiceItem[];
  projects: ProjectItem[];
  categories: string[];
  pricingPlans: PricingTier[];
  testimonials: TestimonialItem[];
  agencyProfile: PublicAgencyProfile;
  loading: boolean;
  error: string | null;
  source: 'supabase' | 'local-preview';
}

export function useAgencyData(): AgencyDataState {
  const [services, setServices] = useState<ServiceItem[]>(SERVICES);
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);
  const [categories, setCategories] = useState<string[]>([
    'All',
    'Full-Stack & AI',
    'Web Solutions',
    'Data & Analytics',
    'Full-Stack',
    '3D & Creative AI',
  ]);
  const [pricingPlans, setPricingPlans] = useState<PricingTier[]>(PRICING_TIERS);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(TESTIMONIALS);
  const [agencyProfile, setAgencyProfile] = useState<PublicAgencyProfile>(DEFAULT_PROFILE);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<'supabase' | 'local-preview'>('local-preview');

  useEffect(() => {
    const client = getSupabaseClient();
    if (!client) return;

    let cancelled = false;

    async function loadFromSupabase() {
      if (!client) return;
      setLoading(true);
      setError(null);

      try {
        const [svcRes, catRes, projRes, priceRes, revRes, profRes] = await Promise.all([
          client
            .from('services')
            .select('id, index_code, title, tagline, description, deliverables, is_featured')
            .eq('is_active', true)
            .order('display_order', { ascending: true }),
          client
            .from('project_categories')
            .select('id, name')
            .order('display_order', { ascending: true }),
          client
            .from('projects')
            .select(
              'id, index_code, title, subtitle, status, overview, thumbnail_url, live_url, github_url, case_study, is_featured, project_categories(name), project_technologies(name, display_order)',
            )
            .eq('is_published', true)
            .order('display_order', { ascending: true }),
          client
            .from('pricing_plans')
            .select(
              'id, name, badge, price_label, billing_note, delivery_time, description, features, is_popular',
            )
            .eq('is_active', true)
            .order('display_order', { ascending: true }),
          client
            .from('testimonials')
            .select('id, client_name, username, country, flag, rating, project_tag, quote, verified_url')
            .eq('is_published', true)
            .order('display_order', { ascending: true }),
          client.rpc('get_public_agency_profile'),
        ]);

        if (cancelled) return;

        const queryError =
          svcRes.error || catRes.error || projRes.error || priceRes.error || revRes.error;
        if (queryError) {
          setError(`Supabase query error: ${queryError.message}`);
          setLoading(false);
          return;
        }

        if (svcRes.data && svcRes.data.length > 0) {
          setServices(
            svcRes.data.map((row) => ({
              id: row.id,
              index: row.index_code,
              title: row.title,
              tagline: row.tagline,
              description: row.description,
              deliverables: Array.isArray(row.deliverables) ? (row.deliverables as string[]) : [],
              featured: Boolean(row.is_featured),
              ctaLabel: `Select ${row.title}`,
            })),
          );
        }

        if (catRes.data && catRes.data.length > 0) {
          setCategories(['All', ...catRes.data.map((c) => c.name)]);
        }

        if (projRes.data && projRes.data.length > 0) {
          setProjects(
            projRes.data.map((row) => {
              const catObj = row.project_categories as unknown as { name?: string } | null;
              const techs = Array.isArray(row.project_technologies)
                ? [...row.project_technologies]
                    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
                    .map((t) => t.name)
                : [];
              return {
                id: row.id,
                index: row.index_code,
                title: row.title,
                subtitle: row.subtitle,
                category: (catObj?.name ?? 'Web Apps') as ProjectItem['category'],
                status: row.status as ProjectItem['status'],
                overview: row.overview,
                image: row.thumbnail_url || '/projects/technisum.jpg',
                technologies: techs,
                liveUrl: row.live_url || '#',
                githubUrl: row.github_url || '#',
                featured: Boolean(row.is_featured),
                caseStudy: (row.case_study as ProjectItem['caseStudy']) ?? {
                  challenge: '',
                  solution: '',
                  architecture: [],
                  outcomes: [],
                  clientType: 'Agency Build',
                  timeline: 'Custom',
                },
              };
            }),
          );
        }

        if (priceRes.data && priceRes.data.length > 0) {
          setPricingPlans(
            priceRes.data.map((row) => ({
              id: row.id,
              name: row.name,
              badge: row.badge ?? undefined,
              priceUsd: row.price_label,
              billingNote: row.billing_note,
              deliveryTime: row.delivery_time,
              description: row.description,
              features: Array.isArray(row.features) ? (row.features as string[]) : [],
              popular: Boolean(row.is_popular),
              ctaText: `Select ${row.name} (${row.price_label})`,
            })),
          );
        }

        if (revRes.data && revRes.data.length > 0) {
          const palette = [
            'bg-rose-500/20 text-rose-300 border-rose-500/30',
            'bg-sky-500/20 text-sky-300 border-sky-500/30',
            'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
            'bg-amber-500/20 text-amber-300 border-amber-500/30',
            'bg-violet-500/20 text-violet-300 border-violet-500/30',
            'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
          ];
          setTestimonials(
            revRes.data.map((row, idx) => {
              const display = row.username || row.client_name;
              return {
                id: row.id,
                username: display,
                initials: display.slice(0, 2).toUpperCase(),
                avatarBg: palette[idx % palette.length],
                country: row.country,
                flag: row.flag,
                rating: Number(row.rating),
                projectTag: row.project_tag,
                quote: row.quote,
                verifiedUrl: row.verified_url || '#contact',
              };
            }),
          );
        }

        if (Array.isArray(profRes.data) && profRes.data.length > 0) {
          const prof = profRes.data[0] as PublicAgencyProfile;
          setAgencyProfile((prev) => ({ ...prev, ...prof }));
        }

        setSource('supabase');
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed loading Supabase agency data.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadFromSupabase();
    return () => {
      cancelled = true;
    };
  }, []);

  return {
    services,
    projects,
    categories,
    pricingPlans,
    testimonials,
    agencyProfile,
    loading,
    error,
    source,
  };
}
