import { useEffect, useState } from 'react';
import { WORKFLOW_STEPS } from '../data/portfolioData';

export default function BiggerIdeaSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 1250);

    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="bigger-idea"
      className="mx-auto w-full max-w-[560px] px-4 py-6 md:max-w-5xl lg:max-w-6xl"
    >
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="rounded-[2rem] border border-[#231A14]/10 bg-[#EFE4D6] px-6 py-8 shadow-sm shadow-[#231A14]/5 sm:px-8 lg:px-12 lg:py-12"
      >
        <div className="max-w-2xl">
          <span className="text-[11px] font-bold tracking-[0.15em] text-[#B84A27] uppercase">
            THE BIGGER IDEA
          </span>

          <h2 className="mt-2.5 text-[1.75rem] leading-[1.15] font-extrabold tracking-[-0.03em] text-[#231A14] sm:text-[2rem] lg:text-[2.4rem]">
            Automation as the{' '}
            <span className="text-[#B84A27]">digital operating layer</span> behind a business.
          </h2>
        </div>

        {/* 2-Column on Mobile, 7-Column Horizontal Strip on Tablet/PC */}
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 md:mt-10 md:grid-cols-7 md:gap-3">
          {WORKFLOW_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-current={isActive ? 'step' : undefined}
                className={`flex flex-col items-center text-center focus-visible:outline-none cursor-pointer ${
                  step.centered ? 'col-span-2 mx-auto max-w-[200px] md:col-span-1 md:max-w-none' : ''
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full border text-xs font-extrabold tracking-tight transition-all duration-500 ease-out lg:h-13 lg:w-13 ${
                    isActive
                      ? 'scale-110 border-[#B84A27] bg-[#B84A27]/18 text-[#B84A27] ring-4 ring-[#B84A27]/15 shadow-sm shadow-[#B84A27]/20'
                      : 'border-[#231A14]/18 bg-[#FAF7F2] text-[#231A14] hover:border-[#B84A27]/50'
                  }`}
                >
                  {step.num}
                </div>
                <p
                  className={`mt-2.5 text-xs leading-snug transition-colors duration-500 ${
                    isActive ? 'font-bold text-[#B84A27]' : 'font-semibold text-[#231A14]'
                  }`}
                >
                  {step.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Centered Bold Quote */}
        <p className="mt-8 border-t border-[#231A14]/12 pt-6 text-center text-lg font-extrabold tracking-[-0.02em] text-[#231A14] lg:mt-10 lg:text-xl">
          &ldquo;AI should not just talk. It should <span className="text-[#B84A27]">do.</span>&rdquo;
        </p>
      </div>
    </section>
  );
}
