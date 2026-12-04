import React from 'react';
import { ArrowUp, Mail, CreditCard } from 'lucide-react';
import { CodexLogo } from './CodexLogo';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  onOpenSearch?: () => void;
  onInquireClick: () => void;
  onOpenAdmin?: () => void;
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onInquireClick,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-white/[0.08] bg-slate-100 dark:bg-[#070a10] text-slate-600 dark:text-slate-400 text-xs transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollReveal direction="up" delay={0}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <CodexLogo size="md" showTagline={true} />

              <p className="text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed mt-2">
                Bespoke web applications, high-performance online stores, and native mobile apps engineered for ambitious businesses in Nigeria and worldwide.
              </p>

              {/* Direct Verified Handle */}
              <div className="pt-2">
                <a
                  href="mailto:danielchimezie547@gmail.com"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.06] text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-[#00E5B3] hover:border-blue-500/30 transition-all font-mono"
                  title="Direct Email Contact"
                >
                  <Mail className="w-4 h-4 text-[#00E5B3]" />
                  <span>danielchimezie547@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Navigation Mirrors */}
            <div className="md:col-span-3 space-y-3">
              <div className="font-semibold text-slate-900 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                Explore Pages &amp; Sections
              </div>
              <ul className="space-y-2">
                <li>
                  <a href="#services" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Engineering Services
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-slate-950 dark:hover:text-white transition-colors font-medium text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Naira Plans &amp; Pricing</span>
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Case Studies &amp; Portfolio
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    4-Step Development Process
                  </a>
                </li>
                <li>
                  <a href="#capabilities" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Our Technologies
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Client Testimonials
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Frequently Asked Questions
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick Actions & Contact */}
            <div className="md:col-span-4 space-y-4">
              <div className="font-semibold text-slate-900 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                Start an Engagement
              </div>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Have an upcoming project or need a quote for a 1-page site, corporate web portal, or mobile app?
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={onInquireClick}
                  type="button"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg text-xs transition-colors cursor-pointer text-center shadow-xs"
                >
                  Inquire Project
                </button>
              </div>

              {/* Direct email channel */}
              <div className="pt-2 flex flex-col gap-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                <a
                  href="mailto:danielchimezie547@gmail.com"
                  className="hover:text-slate-950 dark:hover:text-white flex items-center gap-2 transition-colors font-mono"
                  title="Send Email"
                >
                  <Mail className="w-3.5 h-3.5 text-[#00E5B3]" />
                  <span>danielchimezie547@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Codex Technologies Ltd. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5B3]" />
              <span className="text-slate-600 dark:text-slate-300">Verified Top-Tier Loading Speed</span>
            </span>

            <button
              onClick={scrollToTop}
              type="button"
              className="flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
