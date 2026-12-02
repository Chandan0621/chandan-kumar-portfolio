import { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="work"
      className="border-t border-[#E7E5E4] py-20 sm:py-24 dark:border-[#1E2640]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#B45309] dark:text-[#D4AF37]">
                // Selected Case Studies
              </span>
              <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#F8FAFC]">
                Featured Projects &amp; Systems
              </h2>
              <p className="mt-3 text-base text-[#52525B] dark:text-[#94A3B8]">
                Click any project card to inspect the challenge, architecture, and measurable
                impact.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2 rounded-2xl border border-[#E7E5E4] bg-white/85 p-1.5 dark:border-[#1E2640] dark:bg-[#111625]"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                      isActive
                        ? 'bg-[#B45309] text-[#FAF9F6] shadow-sm dark:bg-[#D4AF37] dark:text-[#090D16]'
                        : 'text-[#52525B] hover:bg-[#F3EFE6] hover:text-[#18181B] dark:text-[#94A3B8] dark:hover:bg-[#151B2B] dark:hover:text-[#F8FAFC]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 70}>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="glass-surface group flex h-full w-full flex-col justify-between rounded-2xl border border-[#E7E5E4] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#B45309]/55 hover:shadow-xl hover:shadow-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] dark:border-[#1E2640] dark:hover:border-[#D4AF37]/60 dark:hover:shadow-[#D4AF37]/5 cursor-pointer"
              >
                <div className="w-full">
                  {/* Top Architecture Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-[#B45309] dark:text-[#D4AF37]">
                      {project.architectureTag}
                    </span>
                    <span className="rounded-full border border-[#E7E5E4] bg-[#F5F3EE] px-2.5 py-0.5 text-[11px] font-medium text-[#52525B] dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#94A3B8]">
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#18181B] transition-colors group-hover:text-[#B45309] dark:text-[#F8FAFC] dark:group-hover:text-[#E5C158]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#71717A] dark:text-[#94A3B8]/80">
                    {project.subtitle}
                  </p>

                  {/* Summary */}
                  <p className="mt-4 text-sm leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
                    {project.summary}
                  </p>
                </div>

                {/* Tags & Footer CTA */}
                <div className="mt-6 w-full border-t border-[#E7E5E4] pt-4 dark:border-[#1E2640]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${
                          tag === 'Live'
                            ? 'border-[#10B981]/35 bg-[#10B981]/10 font-semibold text-[#059669] dark:text-[#10B981]'
                            : 'border-[#E7E5E4] bg-[#F5F3EE] text-[#18181B] dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#94A3B8]'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#B45309] dark:text-[#E5C158]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Read Case Study</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
