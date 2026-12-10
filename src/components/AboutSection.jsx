import { MapPin, Check } from 'lucide-react';
import { ABOUT_METRICS } from '../data/portfolioData';
import PortraitCutout from './PortraitCutout';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[560px] px-4 pt-10 pb-14 md:max-w-5xl lg:max-w-6xl lg:py-20"
    >
      <div className="max-w-2xl">
        <span className="text-[11px] font-bold tracking-[0.14em] text-[#B84A27] uppercase">
          (01) ABOUT ME
        </span>

        <h2 className="mt-2.5 text-[1.85rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#231A14] sm:text-[2.35rem] lg:text-[2.75rem]">
          I build systems that make a business{' '}
          <span className="text-[#B84A27]">run on its own.</span>
        </h2>

        <p className="mt-3 text-[15px] leading-[1.6] text-[#6E6259] lg:text-base">
          Developer, automation engineer, and the person in the room asking: why are we still doing
          this by hand?
        </p>
      </div>

      {/* Responsive Split: Stacked on Mobile, 12-Col Two-Column on PC */}
      <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
        {/* Left: Arch Portrait Card with Floating Pills */}
        <div className="relative mx-auto w-full max-w-[340px] lg:col-span-5 lg:max-w-[360px]">
          <PortraitCutout variant="about" />

          {/* Floating Pill: Solo SaaS Builder */}
          <div className="absolute top-12 left-0 z-20 rounded-full border border-[#231A14]/10 bg-[#FAF7F2]/92 px-3.5 py-1.5 text-[11px] font-semibold text-[#231A14] shadow-md shadow-[#231A14]/10 backdrop-blur-md sm:left-3">
            Solo SaaS Builder
          </div>

          {/* Floating Pill: Patna, India */}
          <div className="absolute top-32 right-0 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#231A14]/10 bg-[#FAF7F2]/92 px-3.5 py-1.5 text-[11px] font-semibold text-[#231A14] shadow-md shadow-[#231A14]/10 backdrop-blur-md sm:right-2">
            <MapPin className="h-3.5 w-3.5 text-[#B84A27]" />
            <span>Patna, India</span>
          </div>

          {/* Terracotta Badge: n8n & Web Dev */}
          <div className="absolute bottom-4 left-2 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#B84A27] px-3.5 py-1.5 text-[11px] font-semibold text-[#FAF7F2] shadow-md shadow-[#B84A27]/25 sm:left-6">
            <span>n8n &amp; Web Dev</span>
            <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
          </div>
        </div>

        {/* Right: Editorial Statement + 2x2 Metrics Grid */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#231A14]/10 bg-[#FAF7F2] p-6 shadow-sm shadow-[#231A14]/5 sm:p-7">
            <h3 className="text-xl leading-[1.25] font-extrabold tracking-[-0.025em] text-[#231A14] lg:text-2xl">
              Most businesses don&apos;t need more software. They need their business to work
              better.
            </h3>

            <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#6E6259] lg:text-[15px]">
              I build AI-powered systems that answer leads, follow up on time, connect every tool a
              team uses and turn daily activity into numbers people can act on. AI shouldn&apos;t
              just talk. It should do.
            </p>

            <div className="mt-5 border-t border-[#231A14]/10 pt-4">
              <p className="text-base font-extrabold text-[#B84A27]">&mdash; Chandan</p>
              <p className="mt-0.5 text-xs font-medium text-[#6E6259]">
                AI Automation &amp; Web Developer
              </p>
            </div>
          </div>

          {/* 2x2 Honest Metrics Grid */}
          <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-3xl border border-[#231A14]/12 bg-[#FAF7F2]">
            {ABOUT_METRICS.map((metric, idx) => (
              <div
                key={metric.tag}
                className={`p-4 sm:p-5 ${idx % 2 === 0 ? 'border-r border-[#231A14]/10' : ''} ${
                  idx < 2 ? 'border-b border-[#231A14]/10' : ''
                }`}
              >
                <p className="text-3xl font-extrabold tracking-[-0.03em] text-[#B84A27] sm:text-[2.15rem]">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs leading-snug font-medium text-[#231A14] sm:text-sm">
                  {metric.label}
                </p>
                <p className="mt-2.5 text-[10px] font-bold tracking-[0.12em] text-[#6E6259] uppercase">
                  {metric.tag}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
