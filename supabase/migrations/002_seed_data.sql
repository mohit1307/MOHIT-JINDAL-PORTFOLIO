-- ============================================================================
-- 002_seed_data.sql
-- Initial catalog seed matching the portfolio & agency platform
-- ============================================================================

INSERT INTO public.project_categories (name, slug, description, display_order)
VALUES
  ('Full-Stack & AI', 'full-stack-ai', 'Full-stack applications integrated with LLMs and agentic automation', 1),
  ('Full-Stack', 'full-stack', 'End-to-end web platforms with React, Node.js, Express, and SQL/NoSQL', 2),
  ('Data & Analytics', 'data-analytics', 'Spreadsheet processing, interactive visualizations, and reporting tools', 3),
  ('Web Apps', 'web-apps', 'Responsive frontend and API-driven web applications', 4)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.services (slug, index_code, title, tagline, description, deliverables, is_featured, is_active, display_order)
VALUES
  (
    'full-stack-apps',
    '01',
    'Full-Stack Web Apps',
    'End-to-End Product Engineering',
    'Production-ready SaaS dashboards, booking platforms, and custom web applications built with React, Node.js, Express, and PostgreSQL/MongoDB.',
    '["REST APIs & Role Authentication","Database Schema & CRUD Workflows","Responsive React Frontend"]'::jsonb,
    false,
    true,
    1
  ),
  (
    'business-saas-websites',
    '02',
    'Business & SaaS Websites',
    'Conversion-Focused & SEO Ready',
    'Fast, responsive company websites and landing pages engineered to convert visitors into qualified leads with strong Core Web Vitals.',
    '["Technical SEO & Metadata","Custom Responsive Sections","Inquiry & Lead Capture Funnels"]'::jsonb,
    true,
    true,
    2
  ),
  (
    'ui-ux-frontend',
    '03',
    'UI/UX & Design Systems',
    'Figma to Pixel-Accurate Code',
    'Clean, accessible interfaces, subtle Framer Motion animations, and reusable component libraries tailored for mobile, tablet, and desktop.',
    '["Wireframes & Layout Systems","Reusable Tailwind Components","Cross-Viewport Accessibility"]'::jsonb,
    false,
    true,
    3
  ),
  (
    'ai-automation-apis',
    '04',
    'AI Automation & API Support',
    'LLM Workflows & Debugging',
    'Integrate LLM tool-calling, workflow automation, third-party APIs, or resolve deployment and backend performance bottlenecks.',
    '["LLM & Agentic Tool Integration","Systematic API & DB Debugging","Deployment & CI/CD Setup"]'::jsonb,
    false,
    true,
    4
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.pricing_plans (slug, name, badge, price_usd, price_label, billing_note, delivery_time, description, features, is_popular, is_active, display_order)
VALUES
  (
    'starter-website',
    'Starter Website',
    NULL,
    499.00,
    '$499',
    'One-time · Fixed scope',
    '7–10 Days Delivery',
    'Ideal for founders, creators, and growing businesses needing a sharp, fast, conversion-ready web presence.',
    '["Up to 5 custom responsive pages","Mobile, tablet & desktop optimization","Contact & Hire Us inquiry form","On-page SEO & OpenGraph metadata","Production deployment & SSL setup","14 days post-launch bug support"]'::jsonb,
    false,
    true,
    1
  ),
  (
    'growth-web-app',
    'Growth Web App',
    'Most Popular',
    1299.00,
    '$1,299',
    'One-time · Milestone based',
    '2–4 Weeks Delivery',
    'Built for startups and agencies launching full-stack SaaS products, client portals, or dynamic business platforms.',
    '["Custom UI/UX design system + frontend","Backend REST API + Supabase/PostgreSQL","Authentication, roles & RLS security","Third-party API & automation workflows","Admin dashboard & analytics views","30 days priority support & warranty"]'::jsonb,
    true,
    true,
    2
  ),
  (
    'enterprise-platform',
    'Custom Platform',
    NULL,
    2499.00,
    '$2,499+',
    'Custom quote · Sprint or Retainer',
    '4–8 Weeks Delivery',
    'End-to-end engineering for complex marketplaces, AI agent workflows, data platforms, and dedicated retainers.',
    '["Full system architecture & DB modeling","LLM / AI Agent & RAG integrations","Multi-role dashboards & audit trails","Automated QA & CI/CD pipelines","Performance tuning (95+ Core Web Vitals)","Priority support & modular payment readiness"]'::jsonb,
    false,
    true,
    3
  )
ON CONFLICT (slug) DO NOTHING;

-- Seed projects + technologies
WITH cat AS (
  SELECT id, slug FROM public.project_categories
)
INSERT INTO public.projects (
  category_id, index_code, title, slug, subtitle, status, overview, thumbnail_url, live_url, github_url, case_study, is_featured, is_published, display_order
)
VALUES
  (
    (SELECT id FROM cat WHERE slug = 'full-stack-ai'),
    '01',
    'Adaptive Habit & Routine Management System',
    'adaptive-habit-routine',
    'Full-Stack Development | AI Automation',
    'In Development',
    'An intelligent productivity application designed to help users manage schedules, track daily habits, and automatically reschedule missed tasks around fixed commitments.',
    '/projects/adaptive-habit.jpg',
    'https://github.com/mohitjindal-dev/adaptive-routine-system',
    'https://github.com/mohitjindal-dev/adaptive-routine-system',
    '{"clientType":"Flagship Full-Stack & AI Project","timeline":"In Development","challenge":"Static to-do lists break down as soon as a user misses one block, creating schedule debt instead of adapting around fixed classes or work hours.","solution":"Designing a full-stack habit and time-blocking engine backed by PostgreSQL with an AI agent layer that detects missed tasks and proposes realistic daily reschedules.","architecture":["Personalized daily schedule builder & habit consistency tracking","Automatic rescheduling logic respecting fixed commitments","Daily, weekly, and monthly performance analytics views","Conversational AI tracker with intelligent scheduling recommendations"],"outcomes":[{"label":"Core Stack","value":"PERN + LLM"},{"label":"AI Mode","value":"Tool Calling"},{"label":"Current Status","value":"Building"}]}'::jsonb,
    true,
    true,
    1
  ),
  (
    (SELECT id FROM cat WHERE slug = 'full-stack'),
    '02',
    'Placement Management & Intelligence Platform',
    'placement-management-platform',
    'Full-Stack Development',
    'Planned',
    'A centralized campus placement portal helping students manage company opportunities, eligibility checks, application pipelines, and interview preparation resources.',
    '/projects/placement-platform.jpg',
    'https://github.com/mohitjindal-dev/placement-intelligence-platform',
    'https://github.com/mohitjindal-dev/placement-intelligence-platform',
    '{"clientType":"Campus Placement & Career System","timeline":"Planned Architecture","challenge":"Students track scattered placement announcements, eligibility criteria, and interview deadlines manually across spreadsheets and chat groups.","solution":"Architecting a structured PostgreSQL + Express platform with automated eligibility filtering, role-based student/admin dashboards, and deadline tracking.","architecture":["Student profiles with academic criteria & automated eligibility checking","Job and company listings with multi-stage application tracking","Admin placement coordinator dashboard & deadline notifications","Curated interview preparation tracker & progress logs"],"outcomes":[{"label":"Database","value":"PostgreSQL"},{"label":"Architecture","value":"REST + RBAC"},{"label":"Current Status","value":"Planned"}]}'::jsonb,
    true,
    true,
    2
  ),
  (
    (SELECT id FROM cat WHERE slug = 'data-analytics'),
    '03',
    'Excel Analytics Platform',
    'excel-analytics-platform',
    'Full-Stack Development | Data Visualization',
    'Planned',
    'A web application for uploading Excel spreadsheets, extracting structured datasets, generating interactive visual reports, and surfacing AI-assisted insights.',
    '/projects/excel-analytics.jpg',
    'https://github.com/mohitjindal-dev/excel-analytics-platform',
    'https://github.com/mohitjindal-dev/excel-analytics-platform',
    '{"clientType":"Data Visualization & Reporting Tool","timeline":"Planned Concept","challenge":"Non-technical teams need instant interactive charts and plain-English summaries from raw Excel workbooks without manual pivot-table setup.","solution":"Planning a pipeline that parses uploaded spreadsheets, stores user report history, renders dynamic charts, and summarizes key trends via LLM APIs.","architecture":["Secure Excel file upload & structured schema extraction pipeline","Interactive multi-axis charts & customizable analytics dashboard","User authentication with saved report history","AI-generated executive summary & anomaly insights"],"outcomes":[{"label":"Output","value":"Charts + AI"},{"label":"Input Format","value":"XLSX / CSV"},{"label":"Current Status","value":"Planned"}]}'::jsonb,
    true,
    true,
    3
  ),
  (
    (SELECT id FROM cat WHERE slug = 'full-stack'),
    '04',
    'StayGrid — Booking & Renting App',
    'staygrid',
    'Full-Stack Marketplace Demo',
    'Shipped',
    'Full-stack property booking and renting application enabling hosts to publish listing galleries and guests to filter, check dates, and manage reservations.',
    '/projects/staygrid.jpg',
    'https://staygrid-demo.vercel.app',
    'https://github.com/mohitjindal-dev/staygrid-booking',
    '{"clientType":"Full-Stack Marketplace Reference","timeline":"4 Weeks","challenge":"Coordinate multi-image property uploads, date-conflict prevention, and fast filterable search in one responsive booking experience.","solution":"Built a REST backend with JWT authentication, atomic date-overlap checks, and a responsive listing grid.","architecture":["REST API with host/guest roles and date-range conflict validation","Responsive filter sidebar with nightly USD breakdown","Clean booking confirmation and reservation management views"],"outcomes":[{"label":"Double Bookings","value":"0%"},{"label":"API Response","value":"< 60ms"},{"label":"Status","value":"Shipped"}]}'::jsonb,
    false,
    true,
    4
  ),
  (
    (SELECT id FROM cat WHERE slug = 'web-apps'),
    '05',
    'Technisum — Software Studio',
    'technisum',
    'Responsive Company Website',
    'Shipped',
    'Modern dark-mode software consultancy website engineered for crisp typography, high Lighthouse scores, and structured client inquiry funnels.',
    '/projects/technisum.jpg',
    'https://technisum-demo.vercel.app',
    'https://github.com/mohitjindal-dev/technisum-platform',
    '{"clientType":"B2B Agency Web Presence","timeline":"3 Weeks","challenge":"Deliver a fast, responsive agency website with clear service positioning and validated project inquiry capture.","solution":"Built modular Tailwind sections with strict semantic HTML, accessible interactive controls, and clean lead capture validation.","architecture":["Modular component system with consistent 1px grid borders","Mobile-first responsive layout across all screen breakpoints","Validated inquiry form with structured submission summary"],"outcomes":[{"label":"Performance","value":"99 / 100"},{"label":"First Paint","value":"0.7s"},{"label":"Status","value":"Shipped"}]}'::jsonb,
    false,
    true,
    5
  ),
  (
    (SELECT id FROM cat WHERE slug = 'web-apps'),
    '06',
    'PulseFit — Fitness & Exercise Hub',
    'pulsefit',
    'API-Powered Web Application',
    'Shipped',
    'Responsive workout web app integrating exercise REST APIs with muscle-group filtering, guided exercise cards, and client-side query caching.',
    '/projects/pulsefit.jpg',
    'https://pulsefit-demo.vercel.app',
    'https://github.com/mohitjindal-dev/pulsefit-app',
    '{"clientType":"Interactive API Web App","timeline":"2 Weeks","challenge":"Avoid redundant third-party API calls and layout shifts while filtering large lists of exercises on mobile devices.","solution":"Implemented debounced category filtering, local API caching, and responsive exercise media cards.","architecture":["Cached REST API adapter reducing redundant external calls","Muscle-group filter tabs and interactive exercise detail cards","Responsive dark athletic interface built with CSS Grid & Flexbox"],"outcomes":[{"label":"API Calls Saved","value":"75%"},{"label":"Mobile Usability","value":"100%"},{"label":"Status","value":"Shipped"}]}'::jsonb,
    false,
    true,
    6
  )
ON CONFLICT (slug) DO NOTHING;

-- Seed technologies for each project
INSERT INTO public.project_technologies (project_id, name, display_order)
SELECT p.id, t.tech_name, t.ord
FROM public.projects p
CROSS JOIN LATERAL (
  SELECT * FROM (VALUES
    ('adaptive-habit-routine', 'React', 1),
    ('adaptive-habit-routine', 'Node.js', 2),
    ('adaptive-habit-routine', 'Express.js', 3),
    ('adaptive-habit-routine', 'PostgreSQL', 4),
    ('adaptive-habit-routine', 'LLM APIs', 5),
    ('adaptive-habit-routine', 'AI Agents', 6),
    ('placement-management-platform', 'React', 1),
    ('placement-management-platform', 'Node.js', 2),
    ('placement-management-platform', 'Express.js', 3),
    ('placement-management-platform', 'PostgreSQL', 4),
    ('excel-analytics-platform', 'React', 1),
    ('excel-analytics-platform', 'Node.js', 2),
    ('excel-analytics-platform', 'PostgreSQL', 3),
    ('excel-analytics-platform', 'Charting', 4),
    ('excel-analytics-platform', 'AI APIs', 5),
    ('staygrid', 'React.js', 1),
    ('staygrid', 'Node.js', 2),
    ('staygrid', 'Express.js', 3),
    ('staygrid', 'Tailwind CSS', 4),
    ('technisum', 'React.js', 1),
    ('technisum', 'TypeScript', 2),
    ('technisum', 'Tailwind CSS', 3),
    ('technisum', 'REST API', 4),
    ('pulsefit', 'React.js', 1),
    ('pulsefit', 'JavaScript (ES6+)', 2),
    ('pulsefit', 'Tailwind CSS', 3),
    ('pulsefit', 'REST API', 4)
  ) AS v(slug_key, tech_name, ord)
  WHERE v.slug_key = p.slug
) t
ON CONFLICT (project_id, name) DO NOTHING;

INSERT INTO public.testimonials (client_name, username, country, flag, rating, project_tag, quote, verified_url, is_published, display_order)
VALUES
  ('Babidi', 'babidi_', 'France', '🇫🇷', 4.9, 'Full-Stack Web App', 'Clean structure, thoughtful communication, and solid execution. It was a pleasure collaborating on the full-stack workflow from architecture to deployment.', '#contact', true, 1),
  ('Junaid', 'junaidiofficial', 'United Kingdom', '🇬🇧', 5.0, 'Company Website', 'Delivered exactly what was expected with clean responsive layouts and fast load times. Happy to work together again on upcoming features.', '#contact', true, 2),
  ('DevelopingGamer', 'developinggamer', 'India', '🇮🇳', 5.0, 'API & Backend Debugging', 'Systematic debugging and clear explanations around REST APIs and deployment issues. Helped stabilize the backend cleanly without guesswork.', '#contact', true, 3),
  ('StarGod78', 'stargod78', 'India', '🇮🇳', 5.0, 'UI/UX & Frontend Build', 'Completely satisfied by the interface quality, responsiveness across viewports, and disciplined code structure.', '#contact', true, 4),
  ('Rick Kumar', 'rick_kumar_2020', 'United States', '🇺🇸', 4.8, 'Web Platform', 'Polite, responsive, and methodical with every engineering milestone. Communicated trade-offs clearly and delivered right on schedule.', '#contact', true, 5),
  ('Hire45', 'hire45', 'Canada', '🇨🇦', 5.0, 'Database & Automation', 'Exceptional at breaking down real requirements before coding and turning them into maintainable, practical software.', '#contact', true, 6)
ON CONFLICT DO NOTHING;
