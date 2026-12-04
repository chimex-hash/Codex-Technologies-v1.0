import React, { useState } from 'react';
import {
  Check,
  ArrowRight,
  Sparkles,
  Smartphone,
  Globe,
  Sliders,
  ShieldCheck,
  Zap,
  Clock,
  Layers,
  CreditCard,
  Database
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export interface PricingPlan {
  id: string;
  category: 'web' | 'mobile' | 'enterprise';
  name: string;
  badge?: string;
  featured?: boolean;
  price: string;
  priceNumeric: number;
  timeline: string;
  description: string;
  idealFor: string;
  highlights: string[];
  deliverables: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'single-page',
    category: 'web',
    name: '1-Pager Launchpad',
    badge: 'Quickest Turnaround',
    price: '₦180,000',
    priceNumeric: 180000,
    timeline: '3 – 5 Days Delivery',
    description: 'A focused, high-converting single-page landing site designed to capture leads, sell a key service, or launch a product.',
    idealFor: 'Product launches, solopreneurs, event pages, marketing campaigns, and fast go-to-market validation.',
    highlights: ['1 High-Converting Page', 'Lightning Fast (< 0.8s)', 'Mobile First Layout', 'Direct WhatsApp & Lead Form'],
    deliverables: [
      'Bespoke single-page visual layout tailored to your brand',
      'Hero section, value proposition, services, social proof & FAQ',
      'Instant lead capture form connected to your direct email',
      'Direct WhatsApp chat button for instant customer inquiries',
      'Complete mobile & tablet responsive optimization',
      'Google SEO meta tags & social share card setup',
      'Free domain connection & SSL security certificate setup',
      '14-day post-launch warranty and bug fixes'
    ]
  },
  {
    id: 'multi-page',
    category: 'web',
    name: 'Multi-Page Business Site',
    badge: 'Most Popular',
    featured: true,
    price: '₦550,000',
    priceNumeric: 550000,
    timeline: '2 – 3 Weeks Delivery',
    description: 'A comprehensive 5 to 10 page corporate website that establishes credibility, ranks on Google, and converts visitors into loyal clients.',
    idealFor: 'Established businesses, consulting agencies, corporate firms, healthcare clinics, and service providers.',
    highlights: ['5 – 10 Structured Pages', 'Content Management System (CMS)', 'Search Engine Optimization (SEO)', '30-Day Support'],
    deliverables: [
      '5 to 10 custom pages (Home, About Us, Services, Portfolio/Case Studies, Blog/News, Contact, Legal)',
      'Modern Content Management System (easily update text, photos & blog posts with zero coding)',
      'Custom visual design aligned with your corporate brand identity',
      'Multi-channel inquiry forms with instant email notifications',
      'Comprehensive Google Search Console & SEO indexing setup',
      'Interactive maps, team profiles, and testimonial showcase',
      'Global speed optimization scoring in top 5% worldwide',
      '30-day post-launch warranty & personalized video walkthrough'
    ]
  },
  {
    id: 'ecommerce-webapp',
    category: 'web',
    name: 'Full Web App & E-Commerce',
    badge: 'High Performance',
    price: '₦1,450,000',
    priceNumeric: 1450000,
    timeline: '3 – 5 Weeks Delivery',
    description: 'A robust custom web application or e-commerce platform with customer authentication, real-time database, and seamless Nigerian payment gateways.',
    idealFor: 'Online retail brands, customer self-service portals, subscription services, and custom SaaS platforms.',
    highlights: ['Paystack & Flutterwave Integration', 'User Accounts & Auth', 'Custom Admin Dashboard', '60-Day Support'],
    deliverables: [
      'Full-stack custom web application or branded e-commerce store',
      'Nigerian payment gateways integration (Paystack, Flutterwave, Moniepoint) plus Stripe/Cards',
      'Secure user accounts, authentication & customer dashboards',
      'Product catalog, interactive cart, coupon system & real-time inventory tracking',
      'Private Admin Management Console to manage orders, users, transactions & metrics',
      'Automated email receipts, invoices, and notification triggers',
      'High-capacity PostgreSQL cloud database & automated nightly backups',
      '60-day post-launch warranty and dedicated engineering support'
    ]
  },
  {
    id: 'mobile-mvp',
    category: 'mobile',
    name: 'Mobile App MVP',
    badge: 'Essential Mobile',
    price: '₦1,850,000',
    priceNumeric: 1850000,
    timeline: '4 – 6 Weeks Delivery',
    description: 'A streamlined mobile application focused on core user interactions, cloud database synchronization, and rapid market validation.',
    idealFor: 'Startups testing a mobile concept with real Nigerian and global users before scaling up.',
    highlights: ['iOS or Android Targeted', 'Cloud Sync & Auth', 'Clean Modern UX', 'Push Notification Setup'],
    deliverables: [
      'Custom native-feel mobile interface for iOS or Android',
      'User login via Email, Google, or phone number OTP verification',
      'Cloud database with real-time data synchronization',
      'Essential push notifications system for user retention',
      'Secure REST/GraphQL backend API endpoints',
      'App store asset generation & test build distribution',
      '30-day post-launch warranty and bug fixes'
    ]
  },
  {
    id: 'cross-platform-mobile',
    category: 'mobile',
    name: 'Cross-Platform Mobile App',
    badge: 'Flagship Mobile',
    featured: true,
    price: '₦3,400,000',
    priceNumeric: 3400000,
    timeline: '6 – 8 Weeks Delivery',
    description: 'A complete, production-grade cross-platform mobile application launched on both Apple App Store and Google Play Store.',
    idealFor: 'Ambitious businesses requiring a polished mobile experience across both iPhone and Android devices.',
    highlights: ['Dual Launch: iOS & Android', 'In-App Payment SDKs', 'Offline Mode & Biometrics', 'Store Publishing Help'],
    deliverables: [
      'Single codebase running natively on both iOS (Apple) and Android (Google)',
      'Integrated Nigerian payment gateways (Paystack/Flutterwave mobile SDKs)',
      'Biometric authentication (Face ID & Fingerprint touch login)',
      'Offline caching & automatic background data synchronization',
      'Advanced targeted push notifications & deep-linking support',
      'Custom admin panel for managing mobile users, content & notifications',
      'Full App Store Review & Google Play Store publishing guidance',
      '90-day post-launch warranty and continuous maintenance'
    ]
  },
  {
    id: 'enterprise-custom',
    category: 'enterprise',
    name: 'Enterprise Custom Architecture',
    badge: 'Bespoke Scale',
    price: '₦6,500,000+',
    priceNumeric: 6500000,
    timeline: '8 – 12+ Weeks Delivery',
    description: 'Large-scale distributed systems, multi-tenant SaaS architectures, fintech compliance, and high-concurrency enterprise infrastructure.',
    idealFor: 'Fintechs, banks, logistics operations, and institutions handling high-frequency daily transactions.',
    highlights: ['High Concurrency', 'Role-Based Access Control', 'Regulatory Security', 'Dedicated SLA'],
    deliverables: [
      'Custom cloud microservices or modular scalable monolith architecture',
      'Role-based access control (RBAC) with audit logs and permissions matrix',
      'Real-time data streaming & websocket connections for live market updates',
      'Bank-grade data encryption at rest and in transit',
      'Load-balanced cloud deployment with 99.9% uptime architecture',
      'Automated CI/CD deployment pipelines & comprehensive automated test suites',
      'Full technical documentation, architectural blueprints & knowledge transfer',
      'Dedicated enterprise engineering support with custom Service Level Agreement (SLA)'
    ]
  }
];

interface AddOnOption {
  id: string;
  label: string;
  cost: number;
  costFormatted: string;
  description: string;
}

const ADD_ONS: AddOnOption[] = [
  {
    id: 'paystack-gateway',
    label: 'Paystack & Flutterwave Gateway',
    cost: 120000,
    costFormatted: '₦120,000',
    description: 'Receive card payments, bank transfers, USSD, and instant Nigerian bank payouts.'
  },
  {
    id: 'cms-system',
    label: 'Custom Content Management (CMS)',
    cost: 150000,
    costFormatted: '₦150,000',
    description: 'Empower non-technical staff to update articles, images, and services without code.'
  },
  {
    id: 'admin-dashboard',
    label: 'Dedicated Admin Dashboard',
    cost: 350000,
    costFormatted: '₦350,000',
    description: 'Private backend portal for customer records, sales tracking, and operational metrics.'
  },
  {
    id: 'seo-booster',
    label: 'Advanced SEO & Google Indexing',
    cost: 85000,
    costFormatted: '₦85,000',
    description: 'Structured schema markup, sitemap generation, Google Business & keyword ranking prep.'
  },
  {
    id: 'push-notifications',
    label: 'Push Notifications & Offline Sync',
    cost: 220000,
    costFormatted: '₦220,000',
    description: 'Engage users with real-time push alerts and offline-ready cached browsing.'
  },
  {
    id: 'app-store-publishing',
    label: 'App Store & Play Store Publishing',
    cost: 160000,
    costFormatted: '₦160,000',
    description: 'Full handling of App Store guidelines, bundle compliance, and review submission.'
  }
];

interface PricingProps {
  onSelectPlan: (planName: string, budgetRange: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'web' | 'mobile' | 'calculator'>('all');

  // Calculator State
  const [calcBaseType, setCalcBaseType] = useState<'1-page' | 'multi-page' | 'webapp' | 'mobile'>('1-page');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['paystack-gateway']);

  const basePrices: Record<string, { label: string; cost: number; days: string }> = {
    '1-page': { label: '1-Page High-Converting Landing Page', cost: 180000, days: '3–5 Days' },
    'multi-page': { label: 'Multi-Page Business Website (5–10 Pages)', cost: 550000, days: '2–3 Weeks' },
    'webapp': { label: 'Custom Web Application / E-Commerce Store', cost: 1450000, days: '3–5 Weeks' },
    'mobile': { label: 'Cross-Platform Mobile App (iOS & Android)', cost: 3400000, days: '6–8 Weeks' }
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calcTotal = () => {
    const base = basePrices[calcBaseType].cost;
    const addonsCost = selectedAddons.reduce((sum, id) => {
      const match = ADD_ONS.find((a) => a.id === id);
      return sum + (match ? match.cost : 0);
    }, 0);
    return base + addonsCost;
  };

  const formatNaira = (amount: number) => {
    return '₦' + amount.toLocaleString('en-NG');
  };

  const filteredPlans = PRICING_PLANS.filter((plan) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'web') return plan.category === 'web' || plan.category === 'enterprise';
    if (activeTab === 'mobile') return plan.category === 'mobile' || plan.category === 'enterprise';
    return true;
  });

  return (
    <section id="pricing" className="py-20 md:py-28 border-t border-slate-200 dark:border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#00E5B3] tracking-wider uppercase mb-3 flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                <span>Plans &amp; Realistic Pricing</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Packages
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-300 dark:border-white/[0.08] self-start md:self-auto overflow-x-auto max-w-full">
              <button
                onClick={() => setActiveTab('all')}
                type="button"
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'all'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                All Packages
              </button>
              <button
                onClick={() => setActiveTab('web')}
                type="button"
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'web'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5 text-blue-500" />
                <span>Web Sites &amp; Apps</span>
              </button>
              <button
                onClick={() => setActiveTab('mobile')}
                type="button"
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'mobile'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5 text-[#00E5B3]" />
                <span>Mobile Apps</span>
              </button>
              <button
                onClick={() => setActiveTab('calculator')}
                type="button"
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'calculator'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Custom Calculator</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* View Mode 1: Standard Packages Grid */}
        {activeTab !== 'calculator' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredPlans.map((plan, index) => {
              const isPopular = plan.featured;
              return (
                <ScrollReveal key={plan.id} direction="up" delay={index * 100}>
                  <div
                    className={`relative rounded-2xl flex flex-col justify-between p-6 sm:p-8 h-full transition-all duration-200 ${
                      isPopular
                        ? 'bg-white dark:bg-[#0d1424] border-2 border-blue-500 shadow-xl shadow-blue-500/10'
                        : 'bg-white dark:bg-[#0c111d] border border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20 shadow-sm'
                    }`}
                  >
                    {/* Top Ribbon Badge */}
                    {plan.badge && (
                      <div className="absolute -top-3 left-6">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase shadow-sm ${
                            isPopular
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10'
                          }`}
                        >
                          {isPopular && <Sparkles className="w-3 h-3 text-[#00E5B3]" />}
                          <span>{plan.badge}</span>
                        </span>
                      </div>
                    )}

                    <div>
                      {/* Plan Header */}
                      <div className="pt-2">
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                          {plan.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                          {plan.description}
                        </p>
                      </div>

                      {/* Price Block */}
                      <div className="mt-6 py-4 border-y border-slate-100 dark:border-white/[0.06]">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-slate-900 dark:text-white">
                            {plan.price}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                            fixed milestone
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-2 text-xs text-slate-600 dark:text-slate-400">
                          <Clock className="w-3.5 h-3.5 text-[#00E5B3]" />
                          <span>Timeline: {plan.timeline}</span>
                        </div>
                      </div>

                      {/* Target Audience */}
                      <div className="mt-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border border-slate-200/60 dark:border-white/[0.04]">
                        <span className="font-semibold text-slate-800 dark:text-slate-300">Best for: </span>
                        {plan.idealFor}
                      </div>

                      {/* Deliverables Checklist */}
                      <div className="mt-6 space-y-2.5">
                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                          Key Deliverables:
                        </div>
                        <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                          {plan.deliverables.slice(0, 5).map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-[#00E5B3] shrink-0 mt-0.5" />
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action CTA */}
                    <div className="mt-8 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
                      <button
                        onClick={() => onSelectPlan(plan.name, plan.price)}
                        type="button"
                        className={`w-full py-3 px-4 rounded-xl text-xs font-semibold transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-xs ${
                          isPopular
                            ? 'bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white shadow-blue-500/25'
                            : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10'
                        }`}
                      >
                        <span>Select Plan &amp; Inquire</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        ) : (
          /* View Mode 2: Interactive Project Cost Estimator */
          <ScrollReveal direction="up" delay={0}>
            <div className="bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-white/10 rounded-2xl p-6 sm:p-10 shadow-xl">
              <div className="max-w-3xl mb-8">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00E5B3] uppercase tracking-wider mb-2">
                  <Sliders className="w-4 h-4" />
                  <span>Build Your Custom Scope</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  Interactive Naira Investment Calculator
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2">
                  Select your core platform foundation and toggle the specific features and integrations required for your business to see an instant, realistic budget estimation.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Options Column */}
                <div className="lg:col-span-7 space-y-8">
                  {/* Step 1: Base Platform Scope */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 dark:text-slate-300 uppercase tracking-wider mb-3">
                      1. Select Platform Foundation
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(
                        [
                          { key: '1-page', title: '1-Page Landing Page', price: '₦180,000', timeline: '3–5 Days' },
                          { key: 'multi-page', title: 'Multi-Page Site (5-10 Pages)', price: '₦550,000', timeline: '2–3 Weeks' },
                          { key: 'webapp', title: 'Custom Web App / Store', price: '₦1,450,000', timeline: '3–5 Weeks' },
                          { key: 'mobile', title: 'Mobile App (iOS & Android)', price: '₦3,400,000', timeline: '6–8 Weeks' }
                        ] as const
                      ).map((item) => {
                        const isSelected = calcBaseType === item.key;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => setCalcBaseType(item.key)}
                            className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-blue-50 dark:bg-blue-600/15 border-blue-500 shadow-sm'
                                : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-slate-900 dark:text-white">
                                {item.title}
                              </span>
                              {isSelected && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                            </div>
                            <div className="mt-2 flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
                              <span className="font-semibold text-slate-900 dark:text-white">{item.price}</span>
                              <span>{item.timeline}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Add-on Features */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 dark:text-slate-300 uppercase tracking-wider mb-3">
                      2. Optional Specialized Add-ons
                    </label>
                    <div className="space-y-2.5">
                      {ADD_ONS.map((addon) => {
                        const isChecked = selectedAddons.includes(addon.id);
                        return (
                          <div
                            key={addon.id}
                            onClick={() => toggleAddon(addon.id)}
                            className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                              isChecked
                                ? 'bg-emerald-500/5 dark:bg-emerald-500/10 border-emerald-500/30'
                                : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/10'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => {}} // handled by parent onClick
                                className="mt-1 h-4 w-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 cursor-pointer"
                              />
                              <div>
                                <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                                  {addon.label}
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                  {addon.description}
                                </div>
                              </div>
                            </div>
                            <div className="text-xs font-mono font-bold text-emerald-600 dark:text-[#00E5B3] shrink-0">
                              +{addon.costFormatted}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Estimate Summary Column */}
                <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-900/80 rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-white/[0.08] space-y-6 sticky top-24">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Estimated Project Investment
                    </div>
                    <div className="text-3xl sm:text-4xl font-extrabold font-mono text-slate-900 dark:text-white text-emerald-600 dark:text-[#00E5B3]">
                      {formatNaira(calcTotal())}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Estimated timeline: <span className="font-semibold text-slate-700 dark:text-slate-300">{basePrices[calcBaseType].days}</span>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 dark:border-white/[0.08] pt-4 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600 dark:text-slate-400">
                      <span>Base platform:</span>
                      <span className="font-medium text-slate-900 dark:text-white font-mono">
                        {formatNaira(basePrices[calcBaseType].cost)}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-600 dark:text-slate-400">
                      <span>Selected add-ons ({selectedAddons.length}):</span>
                      <span className="font-medium text-slate-900 dark:text-white font-mono">
                        +
                        {formatNaira(
                          selectedAddons.reduce((acc, id) => {
                            const found = ADD_ONS.find((a) => a.id === id);
                            return acc + (found ? found.cost : 0);
                          }, 0)
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-600 dark:text-slate-400">
                      <span>Warranty &amp; Handover:</span>
                      <span className="font-medium text-emerald-600 dark:text-emerald-400">Included (Free)</span>
                    </div>
                  </div>

                  {/* Included Guarantees */}
                  <div className="bg-white dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-white/[0.06] space-y-2 text-xs text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                      <ShieldCheck className="w-4 h-4 text-[#00E5B3]" />
                      <span>Codex Delivery Guarantees</span>
                    </div>
                    <ul className="space-y-1.5 pl-6 list-disc">
                      <li>Milestone payments tied to working previews</li>
                      <li>Sub-second loading speed audit guarantee</li>
                      <li>Clean code ownership and full copyright handover</li>
                    </ul>
                  </div>

                  <button
                    onClick={() =>
                      onSelectPlan(
                        `Custom Scope: ${basePrices[calcBaseType].label}`,
                        formatNaira(calcTotal())
                      )
                    }
                    type="button"
                    className="w-full py-3.5 px-4 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-500/25"
                  >
                    <span>Proceed With This Custom Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Value Comparison Banner */}
        <ScrollReveal direction="up" delay={200}>
          <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-blue-600/10 via-emerald-500/10 to-transparent border border-blue-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                Need a tailored quotation or contract review?
              </div>
              <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Have specific requirements or a custom enterprise brief?
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl">
                We provide free technical scoping sessions and itemized milestone breakdowns within 24 hours.
              </p>
            </div>
            <button
              onClick={() => onSelectPlan('Custom Architecture Inquiry', '₦1,500,000+')}
              type="button"
              className="px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 text-xs font-semibold transition-colors cursor-pointer shrink-0 shadow-sm"
            >
              Request Custom Technical Proposal
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
