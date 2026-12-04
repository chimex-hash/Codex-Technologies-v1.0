import { Project, Service, Testimonial, ProcessStep } from '../types';

import heroWorkspace from '../assets/images/hero_workspace_display_1791296689297.jpg';
import portfolioFintech from '../assets/images/portfolio_fintech_dashboard_1791296702489.jpg';
import portfolioEcommerce from '../assets/images/portfolio_ecommerce_platform_1791296714026.jpg';
import portfolioSaas from '../assets/images/portfolio_saas_workflow_1791296724737.jpg';

export const HERO_IMAGE = heroWorkspace;

export const SERVICES: Service[] = [
  {
    id: 'web-apps',
    number: '01',
    title: 'Bespoke Web Applications',
    subtitle: 'Mission-critical client portals, dashboards, and interactive platforms',
    description:
      'We engineer production-grade, highly responsive web applications built with modern frameworks and resilient cloud backends. Engineered for high transaction volumes, smooth visual interactions, and instant load times.',
    deliverables: [
      'Custom web platforms, customer portals & dashboards',
      'Real-time updates & interactive team collaboration',
      'Secure user accounts & multi-tier role permissions',
      'Thorough quality assurance & automated reliability testing'
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    idealFor: 'Fintech startups, enterprise SaaS, and operational internal platforms.'
  },
  {
    id: 'ecommerce',
    number: '02',
    title: 'High-Performance E-Commerce',
    subtitle: 'Editorial storefronts that turn visitors into brand advocates',
    description:
      'Bespoke digital shopping experiences tailored for lifestyle and luxury brands. We bypass slow, rigid templates to deliver lightning-fast custom storefronts that maximize sales and customer checkout.',
    deliverables: [
      'Custom online storefronts & seamless payment checkout',
      'Instant page loads on mobile & desktop (under 1 second)',
      'Real-time inventory & international currency support',
      'Effortless mobile shopping & 2-step checkout flow'
    ],
    tech: ['Next.js', 'Stripe Payments', 'Tailwind CSS', 'Fast Global CDN'],
    idealFor: 'Direct-to-consumer labels, luxury boutiques, and subscription retailers.'
  },
  {
    id: 'frontend-architecture',
    number: '03',
    title: 'Design Systems & Brand Consistency',
    subtitle: 'Unified brand styles, reusable interface components, and polished design',
    description:
      'Transform fragmented websites into cohesive, beautiful design systems. We create modular component libraries that look stunning, adapt to any screen size, and stay consistent across your entire brand.',
    deliverables: [
      'Accessible, responsive components designed for all devices',
      'Centralized brand colors, typography, and styling guides',
      'Pixel-perfect translation from Figma design into live web pages',
      'Modernizing older websites into clean, fast, maintainable software'
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Figma', 'Storybook'],
    idealFor: 'Scaling companies needing unified brand design across multiple products.'
  },
  {
    id: 'api-infrastructure',
    number: '04',
    title: 'Cloud Systems & Secure Integrations',
    subtitle: 'Reliable databases, third-party service connections, and secure cloud hosting',
    description:
      'Robust cloud services that power your web application behind the scenes. We connect your platform to payments, CRM tools, and business databases with 99.9% uptime.',
    deliverables: [
      'Fast, secure data connections between all your tools',
      'High-capacity databases organized for speed and scale',
      'Automated business workflows & third-party integrations',
      'Automated continuous backups and reliable cloud hosting'
    ],
    tech: ['Node.js', 'PostgreSQL', 'Secure APIs', 'Docker', 'Google Cloud'],
    idealFor: 'Companies requiring automated operations and dependable data flow.'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'paytrack-portal',
    title: 'PayTrack Invoice & Cashflow Portal',
    client: 'Crestline Logistics, Lagos',
    category: 'web-app',
    categoryLabel: 'Business Web Application',
    year: '2025',
    summary:
      'A clean, scalable invoicing and payment tracking dashboard built for an SME logistics team to issue client invoices, verify Paystack transfers, and monitor monthly cashflow.',
    deliverables: [
      'Automated PDF invoice & receipt generation',
      'Paystack payment link & webhook verification',
      'Role-based access for admin & finance staff'
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    metrics: [
      { label: 'Page Load Time', value: '0.8s' },
      { label: 'Invoices / Month', value: '1,200+' },
      { label: 'Build Turnaround', value: '3 Weeks' }
    ],
    image: portfolioFintech,
    featured: true,
    challenge:
      'The client was tracking customer payments manually across spreadsheets and WhatsApp screenshots, leading to delayed dispatch approvals and reconciliation errors at month-end.',
    solution:
      'Engineered a structured React and PostgreSQL web portal with clean REST APIs, instant invoice status filters, and automatic Paystack webhook reconciliation ready to scale across multiple branches.',
    outcome:
      'Cut payment verification time from hours to seconds, eliminated duplicate receipt errors, and gave management a clear daily view of receivables.'
  },
  {
    id: 'lagos-thread-store',
    title: 'Lagos Thread Storefront',
    client: 'Lagos Thread Studio',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce Storefront',
    year: '2025',
    summary:
      'A fast, mobile-first online apparel store with instant category filtering, Paystack card & bank transfer checkout, and a simple inventory dashboard for non-technical staff.',
    deliverables: [
      'Mobile-first product catalog & quick cart drawer',
      'Paystack checkout with card & transfer support',
      'Admin panel for stock, pricing & order status updates'
    ],
    techStack: ['React', 'Tailwind CSS', 'Paystack API', 'Node.js', 'PostgreSQL'],
    metrics: [
      { label: 'Mobile Load Speed', value: '0.9s' },
      { label: 'Checkout Completion', value: '+64%' },
      { label: 'Mobile Traffic Share', value: '88%' }
    ],
    image: portfolioEcommerce,
    featured: true,
    challenge:
      'Customers were abandoning orders when switching between Instagram DMs and a slow template website that struggled to load product photos on Nigerian mobile networks.',
    solution:
      'Built a lightweight custom storefront with compressed responsive images, clean category search, and a straightforward 2-step Paystack checkout flow.',
    outcome:
      'Increased completed online orders by 64% within two months and freed the team from answering repetitive size and availability DMs.'
  },
  {
    id: 'clinicdesk-manager',
    title: 'ClinicDesk Booking & Queue App',
    client: 'MedBridge Diagnostics, Abuja',
    category: 'saas',
    categoryLabel: 'Scheduling & Operations App',
    year: '2024',
    summary:
      'A modular appointment booking and patient queue management system enabling patients to reserve time slots online while front-desk staff manage daily check-ins in real time.',
    deliverables: [
      'Online patient slot booking & confirmation emails',
      'Front-desk check-in board & queue status view',
      'Clean database schema built for multi-branch growth'
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    metrics: [
      { label: 'Wait Time Reduction', value: '45%' },
      { label: 'Weekly Bookings', value: '500+' },
      { label: 'System Uptime', value: '99.9%' }
    ],
    image: portfolioSaas,
    featured: true,
    challenge:
      'Paper appointment logbooks led to overlapping bookings, long morning waiting room queues, and no reliable history of returning patient visits.',
    solution:
      'Designed a clean, low-bandwidth web application with conflict-free slot validation, instant patient lookup, and automated booking confirmation emails.',
    outcome:
      'Reduced average patient waiting times by 45% and gave clinic receptionists a reliable system that stayed fast even on basic office computers.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Tunde Adeyemi',
    role: 'Operations Director',
    company: 'Crestline Logistics',
    location: 'Ikeja, Lagos',
    quote:
      'Before working with Codex Technologies, our accounts team spent every evening matching bank alerts to WhatsApp chats. The invoicing portal they built is straightforward, loads fast even on mobile data, and our staff picked it up in one afternoon.',
    verified: true,
    metric: 'Delivered in 3 weeks · Zero payment reconciliation errors',
    avatarInitials: 'TA'
  },
  {
    id: 't2',
    author: 'Funke Balogun',
    role: 'Creative Director',
    company: 'Lagos Thread Studio',
    location: 'Lekki, Lagos',
    quote:
      'Most of our customers shop from their phones on Instagram. Codex replaced our sluggish template site with a clean storefront that loads quickly and lets people pay with Paystack transfer or card without messaging us first.',
    verified: true,
    metric: '+64% increase in completed self-service orders',
    avatarInitials: 'FB'
  },
  {
    id: 't3',
    author: 'Ibrahim Musa',
    role: 'Clinic Administrator',
    company: 'MedBridge Diagnostics',
    location: 'Wuse II, Abuja',
    quote:
      'Our front desk used to struggle with double bookings every Monday morning. The booking and queue dashboard Codex built is reliable, easy to update, and cut our patients’ waiting time nearly in half.',
    verified: true,
    metric: '45% shorter patient wait times · 500+ weekly bookings',
    avatarInitials: 'IM'
  },
  {
    id: 't4',
    author: 'Chidinma Okafor',
    role: 'Managing Partner',
    company: 'Oakridge Properties',
    location: 'Port Harcourt, Rivers',
    quote:
      'What stood out most was their honesty and clarity. They explained every step in plain language, delivered our multi-page property website on the exact date promised, and set up direct WhatsApp and email leads that work seamlessly.',
    verified: true,
    metric: 'Launched on schedule · Instant mobile inquiry capture',
    avatarInitials: 'CO'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Project Planning',
    duration: 'Week 1',
    description:
      'We analyze your product goals, business requirements, user needs, and speed targets to establish a clear roadmap and fixed delivery milestones.',
    deliverables: ['Project Scope & Blueprint', 'Data & Workflow Plan', 'Clickable Interactive Wireframes', 'Fixed Milestone Agreement']
  },
  {
    step: '02',
    title: 'Interactive Design & Prototyping',
    duration: 'Week 2',
    description:
      'We craft high-fidelity interface layouts and component styles that embody your brand identity while adhering to strict accessibility and mobile-first standards.',
    deliverables: ['Brand Design Guide', 'Interactive High-Fidelity Prototype', 'Responsive Mobile & Desktop Specs', 'Typography & Visual Assets']
  },
  {
    step: '03',
    title: 'Development & Quality Testing',
    duration: 'Weeks 3–5',
    description:
      'We execute rapid development sprints with clean code, automated testing, and preview deployments after every milestone so you can test features live in real time.',
    deliverables: ['Clean, Scalable Codebase', 'Weekly Interactive Preview Links', 'Automated Quality Checks', 'Speed & Security Audits']
  },
  {
    step: '04',
    title: 'Optimization, Security & Launch',
    duration: 'Week 6',
    description:
      'Comprehensive security checks, search engine optimization, ultra-fast worldwide delivery setup, and smooth zero-downtime launch, followed by complete handover documentation.',
    deliverables: ['Live Cloud Deployment', 'Complete User & Admin Guides', 'Speed & Performance Certification', '30-Day Post-Launch Warranty']
  }
];

export const TECH_CAPABILITIES = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vite', 'Modern Web Standards'] },
  { category: 'Backend & Cloud', items: ['Node.js', 'PostgreSQL', 'Secure Cloud APIs', 'Live Data Sync', 'Fast Databases'] },
  { category: 'Performance & Quality', items: ['Instant Page Loads', 'Mobile Optimization', 'Automated Testing', 'Accessibility Standards', 'Worldwide Fast CDN'] },
  { category: 'Platform & Tools', items: ['Google Cloud', 'Amazon AWS', 'Vercel Edge', 'Stripe Payments', 'Automated Backups', 'Figma Design'] }
];

export const FAQ_ITEMS = [
  {
    question: 'How do we get started on a project together?',
    answer:
      'Simply fill out our project inquiry form below or schedule an introductory 20-minute discovery call. We review your requirements, determine timeline feasibility, and provide a transparent, fixed-scope proposal within 48 hours.'
  },
  {
    question: 'What is your typical project timeline?',
    answer:
      'Most bespoke web applications and high-performance storefronts take between 3 to 6 weeks from kickoff to production deployment. For smaller scoped features or design system refactors, delivery can occur in 1 to 2 weeks.'
  },
  {
    question: 'Do you work on fixed-price or time-and-materials basis?',
    answer:
      'We primarily work on milestone-based fixed-price contracts with clear deliverable guarantees so you never have surprise budget overruns. For ongoing product evolution, we also offer dedicated monthly engineering retainers.'
  },
  {
    question: 'How do you ensure top-tier loading speed and SEO?',
    answer:
      'We build every site with clean, lightweight code, automatic image compression, ultra-fast worldwide content delivery, and search engine best practices. Every project is tested to ensure it scores in the top 5% for global web speed.'
  },
  {
    question: 'What happens after the site launches?',
    answer:
      'Every project includes a 30-day comprehensive post-launch warranty and bug-fix support. We also provide full documentation, clean codebase walkthroughs, and optional monthly maintenance retainers.'
  }
];
