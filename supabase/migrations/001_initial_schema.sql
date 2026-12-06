-- ============================================================================
-- 001_initial_schema.sql
-- Web Development Agency & Portfolio Platform — Core Schema + RLS + Security
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- Shared trigger function for updated_at timestamps
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 1. profiles (linked to auth.users; holds admin role + agency settings)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE,
  full_name text NOT NULL DEFAULT 'Mohit Jindal',
  headline text NOT NULL DEFAULT 'Full-Stack Developer | Backend Engineering | AI & Automation',
  bio text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT 'viewer' CHECK (role IN ('admin', 'editor', 'viewer')),
  avatar_url text,
  location text NOT NULL DEFAULT 'India',
  github_url text DEFAULT 'https://github.com/mohit1307',
  linkedin_url text DEFAULT 'https://www.linkedin.com/in/mohit-jindal-95819621b/',
  instagram_url text DEFAULT 'https://www.instagram.com/codeand_tech?evlk=MTJxdnY3NHpqcWU3&utm_source=qr',
  facebook_url text DEFAULT 'https://www.facebook.com/share/19ruCpyQsq/?mibextid=wwXIfr',
  youtube_url text DEFAULT 'https://youtube.com/@codingwithmoji?si=PopqDHf7lKn7bryn',
  resume_url text,
  agency_settings jsonb NOT NULL DEFAULT jsonb_build_object(
    'studio_name', 'Mohit Jindal Web Studio',
    'availability_status', 'Available for Projects',
    'accepting_projects', true,
    'response_sla', 'Within 24 hours',
    'currency', 'USD',
    'hourly_rate_usd', 35,
    'contact_email', 'jindalm817@gmail.com'
  ),
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Helper function: checks whether authenticated user has admin role
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
  );
$$;

-- Prevent self-elevation of profiles.role from non-admin client API sessions
CREATE OR REPLACE FUNCTION public.prevent_role_escalation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role THEN
    IF current_user IN ('anon', 'authenticated') AND NOT public.is_admin() THEN
      RAISE EXCEPTION 'Unauthorized: role modification is restricted to administrators.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_profiles_prevent_role_escalation
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.prevent_role_escalation();

-- Automatically create a viewer profile row when a new auth user is created
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Team Member'),
    'viewer'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 2. services
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  index_code text NOT NULL DEFAULT '01',
  title text NOT NULL,
  tagline text NOT NULL DEFAULT '',
  description text NOT NULL,
  deliverables jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_featured boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_services_active_order
  ON public.services (is_active, display_order);

CREATE TRIGGER trg_services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. project_categories
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.project_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  description text DEFAULT '',
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_project_categories_order
  ON public.project_categories (display_order);

CREATE TRIGGER trg_project_categories_updated_at
  BEFORE UPDATE ON public.project_categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 4. projects
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES public.project_categories(id) ON DELETE SET NULL,
  index_code text NOT NULL DEFAULT '01',
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  subtitle text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'Shipped'
    CHECK (status IN ('In Development', 'Planned', 'Shipped')),
  overview text NOT NULL,
  thumbnail_url text,
  live_url text,
  github_url text,
  case_study jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_featured boolean NOT NULL DEFAULT false,
  is_published boolean NOT NULL DEFAULT true,
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_projects_category
  ON public.projects (category_id);

CREATE INDEX IF NOT EXISTS idx_projects_published_order
  ON public.projects (is_published, display_order);

CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 5. project_technologies
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.project_technologies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  name text NOT NULL,
  category text DEFAULT 'General',
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (project_id, name)
);

CREATE INDEX IF NOT EXISTS idx_project_technologies_project
  ON public.project_technologies (project_id, display_order);

-- ----------------------------------------------------------------------------
-- 6. pricing_plans
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.pricing_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  badge text,
  price_usd numeric(10, 2) NOT NULL CHECK (price_usd >= 0),
  price_label text NOT NULL,
  billing_note text NOT NULL DEFAULT '',
  delivery_time text NOT NULL DEFAULT '',
  description text NOT NULL,
  features jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_popular boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_pricing_plans_active_order
  ON public.pricing_plans (is_active, display_order);

CREATE TRIGGER trg_pricing_plans_updated_at
  BEFORE UPDATE ON public.pricing_plans
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 7. inquiries (Client "Hire Us" submissions)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code text NOT NULL UNIQUE,
  client_name text NOT NULL CHECK (char_length(trim(client_name)) >= 2),
  client_email text NOT NULL CHECK (client_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  client_phone text,
  company_name text,
  project_type text NOT NULL,
  package_id uuid REFERENCES public.pricing_plans(id) ON DELETE SET NULL,
  budget_range text NOT NULL,
  timeline text NOT NULL,
  reference_website text,
  project_description text NOT NULL CHECK (char_length(trim(project_description)) >= 10),
  status text NOT NULL DEFAULT 'New'
    CHECK (status IN (
      'New',
      'Reviewing',
      'Contacted',
      'Proposal Sent',
      'Negotiation',
      'Accepted',
      'Rejected',
      'Converted'
    )),
  admin_notes text DEFAULT '',
  ip_hash text,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_inquiries_status_created
  ON public.inquiries (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_inquiries_ip_rate_limit
  ON public.inquiries (ip_hash, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_inquiries_package
  ON public.inquiries (package_id);

CREATE TRIGGER trg_inquiries_updated_at
  BEFORE UPDATE ON public.inquiries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 8. inquiry_services (Join table: inquiries <-> services)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.inquiry_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_id uuid NOT NULL REFERENCES public.inquiries(id) ON DELETE CASCADE,
  service_id uuid NOT NULL REFERENCES public.services(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (inquiry_id, service_id)
);

CREATE INDEX IF NOT EXISTS idx_inquiry_services_inquiry
  ON public.inquiry_services (inquiry_id);

CREATE INDEX IF NOT EXISTS idx_inquiry_services_service
  ON public.inquiry_services (service_id);

-- ----------------------------------------------------------------------------
-- 9. proposals (Custom quotations tied to inquiries; payments disabled in v1)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.proposals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_id uuid NOT NULL REFERENCES public.inquiries(id) ON DELETE CASCADE,
  proposal_number text NOT NULL UNIQUE,
  title text NOT NULL,
  project_scope text NOT NULL,
  deliverables jsonb NOT NULL DEFAULT '[]'::jsonb,
  quotation_amount_usd numeric(12, 2) NOT NULL CHECK (quotation_amount_usd > 0),
  estimated_delivery text NOT NULL,
  valid_until date,
  status text NOT NULL DEFAULT 'Draft'
    CHECK (status IN ('Draft', 'Sent', 'Under Review', 'Accepted', 'Declined', 'Expired')),
  payment_status text NOT NULL DEFAULT 'Not Enabled'
    CHECK (payment_status IN ('Not Enabled', 'Pending', 'Paid', 'Refunded')),
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_proposals_inquiry
  ON public.proposals (inquiry_id);

CREATE INDEX IF NOT EXISTS idx_proposals_status_created
  ON public.proposals (status, created_at DESC);

CREATE TRIGGER trg_proposals_updated_at
  BEFORE UPDATE ON public.proposals
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 10. contacts (Direct contact messages)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name text NOT NULL CHECK (char_length(trim(sender_name)) >= 2),
  sender_email text NOT NULL CHECK (sender_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text DEFAULT 'General Inquiry',
  message text NOT NULL CHECK (char_length(trim(message)) >= 5),
  is_read boolean NOT NULL DEFAULT false,
  ip_hash text,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_contacts_read_created
  ON public.contacts (is_read, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contacts_ip_rate_limit
  ON public.contacts (ip_hash, created_at DESC);

-- ----------------------------------------------------------------------------
-- 11. testimonials
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  username text NOT NULL DEFAULT '',
  country text NOT NULL DEFAULT 'Global',
  flag text NOT NULL DEFAULT '🌐',
  rating numeric(2, 1) NOT NULL DEFAULT 5.0 CHECK (rating >= 1.0 AND rating <= 5.0),
  project_tag text NOT NULL DEFAULT '',
  quote text NOT NULL,
  avatar_url text,
  verified_url text,
  is_published boolean NOT NULL DEFAULT true,
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_testimonials_published_order
  ON public.testimonials (is_published, display_order);

CREATE TRIGGER trg_testimonials_updated_at
  BEFORE UPDATE ON public.testimonials
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- Safe public projection RPC for agency settings (exposes zero private data)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_public_agency_profile()
RETURNS TABLE (
  full_name text,
  headline text,
  bio text,
  location text,
  github_url text,
  linkedin_url text,
  instagram_url text,
  facebook_url text,
  youtube_url text,
  resume_url text,
  agency_settings jsonb
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    p.full_name,
    p.headline,
    p.bio,
    p.location,
    p.github_url,
    p.linkedin_url,
    p.instagram_url,
    p.facebook_url,
    p.youtube_url,
    p.resume_url,
    p.agency_settings
  FROM public.profiles p
  WHERE p.role = 'admin'
  ORDER BY p.created_at ASC
  LIMIT 1;
$$;

-- ============================================================================
-- ROW-LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiry_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- profiles
CREATE POLICY "profiles_select_self_or_admin"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "profiles_update_self_or_admin"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (auth.uid() = id OR public.is_admin());

CREATE POLICY "profiles_insert_admin_only"
  ON public.profiles FOR INSERT
  WITH CHECK (public.is_admin());

CREATE POLICY "profiles_delete_admin_only"
  ON public.profiles FOR DELETE
  USING (public.is_admin());

-- services (public sees active; admin manages all)
CREATE POLICY "services_public_select_active"
  ON public.services FOR SELECT
  USING (is_active = true OR public.is_admin());

CREATE POLICY "services_admin_all"
  ON public.services FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- project_categories
CREATE POLICY "categories_public_select"
  ON public.project_categories FOR SELECT
  USING (true);

CREATE POLICY "categories_admin_all"
  ON public.project_categories FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- projects
CREATE POLICY "projects_public_select_published"
  ON public.projects FOR SELECT
  USING (is_published = true OR public.is_admin());

CREATE POLICY "projects_admin_all"
  ON public.projects FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- project_technologies
CREATE POLICY "project_tech_public_select"
  ON public.project_technologies FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.projects pr
      WHERE pr.id = project_technologies.project_id
        AND (pr.is_published = true OR public.is_admin())
    )
  );

CREATE POLICY "project_tech_admin_all"
  ON public.project_technologies FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- pricing_plans
CREATE POLICY "pricing_public_select_active"
  ON public.pricing_plans FOR SELECT
  USING (is_active = true OR public.is_admin());

CREATE POLICY "pricing_admin_all"
  ON public.pricing_plans FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- inquiries (strictly private; public writes via Edge Function service_role)
CREATE POLICY "inquiries_admin_all"
  ON public.inquiries FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- inquiry_services
CREATE POLICY "inquiry_services_admin_all"
  ON public.inquiry_services FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- proposals
CREATE POLICY "proposals_admin_all"
  ON public.proposals FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- contacts (strictly private; public writes via Edge Function service_role)
CREATE POLICY "contacts_admin_all"
  ON public.contacts FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- testimonials
CREATE POLICY "testimonials_public_select_published"
  ON public.testimonials FOR SELECT
  USING (is_published = true OR public.is_admin());

CREATE POLICY "testimonials_admin_all"
  ON public.testimonials FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============================================================================
-- EXPLICIT SCHEMA & TABLE GRANTS (Row-Level Security enforces row access)
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON
  public.services,
  public.project_categories,
  public.projects,
  public.project_technologies,
  public.pricing_plans,
  public.testimonials
TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON
  public.profiles,
  public.services,
  public.project_categories,
  public.projects,
  public.project_technologies,
  public.pricing_plans,
  public.inquiries,
  public.inquiry_services,
  public.proposals,
  public.contacts,
  public.testimonials
TO authenticated;

GRANT EXECUTE ON FUNCTION public.get_public_agency_profile() TO anon, authenticated;
