import type { ProjectItem } from './types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'adaptive-habit-routine',
    index: '01',
    title: 'Adaptive Habit & Routine Management System',
    subtitle: 'Full-Stack Development | AI Automation',
    category: 'Full-Stack & AI',
    status: 'In Development',
    overview:
      'An intelligent productivity application designed to help users manage schedules, track daily habits, and automatically reschedule missed tasks around fixed commitments.',
    image: '/projects/adaptive-habit.jpg',
    technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'LLM APIs', 'AI Agents'],
    liveUrl: 'https://github.com/mohitjindal-dev/adaptive-routine-system',
    githubUrl: 'https://github.com/mohitjindal-dev/adaptive-routine-system',
    featured: true,
    caseStudy: {
      clientType: 'Flagship Full-Stack & AI Project',
      timeline: 'In Development',
      challenge:
        'Static to-do lists break down as soon as a user misses one block, creating schedule debt instead of adapting intelligently around fixed classes or work hours.',
      solution:
        'Designing a full-stack habit and time-blocking engine backed by PostgreSQL with an AI agent layer that detects missed tasks, respects fixed calendar slots, and proposes realistic daily reschedules.',
      architecture: [
        'Personalized daily schedule builder & habit consistency tracking',
        'Automatic rescheduling logic that respects fixed commitments',
        'Daily, weekly, and monthly performance analytics views',
        'Conversational AI tracker with intelligent scheduling recommendations',
      ],
      outcomes: [
        { label: 'Core Stack', value: 'PERN + LLM' },
        { label: 'AI Mode', value: 'Tool Calling' },
        { label: 'Current Status', value: 'Building' },
      ],
    },
  },
  {
    id: 'placement-management-platform',
    index: '02',
    title: 'Placement Management & Intelligence Platform',
    subtitle: 'Full-Stack Development',
    category: 'Full-Stack',
    status: 'Planned',
    overview:
      'A centralized campus placement portal helping students manage company opportunities, eligibility checks, application pipelines, and interview preparation resources.',
    image: '/projects/placement-platform.jpg',
    technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL'],
    liveUrl: 'https://github.com/mohitjindal-dev/placement-intelligence-platform',
    githubUrl: 'https://github.com/mohitjindal-dev/placement-intelligence-platform',
    featured: true,
    caseStudy: {
      clientType: 'Campus Placement & Career System',
      timeline: 'Planned Architecture',
      challenge:
        'Students track scattered placement announcements, eligibility criteria, and interview deadlines manually across spreadsheets and chat groups.',
      solution:
        'Architecting a structured PostgreSQL + Express platform with automated eligibility filtering, role-based student/admin dashboards, and deadline tracking.',
      architecture: [
        'Student profiles with academic criteria & automated eligibility checking',
        'Job and company listings with multi-stage application tracking',
        'Admin placement coordinator dashboard & deadline notifications',
        'Curated interview preparation tracker & progress logs',
      ],
      outcomes: [
        { label: 'Database', value: 'PostgreSQL' },
        { label: 'Architecture', value: 'REST + RBAC' },
        { label: 'Current Status', value: 'Planned' },
      ],
    },
  },
  {
    id: 'excel-analytics-platform',
    index: '03',
    title: 'Excel Analytics Platform',
    subtitle: 'Full-Stack Development | Data Visualization',
    category: 'Data & Analytics',
    status: 'Planned',
    overview:
      'A web application for uploading Excel spreadsheets, extracting structured datasets, generating interactive visual reports, and surfacing AI-assisted insights.',
    image: '/projects/excel-analytics.jpg',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Charting', 'AI APIs'],
    liveUrl: 'https://github.com/mohitjindal-dev/excel-analytics-platform',
    githubUrl: 'https://github.com/mohitjindal-dev/excel-analytics-platform',
    featured: true,
    caseStudy: {
      clientType: 'Data Visualization & Reporting Tool',
      timeline: 'Planned Concept',
      challenge:
        'Non-technical teams frequently need instant interactive charts and plain-English summaries from raw Excel workbooks without manual pivot-table setup.',
      solution:
        'Planning a MERN pipeline that parses uploaded `.xlsx` / `.csv` files server-side, stores user report history, renders dynamic charts, and summarizes key trends via LLM APIs.',
      architecture: [
        'Secure Excel file upload & structured schema extraction pipeline',
        'Interactive multi-axis charts & customizable analytics dashboard',
        'User authentication with saved report history',
        'AI-generated executive summary & anomaly insights',
      ],
      outcomes: [
        { label: 'Stack', value: 'MERN + AI' },
        { label: 'Input Format', value: 'XLSX / CSV' },
        { label: 'Current Status', value: 'Planned' },
      ],
    },
  },
  {
    id: 'staygrid',
    index: '04',
    title: 'StayGrid — Booking & Renting App',
    subtitle: 'Full-Stack Marketplace Demo',
    category: 'Full-Stack',
    status: 'Shipped',
    overview:
      'Full-stack property booking and renting application enabling hosts to publish listing galleries and guests to filter, check dates, and manage reservations.',
    image: '/projects/staygrid.jpg',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://staygrid-demo.vercel.app',
    githubUrl: 'https://github.com/mohitjindal-dev/staygrid-booking',
    caseStudy: {
      clientType: 'Full-Stack Marketplace Reference',
      timeline: '4 Weeks',
      challenge:
        'Coordinate multi-image property uploads, date-conflict prevention, and fast filterable search in one responsive booking experience.',
      solution:
        'Built an Express + MongoDB REST backend with JWT authentication, atomic date-overlap checks, and a responsive listing grid.',
      architecture: [
        'REST API with host/guest roles and date-range conflict validation',
        'Responsive filter sidebar with nightly USD breakdown',
        'Clean booking confirmation and reservation management views',
      ],
      outcomes: [
        { label: 'Double Bookings', value: '0%' },
        { label: 'API Response', value: '< 60ms' },
        { label: 'Status', value: 'Shipped' },
      ],
    },
  },
  {
    id: 'technisum',
    index: '05',
    title: 'Technisum — Software Studio',
    subtitle: 'Responsive Company Website',
    category: 'Web Apps',
    status: 'Shipped',
    overview:
      'Modern dark-mode software consultancy website engineered for crisp typography, high Lighthouse scores, and structured client inquiry funnels.',
    image: '/projects/technisum.jpg',
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'REST API'],
    liveUrl: 'https://technisum-demo.vercel.app',
    githubUrl: 'https://github.com/mohitjindal-dev/technisum-platform',
    caseStudy: {
      clientType: 'B2B Agency Web Presence',
      timeline: '3 Weeks',
      challenge:
        'Deliver a fast, responsive agency website with clear service positioning and validated project inquiry capture.',
      solution:
        'Built modular Tailwind sections with strict semantic HTML, accessible interactive controls, and clean lead capture validation.',
      architecture: [
        'Modular component system with consistent 1px grid borders',
        'Mobile-first responsive layout across all screen breakpoints',
        'Validated inquiry form with structured submission summary',
      ],
      outcomes: [
        { label: 'Performance', value: '99 / 100' },
        { label: 'First Paint', value: '0.7s' },
        { label: 'Status', value: 'Shipped' },
      ],
    },
  },
  {
    id: 'pulsefit',
    index: '06',
    title: 'PulseFit — Fitness & Exercise Hub',
    subtitle: 'API-Powered Web Application',
    category: 'Web Apps',
    status: 'Shipped',
    overview:
      'Responsive workout web app integrating exercise REST APIs with muscle-group filtering, guided exercise cards, and client-side query caching.',
    image: '/projects/pulsefit.jpg',
    technologies: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'REST API'],
    liveUrl: 'https://pulsefit-demo.vercel.app',
    githubUrl: 'https://github.com/mohitjindal-dev/pulsefit-app',
    caseStudy: {
      clientType: 'Interactive API Web App',
      timeline: '2 Weeks',
      challenge:
        'Avoid redundant third-party API calls and layout shifts while filtering large lists of exercises on mobile devices.',
      solution:
        'Implemented debounced category filtering, local API caching, and responsive exercise media cards.',
      architecture: [
        'Cached REST API adapter reducing redundant external calls',
        'Muscle-group filter tabs and interactive exercise detail cards',
        'Responsive dark athletic interface built with CSS Grid & Flexbox',
      ],
      outcomes: [
        { label: 'API Calls Saved', value: '75%' },
        { label: 'Mobile Usability', value: '100%' },
        { label: 'Status', value: 'Shipped' },
      ],
    },
  },
];
