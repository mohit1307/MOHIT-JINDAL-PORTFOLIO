# Mohit Jindal — Portfolio & Web Development Agency Platform

Full-stack developer portfolio and web development agency platform built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Supabase** (PostgreSQL, Auth, Storage, and Edge Functions).

## Features

- **Public Portfolio & Agency Site (`/`)**
  - Architectural dark UI with Framer Motion animations
  - About, Development Philosophy, Education, Experience & Learning Journey
  - Technical Skills matrix (separating demonstrated skills from active learning)
  - Filterable Project Showcase with detailed Case Study modals
  - Interactive 9-Stage Engineering Process workflow (`01`–`09`)
  - Transparent USD Pricing packages & verified Client Testimonials
  - Complete **Hire Us** project inquiry form & **Quick Contact** form backed by rate-limited Supabase Edge Functions
  - Printable / downloadable Resume modal
- **Protected Admin Console (`/admin`)**
  - Supabase Auth login with `profiles.role === 'admin'` gate (public admin signup disabled)
  - Dashboard Analytics, 8-status Inquiry CRM, Custom USD Quotation/Proposal Builder
  - Full CRUD for Projects, Categories, Services, Pricing Plans, Testimonials, Contact Messages, Media Storage (`agency-media`), and Agency Settings
- **Security & Backend**
  - 11-table PostgreSQL schema with strict Row-Level Security (RLS)
  - Server-side input sanitization, honeypot + timing anti-spam, and IP-hash rate limiting

## Local Development

```bash
npm install
cp .env.example .env
# Add your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env
npm run dev
```

See [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for database migrations, Edge Function deployment, and admin account setup.

## Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Typecheck (`tsc -b`) and build production bundle
- `npm run lint` — Run `oxlint`
- `npm test` — Run Vitest suite
