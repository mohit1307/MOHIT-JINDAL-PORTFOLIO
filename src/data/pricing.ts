import type { PricingTier } from './types';

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter-website',
    name: 'Starter Website',
    priceUsd: '$499',
    billingNote: 'One-time · Fixed scope',
    deliveryTime: '7–10 Days Delivery',
    description:
      'Ideal for founders, creators, and growing businesses needing a sharp, fast, conversion-ready web presence.',
    features: [
      'Up to 5 custom responsive pages',
      'Mobile, tablet & desktop optimization',
      'Contact / lead capture form integration',
      'On-page SEO & OpenGraph metadata',
      'Deployment to Vercel / custom domain',
      '14 days post-launch bug support',
    ],
    ctaText: 'Select Starter ($499)',
  },
  {
    id: 'growth-web-app',
    name: 'Growth Web App',
    badge: 'Most Popular',
    priceUsd: '$1,299',
    billingNote: 'One-time · Milestone based',
    deliveryTime: '2–4 Weeks Delivery',
    description:
      'Built for startups and agencies launching full-stack SaaS products, client portals, or dynamic business platforms.',
    features: [
      'Custom UI/UX design system + frontend',
      'Node.js / Express or Next.js backend API',
      'Authentication, roles & database (Mongo/SQL)',
      'Stripe payments or third-party API sync',
      'Admin dashboard & analytics integration',
      '30 days priority support & warranty',
    ],
    popular: true,
    ctaText: 'Select Growth ($1,299)',
  },
  {
    id: 'enterprise-platform',
    name: 'Custom Platform',
    priceUsd: '$2,499+',
    billingNote: 'Custom quote · Sprint or Retainer',
    deliveryTime: '4–8 Weeks Delivery',
    description:
      'End-to-end engineering for complex marketplaces, AI workflows, real-time apps, and dedicated agency retainers.',
    features: [
      'Full architecture & system design docs',
      'Real-time WebSockets / AI pipeline integration',
      'Multi-tenant dashboards & advanced RBAC',
      'Automated QA suite & CI/CD workflows',
      'Performance tuning (95+ Core Web Vitals)',
      'Dedicated Slack/Discord & ongoing SLA',
    ],
    ctaText: 'Request Custom Quote',
  },
];
