import { PROCESS_STEPS } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="border-t border-[#E7E5E4] py-20 sm:py-24 dark:border-[#1E2640]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#B45309] dark:text-[#D4AF37]">
              // How I Work
            </span>
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#F8FAFC]">
              A Predictable, Executive Delivery Process
            </h2>
            <p className="mt-3 text-base text-[#52525B] dark:text-[#94A3B8]">
              Clear milestones, transparent documentation, and zero guesswork from kickoff to
              production handoff.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 85}>
              <div className="glass-surface relative flex h-full flex-col justify-between rounded-2xl border border-[#E7E5E4] p-6 transition-all duration-300 hover:border-[#B45309]/55 dark:border-[#1E2640] dark:hover:border-[#D4AF37]/55">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B45309]/25 bg-[#B45309]/10 font-mono text-sm font-bold text-[#B45309] dark:border-[#D4AF37]/30 dark:bg-[#D4AF37]/12 dark:text-[#E5C158]">
                      {item.step}
                    </span>
                    <div className="ml-3 hidden h-px flex-1 bg-gradient-to-r from-[#B45309]/35 to-transparent lg:block dark:from-[#D4AF37]/35" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#18181B] dark:text-[#F8FAFC]">
                    {item.step}. {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E7E5E4] pt-3.5 dark:border-[#1E2640]">
                  <span className="font-mono text-[11px] font-medium text-[#71717A] dark:text-[#94A3B8]">
                    Deliverable:{' '}
                    <span className="text-[#059669] dark:text-[#10B981]">{item.artifact}</span>
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
