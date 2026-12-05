import type { ServiceItem } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'full-stack-apps',
    index: '01',
    title: 'Full-Stack Web Apps',
    tagline: 'End-to-End Product Engineering',
    description:
      'Production-ready SaaS dashboards, booking platforms, and custom web applications built with React, Next.js, Node.js, and modern databases.',
    deliverables: [
      'REST / GraphQL & WebSocket APIs',
      'Authentication & Role Permissions',
      'Database Modeling & Optimization',
    ],
    ctaLabel: 'Book Full-Stack Build',
  },
  {
    id: 'business-saas-websites',
    index: '02',
    title: 'Business & SaaS Websites',
    tagline: 'Conversion-Focused & SEO Ready',
    description:
      'Fast, responsive company websites and landing pages engineered to turn visitors into qualified leads with top Core Web Vitals.',
    deliverables: [
      'Technical SEO & Schema Setup',
      'CMS / Dynamic Content Workflows',
      'Analytics & Conversion Tracking',
    ],
    featured: true,
    ctaLabel: 'Launch Your Website',
  },
  {
    id: 'ui-ux-frontend',
    index: '03',
    title: 'UI/UX & Design Systems',
    tagline: 'Figma to Pixel-Accurate Code',
    description:
      'Clean, accessible interfaces, interactive micro-animations, and reusable component libraries tailored for desktop, tablet, and mobile.',
    deliverables: [
      'Wireframes & Interactive Prototypes',
      'Reusable Tailwind Component Kits',
      'Responsive Accessibility Audits',
    ],
    ctaLabel: 'Design My Interface',
  },
  {
    id: 'api-fixes-maintenance',
    index: '04',
    title: 'APIs, Bug Fixes & Scaling',
    tagline: 'Rapid Troubleshooting & Support',
    description:
      'Stuck on deployment errors, slow queries, or third-party API integrations? Get targeted debugging, payment setup, and ongoing maintenance.',
    deliverables: [
      'Stripe / Payment & Webhook Setup',
      'Deployment & CI/CD Pipelines',
      'Performance & Security Hardening',
    ],
    ctaLabel: 'Request Tech Support',
  },
];
