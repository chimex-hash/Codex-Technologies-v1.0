import React from 'react';
import { TECH_CAPABILITIES } from '../data/mockData';
import { ScrollReveal } from './ScrollReveal';

export const TechStack: React.FC = () => {
  return (
    <section id="capabilities" className="py-20 md:py-24 border-t border-slate-200 dark:border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={0}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-semibold text-[#00E5B3] tracking-wider uppercase mb-2">
                Our Technologies
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Modern, tested web technologies.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
              We choose proven, industry-standard tools that guarantee high speed, maximum security, and long-term reliability for your business.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TECH_CAPABILITIES.map((group, index) => (
            <ScrollReveal
              key={group.category}
              direction="up"
              delay={index * 100}
              className="h-full"
            >
              <div className="p-5 rounded-xl bg-white dark:bg-[#0e1422] border border-slate-200 dark:border-white/[0.08] hover:border-[#00E5B3]/30 space-y-4 h-full transition-all duration-300 shadow-xs hover:shadow-md">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-300 pb-2 border-b border-slate-100 dark:border-white/[0.06]">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.06] rounded font-mono hover:text-[#00E5B3] hover:border-[#00E5B3]/30 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
