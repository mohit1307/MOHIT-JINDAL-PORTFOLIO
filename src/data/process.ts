import type { ProcessStep } from './types';

export const ENGINEERING_PROCESS: ProcessStep[] = [
  {
    step: 1,
    code: '01',
    title: 'Requirement Analysis',
    shortTitle: 'Requirements',
    phase: 'Discovery',
    duration: '1–2 Days',
    summary:
      'Clarify business goals, user personas, core feature scope, success metrics, and technical constraints before writing a single line of code.',
    activities: [
      'Stakeholder kickoff call & scope alignment',
      'Functional & non-functional feature breakdown',
      'Milestone definition & USD fixed/sprint estimation',
    ],
    deliverables: ['Project Scope Brief', 'Feature Priority Matrix', 'Milestone Schedule'],
    tools: ['Linear', 'Notion', 'Loom'],
  },
  {
    step: 2,
    code: '02',
    title: 'Research and Discovery',
    shortTitle: 'Research',
    phase: 'Discovery',
    duration: '1–3 Days',
    summary:
      'Audit competitor products, benchmark performance expectations, and validate third-party APIs, payment rails, and hosting requirements.',
    activities: [
      'Competitor UX & positioning audit',
      'API feasibility & rate-limit verification',
      'SEO keyword & information flow mapping',
    ],
    deliverables: ['Competitive Benchmark Notes', 'API Integration Spec', 'Risk Mitigation Plan'],
    tools: ['Lighthouse', 'Postman', 'Ahrefs'],
  },
  {
    step: 3,
    code: '03',
    title: 'Planning and Architecture',
    shortTitle: 'Architecture',
    phase: 'Discovery',
    duration: '2–3 Days',
    summary:
      'Design a clean, scalable system architecture covering database schemas, auth flows, folder structure, and deployment topology.',
    activities: [
      'Entity-relationship & database schema design',
      'API contract & state management planning',
      'Security boundaries & caching strategy',
    ],
    deliverables: ['System Architecture Diagram', 'Database Schema', 'API Endpoint Blueprint'],
    tools: ['TypeScript', 'PostgreSQL', 'MongoDB'],
  },
  {
    step: 4,
    code: '04',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    phase: 'Design',
    duration: '3–5 Days',
    summary:
      'Craft dark/light visual systems, responsive page wireframes, typography hierarchy, and interactive component states aligned with your brand.',
    activities: [
      'Low-fidelity layout & user-flow wireframing',
      'High-fidelity UI system & responsive breakpoints',
      'Interactive review & design sign-off',
    ],
    deliverables: ['Design Tokens & Style Guide', 'Responsive UI Screens', 'Interactive Prototype'],
    tools: ['Figma', 'Tailwind CSS', 'Lucide'],
  },
  {
    step: 5,
    code: '05',
    title: 'Frontend Development',
    shortTitle: 'Frontend',
    phase: 'Engineering',
    duration: '5–10 Days',
    summary:
      'Translate approved designs into modular, strongly typed React / Next.js components with smooth transitions and strict accessibility.',
    activities: [
      'Reusable component & layout implementation',
      'Client state, form validation & optimistic UI',
      'Responsive testing across mobile, tablet & desktop',
    ],
    deliverables: ['Modular Component Library', 'Responsive Views', 'Preview Staging URL'],
    tools: ['React.js', 'Next.js', 'TypeScript'],
  },
  {
    step: 6,
    code: '06',
    title: 'Backend Development',
    shortTitle: 'Backend',
    phase: 'Engineering',
    duration: '5–10 Days',
    summary:
      'Build secure server APIs, authentication, real-time sockets, database queries, webhooks, and external integrations with clean error handling.',
    activities: [
      'REST/RPC endpoints, middleware & rate limiting',
      'JWT/OAuth sessions & role-based access control',
      'Payment, email & cloud storage integrations',
    ],
    deliverables: ['Production API Layer', 'Auth & RBAC System', 'Database Migrations'],
    tools: ['Node.js', 'Express.js', 'Socket.io'],
  },
  {
    step: 7,
    code: '07',
    title: 'Testing and Quality Assurance',
    shortTitle: 'Testing & QA',
    phase: 'Engineering',
    duration: '2–4 Days',
    summary:
      'Validate every user journey, edge case, API failure state, cross-browser layout, and Core Web Vitals score before production release.',
    activities: [
      'End-to-end form, auth & payment flow testing',
      'Cross-browser & mobile viewport verification',
      'Bundle optimization, SEO meta & accessibility checks',
    ],
    deliverables: ['QA Sign-off Checklist', 'Performance Audit (95+)', 'Bug-Free Staging Build'],
    tools: ['Playwright', 'Vitest', 'Chrome DevTools'],
  },
  {
    step: 8,
    code: '08',
    title: 'Deployment',
    shortTitle: 'Deployment',
    phase: 'Launch',
    duration: '1–2 Days',
    summary:
      'Configure custom domains, SSL, environment secrets, CI/CD pipelines, and error monitoring for a zero-downtime production launch.',
    activities: [
      'Production environment & DNS / SSL setup',
      'Automated Git-triggered CI/CD pipeline',
      'Uptime monitoring, logs & analytics wiring',
    ],
    deliverables: ['Live Production Website', 'CI/CD Pipeline', 'Source Repository Handover'],
    tools: ['Vercel', 'Docker', 'GitHub Actions'],
  },
  {
    step: 9,
    code: '09',
    title: 'Maintenance and Support',
    shortTitle: 'Support',
    phase: 'Launch',
    duration: 'Ongoing',
    summary:
      'Post-launch warranty, dependency updates, uptime monitoring, analytics review, and iterative feature expansions as your product grows.',
    activities: [
      'Post-launch bug warranty & rapid hotfixes',
      'Security patches & dependency upgrades',
      'Monthly feature sprints & conversion tuning',
    ],
    deliverables: ['30-Day Launch Warranty', 'Health & Uptime Reports', 'Priority Support Channel'],
    tools: ['Sentry', 'Git', 'Vercel Analytics'],
  },
];
