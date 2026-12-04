import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Quote, CheckCircle2, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-20 md:py-28 border-t border-slate-200 dark:border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="max-w-2xl mb-14">
            <div className="text-xs font-semibold text-[#00E5B3] tracking-wider uppercase mb-3">
              Client Verification &amp; Trust
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Trusted by Nigerian founders and growing teams.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
              Real feedback from Nigerian businesses that partnered with Codex Technologies to launch fast, reliable web platforms.
            </p>
          </div>
        </ScrollReveal>

        {/* Featured Testimonial Highlight Card */}
        <ScrollReveal direction="up" delay={150}>
          <div className="bg-white dark:bg-[#0e1422] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-6 sm:p-10 lg:p-12 relative overflow-hidden mb-12 hover:border-[#00E5B3]/25 transition-all duration-300 shadow-xs hover:shadow-xl">
            {/* Subtle background glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#00E5B3]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col justify-between min-h-[260px]">
              <div>
                {/* Top Quote Icon & Metric */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <Quote className="w-10 h-10 text-[#00E5B3]/40" />
                  <div className="flex items-center gap-2 text-xs font-mono text-[#00E5B3] bg-[#00E5B3]/10 border border-[#00E5B3]/20 px-3 py-1.5 rounded-lg font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{current.metric}</span>
                  </div>
                </div>

                {/* Quote Body */}
                <blockquote className="text-lg sm:text-xl lg:text-2xl text-slate-800 dark:text-slate-100 font-medium leading-relaxed tracking-tight [text-wrap:balance]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
              </div>

              {/* Author Attribution & Slider Controls */}
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-slate-100 dark:bg-gradient-to-tr dark:from-slate-800 dark:to-slate-700 border border-slate-200 dark:border-white/10 flex items-center justify-center font-bold text-sm text-[#00E5B3] font-mono">
                    {current.avatarInitials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span>{current.author}</span>
                      <span className="text-xs text-[#00E5B3] font-normal">· Verified Client</span>
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {current.role}, <span className="text-slate-700 dark:text-slate-300 font-medium">{current.company}</span> ({current.location})
                    </div>
                  </div>
                </div>

                {/* Slider Arrows */}
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={prevTestimonial}
                    type="button"
                    className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono text-slate-500 px-2 tabular-nums">
                    0{activeIndex + 1} / 0{TESTIMONIALS.length}
                  </span>
                  <button
                    onClick={nextTestimonial}
                    type="button"
                    className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* All Testimonials Quick Cards Row with ScrollReveal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.filter((_, idx) => idx !== activeIndex).slice(0, 3).map((item, i) => (
            <ScrollReveal key={item.id} direction="up" delay={200 + i * 100}>
              <div
                onClick={() => {
                  const targetIdx = TESTIMONIALS.findIndex((t) => t.id === item.id);
                  if (targetIdx !== -1) setActiveIndex(targetIdx);
                }}
                className="p-6 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/[0.06] hover:border-[#00E5B3]/30 transition-all cursor-pointer flex flex-col justify-between h-full shadow-xs hover:shadow-md"
              >
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed mb-4">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-100 dark:border-white/[0.04]">
                  <span className="font-medium text-slate-900 dark:text-white">{item.author}</span>
                  <span className="text-slate-500 font-mono">{item.company}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
