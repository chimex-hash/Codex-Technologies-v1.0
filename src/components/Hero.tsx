import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronRight, Terminal } from 'lucide-react';
import { HERO_IMAGE } from '../data/mockData';
import { ScrollReveal } from './ScrollReveal';

interface HeroProps {
  onInquireClick: () => void;
  onExploreWorkClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onInquireClick, onExploreWorkClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background radial atmosphere */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none opacity-40 dark:opacity-40">
        <div className="w-[600px] h-[350px] mx-auto bg-gradient-to-b from-[#00E5B3]/20 via-blue-600/10 to-transparent blur-3xl rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal direction="up" delay={0}>
          {/* Editorial Eyebrow */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 mb-6 tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#00E5B3] animate-pulse" />
            <span className="text-[#00E5B3] font-mono tracking-wider uppercase font-semibold">
              Building What&apos;s Next
            </span>
            <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
            <span>Available for Q2 &amp; Q3 Engagements</span>
            <span aria-hidden="true" className="text-slate-400 dark:text-slate-600 hidden sm:inline">·</span>
            <span className="hidden sm:inline">Codex Technologies</span>
          </div>

          {/* Hero Headline & Subtitle */}
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08] [text-wrap:balance]">
              Engineering high-performance web applications with architectural precision.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Codex Technologies designs and develops bespoke web applications, high-converting digital storefronts, and robust cloud APIs. We turn complex business requirements into fast, dependable software.
            </p>
          </div>
        </ScrollReveal>

        {/* Actions & Proof Metrics */}
        <ScrollReveal direction="up" delay={150}>
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
            <button
              onClick={onInquireClick}
              type="button"
              className="px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-lg transition-all duration-150 flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-600/25 group"
            >
              <span>Inquire About a Project</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={onExploreWorkClick}
              type="button"
              className="px-6 py-3.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white bg-white dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-white/[0.08] rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Explore Selected Work</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </ScrollReveal>

        {/* Quantitative Proof Markers (Claim-to-proof adjacency) */}
        <ScrollReveal direction="up" delay={250}>
          <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6 text-slate-700 dark:text-slate-300">
            <div className="p-3 rounded-lg hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
              <div className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums">
                &lt; 0.8s
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Average Page Load Time</div>
            </div>
            <div className="p-3 rounded-lg hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
              <div className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums">
                99.4%
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Speed &amp; Performance Score</div>
            </div>
            <div className="p-3 rounded-lg hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
              <div className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums">
                3–6 Wks
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Milestone Turnaround Time</div>
            </div>
            <div className="p-3 rounded-lg hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
              <div className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums">
                100%
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">On-Time Deployment Record</div>
            </div>
          </div>
        </ScrollReveal>

        {/* Studio Focal Carrier Image Showcase */}
        <ScrollReveal direction="up" delay={350}>
          <div className="mt-14 relative rounded-2xl overflow-hidden border border-slate-200 dark:border-white/[0.1] bg-slate-900 shadow-2xl group">
            <div className="relative aspect-[16/9] w-full bg-slate-950 flex items-center justify-center overflow-hidden">
              <img
                src={HERO_IMAGE}
                alt="Codex Technologies web development workstation and engineering studio"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-opacity duration-700 group-hover:scale-[1.01] transition-transform ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImageLoaded(true)}
              />

              {/* Fallback & Loading state */}
              {!imageLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-slate-900">
                  <Terminal className="w-10 h-10 text-[#00E5B3] mb-3 animate-pulse" />
                  <span className="text-sm font-medium text-slate-300">
                    Codex Technologies Studio
                  </span>
                  <span className="text-xs text-slate-500 mt-1 font-mono">
                    Loading high-resolution asset...
                  </span>
                </div>
              )}

              {/* Measured contrast scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d14] via-[#090d14]/30 to-transparent pointer-events-none" />

              {/* Studio Overlay Caption */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00E5B3] shrink-0" />
                  <span className="font-medium text-white">Codex Quality Standard</span>
                  <span className="text-slate-500 hidden sm:inline">·</span>
                  <span className="text-slate-400 hidden sm:inline">Modern Web Standards · Fast Global Delivery</span>
                </div>
                <span className="font-mono text-slate-400 text-[11px]">
                  Built for speed, reliability &amp; security
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
