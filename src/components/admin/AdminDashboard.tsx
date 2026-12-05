import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BarChart3,
  Briefcase,
  DollarSign,
  FileText,
  FolderKanban,
  Image,
  Inbox,
  Loader2,
  LogOut,
  MessageSquare,
  RefreshCw,
  Settings,
  Star,
  Tags,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type {
  CategoryRecord,
  ContactRecord,
  InquiryRecord,
  ProfileRecord,
  ProposalRecord,
} from '../../data/types';
import { getSupabaseClient, isSupabaseConfigured } from '../../lib/supabase';
import { AdminAnalytics } from './AdminAnalytics';
import {
  AdminContentPanel,
  type AdminPricingRow,
  type AdminProjectRow,
  type AdminServiceRow,
  type AdminTestimonialRow,
} from './AdminContentPanel';
import { AdminInquiries } from './AdminInquiries';
import { AdminLogin } from './AdminLogin';
import { AdminOpsPanel, type MediaFileItem } from './AdminOpsPanel';
import { AdminProposals } from './AdminProposals';

type AdminTab =
  | 'analytics'
  | 'inquiries'
  | 'proposals'
  | 'projects'
  | 'services'
  | 'pricing'
  | 'categories'
  | 'testimonials'
  | 'media'
  | 'contacts'
  | 'settings';

const NAV_TABS: { id: AdminTab; label: string; icon: typeof BarChart3 }[] = [
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'inquiries', label: 'Inquiries', icon: Inbox },
  { id: 'proposals', label: 'Proposals', icon: FileText },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'pricing', label: 'Pricing (USD)', icon: DollarSign },
  { id: 'categories', label: 'Categories', icon: Tags },
  { id: 'testimonials', label: 'Testimonials', icon: Star },
  { id: 'media', label: 'Media', icon: Image },
  { id: 'contacts', label: 'Contact Messages', icon: MessageSquare },
  { id: 'settings', label: 'Agency Settings', icon: Settings },
];

export function AdminDashboard() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminProfile, setAdminProfile] = useState<ProfileRecord | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');
  const [loadingData, setLoadingData] = useState(false);
  const [opError, setOpError] = useState<string | null>(null);

  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [proposals, setProposals] = useState<ProposalRecord[]>([]);
  const [projects, setProjects] = useState<AdminProjectRow[]>([]);
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [services, setServices] = useState<AdminServiceRow[]>([]);
  const [pricingPlans, setPricingPlans] = useState<AdminPricingRow[]>([]);
  const [testimonials, setTestimonials] = useState<AdminTestimonialRow[]>([]);
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [mediaFiles, setMediaFiles] = useState<MediaFileItem[]>([]);
  const [proposalInquiryDraft, setProposalInquiryDraft] = useState<InquiryRecord | null>(null);

  const loadAdminSession = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client) {
      setCheckingAuth(false);
      setAdminProfile(null);
      return;
    }

    setCheckingAuth(true);
    setAuthError(null);
    const { data: userData, error: userErr } = await client.auth.getUser();
    if (userErr || !userData.user) {
      setAdminProfile(null);
      setCheckingAuth(false);
      return;
    }

    const { data: profileRow, error: profileErr } = await client
      .from('profiles')
      .select('*')
      .eq('id', userData.user.id)
      .single();

    if (profileErr || !profileRow) {
      setAuthError('Unable to verify administrator profile.');
      setAdminProfile(null);
      setCheckingAuth(false);
      return;
    }

    if (profileRow.role !== 'admin') {
      setAuthError('Access denied: administrator role is required.');
      setAdminProfile(null);
      setCheckingAuth(false);
      return;
    }

    setAdminProfile(profileRow as ProfileRecord);
    setCheckingAuth(false);
  }, []);

  const fetchAllAdminData = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client) return;

    setLoadingData(true);
    setOpError(null);

    const [inqRes, propRes, projRes, catRes, svcRes, priceRes, revRes, msgRes, mediaRes] =
      await Promise.all([
        client
          .from('inquiries')
          .select('*, inquiry_services(service_id, services(id, title))')
          .order('created_at', { ascending: false }),
        client
          .from('proposals')
          .select('*, inquiries(id, reference_code, client_name, client_email)')
          .order('created_at', { ascending: false }),
        client
          .from('projects')
          .select('*, project_technologies(name)')
          .order('display_order', { ascending: true }),
        client.from('project_categories').select('*').order('display_order', { ascending: true }),
        client.from('services').select('*').order('display_order', { ascending: true }),
        client.from('pricing_plans').select('*').order('display_order', { ascending: true }),
        client.from('testimonials').select('*').order('display_order', { ascending: true }),
        client.from('contacts').select('*').order('created_at', { ascending: false }),
        client.storage.from('agency-media').list('', { limit: 100 }),
      ]);

    const firstError =
      inqRes.error ||
      propRes.error ||
      projRes.error ||
      catRes.error ||
      svcRes.error ||
      priceRes.error ||
      revRes.error ||
      msgRes.error;

    if (firstError) {
      setOpError(firstError.message);
    }

    if (inqRes.data) setInquiries(inqRes.data as InquiryRecord[]);
    if (propRes.data) setProposals(propRes.data as ProposalRecord[]);
    if (projRes.data) setProjects(projRes.data as AdminProjectRow[]);
    if (catRes.data) setCategories(catRes.data as CategoryRecord[]);
    if (svcRes.data) setServices(svcRes.data as AdminServiceRow[]);
    if (priceRes.data) setPricingPlans(priceRes.data as AdminPricingRow[]);
    if (revRes.data) setTestimonials(revRes.data as AdminTestimonialRow[]);
    if (msgRes.data) setContacts(msgRes.data as ContactRecord[]);

    if (mediaRes.data) {
      setMediaFiles(
        mediaRes.data
          .filter((item) => item.name && !item.name.startsWith('.'))
          .map((item) => {
            const { data } = client.storage.from('agency-media').getPublicUrl(item.name);
            return { name: item.name, publicUrl: data.publicUrl };
          }),
      );
    }

    setLoadingData(false);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      const client = getSupabaseClient();
      if (!client) {
        if (!cancelled) {
          setCheckingAuth(false);
          setAdminProfile(null);
        }
        return;
      }
      const { data: userData, error: userErr } = await client.auth.getUser();
      if (cancelled) return;
      if (userErr || !userData.user) {
        setAdminProfile(null);
        setCheckingAuth(false);
        return;
      }
      const { data: profileRow, error: profileErr } = await client
        .from('profiles')
        .select('*')
        .eq('id', userData.user.id)
        .single();
      if (cancelled) return;
      if (profileErr || !profileRow) {
        setAuthError('Unable to verify administrator profile.');
        setAdminProfile(null);
        setCheckingAuth(false);
        return;
      }
      if (profileRow.role !== 'admin') {
        setAuthError('Access denied: administrator role is required.');
        setAdminProfile(null);
        setCheckingAuth(false);
        return;
      }
      setAdminProfile(profileRow as ProfileRecord);
      setCheckingAuth(false);
      await fetchAllAdminData();
    }
    void init();
    return () => {
      cancelled = true;
    };
  }, [fetchAllAdminData]);

  const handleSignOut = async () => {
    const client = getSupabaseClient();
    if (client) await client.auth.signOut();
    setAdminProfile(null);
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090b] text-zinc-300">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span className="ml-2 font-mono text-xs">Verifying admin session...</span>
      </div>
    );
  }

  if (!isSupabaseConfigured || !adminProfile) {
    return <AdminLogin onSuccess={() => void loadAdminSession()} authError={authError} />;
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#09090b]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center border border-white/15 bg-zinc-900 font-mono text-xs font-bold">
              MJ
            </span>
            <span className="font-display text-sm font-bold">Agency Admin Console</span>
            <span className="hidden border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400 sm:inline-block">
              RLS PROTECTED
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchAllAdminData()}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 border border-white/[0.1] bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-white/25 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 border border-white/[0.1] bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-white/25"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Public Site</span>
            </Link>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex items-center gap-1.5 border border-rose-500/25 bg-rose-500/10 px-3 py-1.5 font-mono text-xs text-rose-300 hover:bg-rose-500/20 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="border-b border-white/[0.08] bg-[#0c0c10] p-3 lg:col-span-3 lg:min-h-[calc(100vh-3.5rem)] lg:border-r lg:border-b-0 lg:p-4">
          <nav className="flex gap-1 overflow-x-auto lg:flex-col">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-2.5 px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-zinc-50 font-semibold text-zinc-950'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Workspace */}
        <main className="p-4 sm:p-6 lg:col-span-9">
          {opError && (
            <div
              role="alert"
              className="mb-5 flex items-center justify-between border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{opError}</span>
              </div>
              <button
                type="button"
                onClick={() => setOpError(null)}
                className="font-mono text-[11px] underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {activeTab === 'analytics' && (
            <AdminAnalytics
              inquiries={inquiries}
              proposals={proposals}
              contacts={contacts}
              projectsCount={projects.length}
              servicesCount={services.length}
              onNavigateTab={(tab) => setActiveTab(tab as AdminTab)}
            />
          )}

          {activeTab === 'inquiries' && (
            <AdminInquiries
              inquiries={inquiries}
              onRefresh={fetchAllAdminData}
              onCreateProposal={(inq) => {
                setProposalInquiryDraft(inq);
                setActiveTab('proposals');
              }}
              onError={setOpError}
            />
          )}

          {activeTab === 'proposals' && (
            <AdminProposals
              proposals={proposals}
              inquiries={inquiries}
              initialInquiry={proposalInquiryDraft}
              adminUserId={adminProfile.id}
              onRefresh={fetchAllAdminData}
              onError={setOpError}
            />
          )}

          {(activeTab === 'projects' ||
            activeTab === 'categories' ||
            activeTab === 'services' ||
            activeTab === 'pricing' ||
            activeTab === 'testimonials') && (
            <AdminContentPanel
              activeSection={activeTab}
              projects={projects}
              categories={categories}
              services={services}
              pricingPlans={pricingPlans}
              testimonials={testimonials}
              onRefresh={fetchAllAdminData}
              onError={setOpError}
            />
          )}

          {(activeTab === 'media' || activeTab === 'contacts' || activeTab === 'settings') && (
            <AdminOpsPanel
              activeSection={activeTab}
              mediaFiles={mediaFiles}
              contacts={contacts}
              profile={adminProfile}
              onRefresh={fetchAllAdminData}
              onError={setOpError}
            />
          )}
        </main>
      </div>
    </div>
  );
}
