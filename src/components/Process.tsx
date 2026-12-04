import React from 'react';
import { PROCESS_STEPS } from '../data/mockData';
import { ArrowRight, Check } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-20 md:py-28 border-t border-slate-200 dark:border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="max-w-2xl mb-16">
            <div className="text-xs font-semibold text-[#00E5B3] tracking-wider uppercase mb-3">
              How We Work
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Predictable delivery without hidden surprises.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
              Every engagement follows a structured 4-step process with clear milestones, weekly preview links, and complete transparency.
            </p>
          </div>
        </ScrollReveal>

        {/* 4-Step Process Grid with Staggered Scroll Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <ScrollReveal
              key={step.step}
              direction="up"
              delay={index * 100}
              className="h-full"
            >
              <div className="bg-white dark:bg-[#0e1422] border border-slate-200 dark:border-white/[0.08] rounded-xl p-6 flex flex-col justify-between hover:border-[#00E5B3]/30 transition-all duration-300 h-full shadow-xs hover:shadow-lg dark:hover:shadow-[0_8px_25px_rgba(0,229,179,0.05)]">
                <div>
                  {/* Step index & timeline */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                      {step.step}
                    </span>
                    <span className="text-xs font-mono text-[#00E5B3] bg-[#00E5B3]/10 px-2.5 py-1 rounded border border-[#00E5B3]/20 font-medium">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2.5">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                {/* Step Deliverables */}
                <div className="pt-4 border-t border-slate-100 dark:border-white/[0.06] space-y-2">
                  <div className="text-[11px] font-medium text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                    Deliverables
                  </div>
                  {step.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <Check className="w-3.5 h-3.5 text-[#00E5B3] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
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
