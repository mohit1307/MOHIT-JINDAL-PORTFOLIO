# Supabase Backend & Agency Platform Setup Guide

This project uses **Supabase** (PostgreSQL, Auth, Storage, and Edge Functions) for all persistent data, client inquiry submissions, custom quotations, and the protected `/admin` dashboard.

---

## 1. Create a Supabase Project

1. Create a new project at [supabase.com](https://supabase.com).
2. Copy your **Project URL** and **Anon / Publishable Key** from **Project Settings -> API**.
3. Create `.env` in the project root from `.env.example`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

> **Security Rule:** Never place `SUPABASE_SERVICE_ROLE_KEY` in `.env` or any `VITE_*` variable.

---

## 2. Run Database Migrations

Run the SQL files in order via **Supabase Dashboard -> SQL Editor** (or `npx supabase db push` if linked via CLI):

1. `supabase/migrations/001_initial_schema.sql` — Creates all 11 tables (`profiles`, `services`, `project_categories`, `projects`, `project_technologies`, `pricing_plans`, `inquiries`, `inquiry_services`, `proposals`, `contacts`, `testimonials`), foreign keys, indexes, triggers, `is_admin()`, `get_public_agency_profile()`, and strict RLS policies.
2. `supabase/migrations/002_seed_data.sql` — Seeds initial categories, services, USD pricing plans, projects, technologies, and testimonials.
3. `supabase/migrations/003_storage_bucket.sql` — Creates the `agency-media` Storage bucket with public read and admin-only write/delete RLS policies.

---

## 3. Disable Public Signups & Create Your Admin Account

1. In Supabase Dashboard, go to **Authentication -> Sign In / Providers** and turn **Allow new users to sign up** **OFF** so public users cannot register accounts.
2. In **Authentication → Users**, click **Add user -> Create new user** with your admin email (`jindalm817@gmail.com`) and strong password.
3. Promote that user to `admin` in **SQL Editor**:

```sql
UPDATE public.profiles
SET role = 'admin',
    full_name = 'Mohit Jindal'
WHERE email = 'jindalm817@gmail.com';
```

4. Sign in at `/admin` using that email and password.

---

## 4. Deploy Edge Functions (Anti-Spam & Rate-Limited Forms)

Public **Hire Us** (`inquiries` + `inquiry_services`) and **Quick Contact** (`contacts`) submissions route through Edge Functions so private client tables remain locked down under RLS.

Using the Supabase CLI (`npx supabase`):

```powershell
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase secrets set RATE_LIMIT_SALT="replace-with-random-64-char-secret"
npx supabase functions deploy submit-inquiry --no-verify-jwt
npx supabase functions deploy submit-contact --no-verify-jwt
```

> Both Edge Functions enforce server-side field sanitization, email/URL validation, honeypot & timing checks, and per-IP rate limiting (max 5 submissions per 15 minutes).

---

## 5. Modular Payments (Future v2)

Online payments are intentionally disabled in v1. The interface boundary lives in `src/lib/payments.ts` (`PaymentProviderAdapter`), and `proposals.payment_status` defaults to `'Not Enabled'`.
