import React from 'react';
import { SERVICES } from '../data/mockData';
import { ArrowRight, Check } from 'lucide-react';
import { Service } from '../types';
import { ScrollReveal } from './ScrollReveal';

interface ServicesProps {
  onSelectService: (service: Service) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-20 md:py-28 border-t border-slate-200 dark:border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="max-w-3xl mb-16">
            <div className="text-xs font-semibold text-[#00E5B3] tracking-wider uppercase mb-3">
              Core Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Comprehensive web engineering tailored to high-growth businesses.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              From new software products to high-converting online stores, we deliver complete technical execution designed to grow your business.
            </p>
          </div>
        </ScrollReveal>

        {/* Services Bento Grid with Staggered Scroll Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, index) => (
            <ScrollReveal
              key={service.id}
              direction="up"
              delay={index * 120}
              className="h-full"
            >
              <div className="bg-white dark:bg-[#0e1422] border border-slate-200 dark:border-white/[0.08] hover:border-[#00E5B3]/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 group relative h-full shadow-xs hover:shadow-lg dark:hover:shadow-[0_8px_30px_rgba(0,229,179,0.06)]">
                <div>
                  {/* Header: Editorial numbering + Title */}
                  <div className="mb-4">
                    <span className="font-mono text-xs font-semibold text-[#00E5B3]">
                      {service.number}. Service Specialty
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1 group-hover:text-blue-600 dark:group-hover:text-slate-100 transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
                    {service.subtitle}
                  </p>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Deliverables List */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
                    <div className="text-xs font-medium text-slate-800 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Key Deliverables
                    </div>
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                        <Check className="w-3.5 h-3.5 text-[#00E5B3] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom metadata & CTA */}
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/[0.06]">
                  <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 mb-4">
                    <span className="font-medium text-slate-700 dark:text-slate-400">Key Technologies:</span>
                    <span>{service.tech.join(' · ')}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500 dark:text-slate-400 italic">
                      Ideal for: {service.idealFor}
                    </span>
                    <button
                      onClick={() => onSelectService(service)}
                      type="button"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00E5B3] hover:text-[#00E5B3]/80 transition-colors group/btn cursor-pointer py-1"
                    >
                      <span>Inquire for this</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
