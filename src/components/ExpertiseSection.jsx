import { Workflow, Layers, Languages } from 'lucide-react';
import { EXPERTISE_PILLARS } from '../data/portfolioData';
import Reveal from './Reveal';

const PILLAR_ICONS = {
  '01': Workflow,
  '02': Layers,
  '03': Languages,
};

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="border-t border-[#E7E5E4] py-20 sm:py-24 dark:border-[#1E2640]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#B45309] dark:text-[#D4AF37]">
              // Core Capabilities
            </span>
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#F8FAFC]">
              Three Pillars. One Unified Execution Partner.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
              Built for founders, product teams, and businesses across the US, Europe, and India who
              need systems that ship fast and communicate natively.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {EXPERTISE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.index] || Workflow;
            return (
              <Reveal key={pillar.index} delay={idx * 90}>
                <article className="glass-surface group relative flex h-full flex-col justify-between rounded-2xl border border-[#E7E5E4] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B45309]/55 hover:shadow-xl hover:shadow-black/5 dark:border-[#1E2640] dark:hover:border-[#D4AF37]/55 dark:hover:shadow-[#D4AF37]/5">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#B45309]/25 bg-[#B45309]/10 text-[#B45309] transition-colors group-hover:bg-[#B45309] group-hover:text-[#FAF9F6] dark:border-[#D4AF37]/25 dark:bg-[#D4AF37]/10 dark:text-[#E5C158] dark:group-hover:bg-[#D4AF37] dark:group-hover:text-[#090D16]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#B45309] dark:text-[#D4AF37]">
                        {pillar.index}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold tracking-tight text-[#18181B] dark:text-[#F8FAFC]">
                      {pillar.index}. {pillar.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[#E7E5E4] pt-5 dark:border-[#1E2640]">
                    <div className="flex flex-wrap gap-2">
                      {pillar.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-[#E7E5E4] bg-[#F5F3EE] px-2.5 py-1 font-mono text-[11px] font-medium text-[#18181B] dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#94A3B8]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 font-mono text-xs font-semibold text-[#059669] dark:text-[#10B981]">
                      {pillar.metric}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
