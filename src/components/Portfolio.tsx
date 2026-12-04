import React, { useState } from 'react';
import { PROJECTS } from '../data/mockData';
import { Project } from '../types';
import { ArrowUpRight, CheckCircle2, Eye, Sparkles } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface PortfolioProps {
  onSelectProject: (project: Project) => void;
  onInquireProject: (project: Project) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({
  onSelectProject,
  onInquireProject
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'web-app' | 'ecommerce' | 'saas'>('all');

  const filterTabs = [
    { id: 'all', label: 'All Engagements' },
    { id: 'web-app', label: 'Web Applications' },
    { id: 'ecommerce', label: 'E-Commerce Platforms' },
    { id: 'saas', label: 'SaaS & Tools' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 md:py-28 border-t border-slate-200 dark:border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#00E5B3] tracking-wider uppercase mb-3">
                Selected Engagements
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Proven results delivered across diverse industries.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
                Explore recent production applications engineered for speed, conversion, and effortless maintainability.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-[#0e1422] border border-slate-200 dark:border-white/[0.08] rounded-xl self-start md:self-auto overflow-x-auto max-w-full">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as any)}
                  type="button"
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    activeFilter === tab.id
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Projects Grid with Staggered Scroll Animations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ScrollReveal
              key={project.id}
              direction="up"
              delay={index * 130}
              className="h-full"
            >
              <div className="bg-white dark:bg-[#0e1422] border border-slate-200 dark:border-white/[0.08] hover:border-[#00E5B3]/40 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 group h-full shadow-xs hover:shadow-lg dark:hover:shadow-[0_10px_35px_rgba(0,229,179,0.06)]">
                {/* Image Preview with Hover Overlay */}
                <div
                  className="relative aspect-[4/3] bg-slate-950 overflow-hidden cursor-pointer"
                  onClick={() => onSelectProject(project)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Inspect Case Study Floating Badge */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/80 backdrop-blur-md text-xs font-medium text-white rounded-lg border border-white/20">
                      <Eye className="w-3.5 h-3.5 text-[#00E5B3]" />
                      Inspect Case Study
                    </span>
                  </div>

                  {/* Category & Client Tag */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
                    <span className="text-white font-medium drop-shadow-sm">
                      {project.client}
                    </span>
                    <span className="text-slate-300 font-mono">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Content Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-mono text-[#00E5B3] mb-1 font-semibold">
                      {project.categoryLabel}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-slate-100 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                      {project.summary}
                    </p>

                    {/* Primary Quantified Metric Badge */}
                    <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-white/[0.06] mb-6">
                      {project.metrics.slice(0, 2).map((m, idx) => (
                        <div key={idx}>
                          <div className="text-base font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech stack line */}
                    <div className="text-xs text-slate-600 dark:text-slate-400 mb-6">
                      <span className="font-medium text-slate-700 dark:text-slate-300">Key Technologies: </span>
                      <span>{project.techStack.join(' · ')}</span>
                    </div>
                  </div>

                  {/* Card CTA Footer */}
                  <div className="pt-4 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
                    <button
                      onClick={() => onSelectProject(project)}
                      type="button"
                      className="text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>View Project Details</span>
                      <Eye className="w-3.5 h-3.5 text-slate-400" />
                    </button>

                    <button
                      onClick={() => onInquireProject(project)}
                      type="button"
                      className="text-xs font-semibold text-[#00E5B3] hover:text-[#00E5B3]/80 flex items-center gap-1 cursor-pointer"
                    >
                      <span>Inquire Similar</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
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
