import React, { useState, useEffect } from 'react';
import { Search, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { CodexLogo } from './CodexLogo';

interface NavbarProps {
  onOpenSearch: () => void;
  onInquireClick: () => void;
  onOpenAdmin: () => void;
  onReplayIntro?: () => void;
  newInquiriesCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onInquireClick,
  onOpenAdmin,
  onReplayIntro,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Process', href: '#process' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-white/90 dark:bg-[#090d14]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-white/[0.08] shadow-xs'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Zone 1: Brand Wordmark with Codex Technologies Logo (opens verified Admin portal) */}
          <button
            type="button"
            onClick={onOpenAdmin}
            className="flex items-center text-slate-900 group cursor-pointer text-left focus:outline-none"
            title="Codex Technologies"
            aria-label="Codex Technologies"
          >
            <CodexLogo size="sm" />
          </button>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-slate-900 dark:hover:text-white transition-colors relative py-1 hover:underline underline-offset-4 decoration-[#00E5B3]/60"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Actions (Search + Theme Toggle + Admin + Inquiry CTA) */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Search Trigger Button */}
            <button
              onClick={onOpenSearch}
              type="button"
              className="flex items-center gap-2 px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-900/60 hover:bg-slate-200 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-white/[0.08] rounded-lg transition-colors cursor-pointer group"
              title="Search website"
            >
              <Search className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 group-hover:text-[#00E5B3] transition-colors" />
              <span className="hidden sm:inline">Search</span>
            </button>

            {/* Replay Intro Animation Button */}
            {onReplayIntro && (
              <button
                onClick={onReplayIntro}
                type="button"
                className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-slate-600 hover:text-[#00E5B3] bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                title="Replay Logo Animation"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#00E5B3]" />
                <span>Replay Intro</span>
              </button>
            )}

            {/* Primary CTA Button */}
            <button
              onClick={onInquireClick}
              type="button"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer shadow-sm shadow-blue-500/20"
            >
              <span>Inquire Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="md:hidden p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 md:hidden bg-white/95 dark:bg-[#090d14]/95 backdrop-blur-xl pt-20 px-6 pb-8 flex flex-col justify-between border-b border-slate-200 dark:border-white/[0.08] animate-in fade-in duration-200">
          <div className="space-y-6">
            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="flex-1 flex items-center justify-between p-3 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-sm text-slate-700 dark:text-slate-300"
              >
                <span className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-[#00E5B3]" />
                  <span>Search services, portfolio...</span>
                </span>
                <span className="text-xs text-slate-400 font-mono">Tap</span>
              </button>
            </div>

            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-slate-800 hover:text-slate-950 py-2 border-b border-slate-100 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-white/[0.08] space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onInquireClick();
              }}
              className="w-full py-3 text-center text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm shadow-blue-500/20"
            >
              <span>Schedule Project Discovery</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="mailto:danielchimezie547@gmail.com"
              className="w-full py-2.5 text-center text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-[#00E5B3] bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] rounded-lg transition-colors flex items-center justify-center gap-2 font-mono"
            >
              <span>danielchimezie547@gmail.com</span>
            </a>
            <p className="text-xs text-center text-slate-500">
              Avg. response time &lt; 12 hours · Direct senior engineer contact
            </p>
          </div>
        </div>
      )}
    </>
  );
};
