import { Bot, Workflow, Globe, Sparkles, Languages } from 'lucide-react';
import { HERO_STATS, STORY_HIGHLIGHTS } from '../data/portfolioData';
import PortraitCutout from './PortraitCutout';

const STORY_ICONS = {
  'ai-agents': Bot,
  automation: Workflow,
  websites: Globe,
  'ai-training': Sparkles,
  hindi: Languages,
};

export default function HeroSection({ onSelectStory, onOpenContact }) {
  return (
    <section
      id="top"
      className="mx-auto w-full max-w-[560px] px-4 pt-6 pb-12 md:max-w-5xl lg:max-w-6xl lg:pt-12 lg:pb-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column on Desktop / Top Stack on Mobile */}
        <div className="lg:col-span-7">
          {/* 1. Instagram Story Highlights Row */}
          <div
            aria-label="Core expertise highlights"
            className="no-scrollbar flex items-center justify-between gap-3 overflow-x-auto pb-2 md:justify-start md:gap-5"
          >
            {STORY_HIGHLIGHTS.map((story) => {
              const Icon = STORY_ICONS[story.id] || Sparkles;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => onSelectStory(story.serviceIndex)}
                  className="group flex shrink-0 flex-col items-center gap-1.5 cursor-pointer"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-[#B84A27] bg-[#FAF7F2] p-0.5 transition-transform group-hover:scale-105">
                    <span className="flex h-full w-full items-center justify-center rounded-full bg-[#EFE4D6]/80 text-[#231A14] transition-colors group-hover:bg-[#B84A27] group-hover:text-[#FAF7F2]">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                  </span>
                  <span className="text-[11px] font-medium text-[#6E6259] group-hover:text-[#231A14]">
                    {story.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 2. Availability Pill Badge */}
          <div className="mt-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B84A27]/20 bg-[#EFE4D6] px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B84A27] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B84A27] shadow-[0_0_8px_#B84A27]" />
              </span>
              <span className="text-[10px] font-bold tracking-[0.14em] text-[#231A14]">
                AVAILABLE FOR FREELANCE PROJECTS
              </span>
            </div>
          </div>

          {/* 3. Main Hero Headline */}
          <h1 className="mt-5 text-[2.15rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#231A14] sm:text-[3rem] lg:text-[3.75rem]">
            Turning Ideas Into
            <span className="block text-[#B84A27]">Digital Experiences.</span>
          </h1>

          {/* 4. Honest Bio Subtext */}
          <p className="mt-4 max-w-xl text-[15px] leading-[1.65] font-normal text-[#6E6259] sm:text-base lg:text-[17px]">
            I&apos;m Chandan Kumar, an AI automation builder and web developer. I design and build
            websites, n8n workflows, AI tools and Hindi localization that help businesses work
            smarter and run on their own.
          </p>

          {/* 5. Pill CTAs: Full-width stacked on Mobile, side-by-side on Tablet/PC */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#work"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B84A27] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] shadow-md shadow-[#B84A27]/20 transition-all hover:bg-[#9E3C1D] active:scale-[0.99] sm:w-auto"
            >
              <span>Explore my work &rarr;</span>
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="flex w-full items-center justify-center rounded-full border border-[#231A14]/20 bg-transparent px-7 py-3.5 text-sm font-semibold text-[#231A14] transition-all hover:border-[#B84A27] hover:bg-[#EFE4D6]/60 active:scale-[0.99] sm:w-auto cursor-pointer"
            >
              Let&apos;s work together
            </button>
          </div>

          {/* 6. 3-Column Mini Stats Bar */}
          <div className="mt-7 grid max-w-lg grid-cols-3 divide-x divide-[#231A14]/12 border-y border-[#231A14]/12 py-3.5 text-center sm:text-left">
            {HERO_STATS.map((stat, idx) => (
              <div key={stat.value} className={idx === 0 ? 'pr-3' : 'px-3'}>
                <p className="text-sm font-extrabold tracking-[-0.02em] text-[#231A14] sm:text-base">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] leading-tight text-[#6E6259]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column on Desktop / Below Stats on Mobile: Hero Portrait Cutout Card */}
        <div className="relative mx-auto w-full max-w-[340px] lg:col-span-5 lg:max-w-[380px]">
          <PortraitCutout variant="hero" />

          {/* Left floating pill */}
          <div className="absolute top-16 left-0 z-20 rounded-full border border-[#231A14]/10 bg-[#FAF7F2]/92 px-3 py-1.5 text-[11px] font-semibold text-[#231A14] shadow-md shadow-[#231A14]/10 backdrop-blur-md sm:left-2 lg:-left-3">
            <span className="text-[#B84A27]">AI Agents</span> &nbsp;Hindi + English
          </div>

          {/* Right floating badge with green circular score ring (100) */}
          <div className="absolute top-28 right-0 z-20 flex items-center gap-2 rounded-2xl border border-[#231A14]/10 bg-[#FAF7F2]/92 px-3 py-2 shadow-md shadow-[#231A14]/10 backdrop-blur-md sm:right-2 lg:-right-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#16A34A] bg-[#16A34A]/10 text-[11px] font-extrabold text-[#15803D]">
              100
            </span>
            <span className="text-[11px] font-bold leading-tight text-[#231A14]">
              Lighthouse
              <span className="block font-medium text-[#6E6259]">SEO</span>
            </span>
          </div>

          {/* Bottom-right floating pill (clickable link to ProposalIQAI) */}
          <a
            href="https://proposaliqai.com"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-1 bottom-4 z-20 inline-flex items-center gap-1 rounded-full border border-[#231A14]/10 bg-[#FAF7F2]/92 px-3.5 py-1.5 text-[11px] font-semibold text-[#231A14] shadow-md shadow-[#231A14]/10 backdrop-blur-md transition-colors hover:border-[#B84A27] sm:right-4"
          >
            <span>
              Founder @ <span className="text-[#B84A27]">ProposalIQAI</span>
            </span>
            <span aria-hidden="true" className="text-[#B84A27]">
              &rarr;
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
