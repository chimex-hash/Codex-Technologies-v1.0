import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Layers, Briefcase, MessageSquare, Terminal, HelpCircle, CreditCard } from 'lucide-react';
import { SERVICES, PROJECTS, TESTIMONIALS, FAQ_ITEMS, TECH_CAPABILITIES } from '../data/mockData';
import { Project } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenAdmin?: () => void;
}

interface SearchItem {
  id: string;
  title: string;
  snippet: string;
  category: 'Service' | 'Project' | 'Technology' | 'Testimonial' | 'FAQ' | 'Pricing';
  icon: React.ReactNode;
  action: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  onNavigateSection,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Global keydown for Cmd+K and Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled by parent or toggle
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Build searchable index
  const allItems: SearchItem[] = [
    // Pricing & Packages
    {
      id: 'pricing-1-page',
      title: '1-Pager Launchpad (₦180,000)',
      snippet: 'High-converting single-page landing site with WhatsApp lead capture. 3–5 days delivery.',
      category: 'Pricing' as const,
      icon: <CreditCard className="w-4 h-4 text-emerald-400" />,
      action: () => {
        onNavigateSection('pricing');
        onClose();
      }
    },
    {
      id: 'pricing-multi-page',
      title: 'Multi-Page Business Website (₦550,000)',
      snippet: '5–10 structured pages with Content Management System (CMS) & SEO. 2–3 weeks delivery.',
      category: 'Pricing' as const,
      icon: <CreditCard className="w-4 h-4 text-blue-400" />,
      action: () => {
        onNavigateSection('pricing');
        onClose();
      }
    },
    {
      id: 'pricing-webapp',
      title: 'Full Web App & E-Commerce (₦1,450,000)',
      snippet: 'Custom store with Paystack, Flutterwave, user auth, and admin dashboard.',
      category: 'Pricing' as const,
      icon: <CreditCard className="w-4 h-4 text-purple-400" />,
      action: () => {
        onNavigateSection('pricing');
        onClose();
      }
    },
    {
      id: 'pricing-mobile',
      title: 'Cross-Platform Mobile App (₦3,400,000)',
      snippet: 'Production iOS & Android mobile application with push alerts, biometrics & offline sync.',
      category: 'Pricing' as const,
      icon: <CreditCard className="w-4 h-4 text-[#00E5B3]" />,
      action: () => {
        onNavigateSection('pricing');
        onClose();
      }
    },
    // Services
    ...SERVICES.map((s) => ({
      id: `service-${s.id}`,
      title: `${s.number}. ${s.title}`,
      snippet: s.subtitle,
      category: 'Service' as const,
      icon: <Layers className="w-4 h-4 text-blue-400" />,
      action: () => {
        onNavigateSection('services');
        onClose();
      }
    })),
    // Projects
    ...PROJECTS.map((p) => ({
      id: `project-${p.id}`,
      title: p.title,
      snippet: `${p.categoryLabel} · ${p.client} (${p.techStack.slice(0, 3).join(', ')})`,
      category: 'Project' as const,
      icon: <Briefcase className="w-4 h-4 text-emerald-400" />,
      action: () => {
        onSelectProject(p);
        onClose();
      }
    })),
    // Tech Stack items
    ...TECH_CAPABILITIES.flatMap((cat) =>
      cat.items.map((tech) => ({
        id: `tech-${tech}`,
        title: `${tech} Capability`,
        snippet: `${cat.category} expertise and implementation`,
        category: 'Technology' as const,
        icon: <Terminal className="w-4 h-4 text-amber-400" />,
        action: () => {
          onNavigateSection('capabilities');
          onClose();
        }
      }))
    ),
    // Testimonials
    ...TESTIMONIALS.map((t) => ({
      id: `testimonial-${t.id}`,
      title: `${t.author} (${t.company})`,
      snippet: `"${t.quote.slice(0, 80)}..."`,
      category: 'Testimonial' as const,
      icon: <MessageSquare className="w-4 h-4 text-purple-400" />,
      action: () => {
        onNavigateSection('testimonials');
        onClose();
      }
    })),
    // FAQs
    ...FAQ_ITEMS.map((faq, idx) => ({
      id: `faq-${idx}`,
      title: faq.question,
      snippet: faq.answer.slice(0, 90) + '...',
      category: 'FAQ' as const,
      icon: <HelpCircle className="w-4 h-4 text-cyan-400" />,
      action: () => {
        onNavigateSection('faq');
        onClose();
      }
    }))
  ];

  const filteredItems = query.trim()
    ? allItems.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.snippet.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      )
    : allItems.slice(0, 8); // Default popular items

  const handleKeyDownList = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#0e1420] border border-slate-200 dark:border-white/10 rounded-xl shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDownList}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#121926]">
          <Search className="w-5 h-5 text-slate-400 shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search services, case studies, technologies, FAQs..."
            className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none"
          />
          {query ? (
            <button
              onClick={() => setQuery('')}
              className="text-slate-400 hover:text-slate-900 dark:hover:text-white p-1 cursor-pointer"
              type="button"
              aria-label="Clear search input"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1 cursor-pointer"
              type="button"
              aria-label="Close search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 divide-y divide-slate-100 dark:divide-white/[0.04]">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              No results found for &ldquo;{query}&rdquo;. Try searching for &ldquo;React&rdquo;, &ldquo;E-Commerce&rdquo;, &ldquo;PayTrack&rdquo;, or &ldquo;Pricing&rdquo;.
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-blue-600/15 border border-blue-200 dark:border-blue-500/30'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40 border border-transparent'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="mt-0.5 p-1 rounded bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-white/[0.06] shrink-0">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-slate-900 dark:text-slate-200 truncate">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                          · {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {item.snippet}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-blue-600 dark:text-blue-400 translate-x-0.5'
                        : 'text-slate-400 dark:text-slate-600'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer info bar */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#0a0e17] border-t border-slate-200 dark:border-white/[0.06] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded text-slate-700 dark:text-slate-300 font-mono">↑</kbd>{' '}
              <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded text-slate-700 dark:text-slate-300 font-mono">↓</kbd> Navigate
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded text-slate-700 dark:text-slate-300 font-mono">↵</kbd> Select
            </span>
          </div>
          <span>Codex Fast Index · Instant Jump</span>
        </div>
      </div>
    </div>
  );
};
