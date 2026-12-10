import { useRef, useState, useEffect } from 'react';
import {
  Workflow,
  Globe,
  MessageSquare,
  Brain,
  Languages,
  Database,
  Gauge,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const SERVICE_ICONS = {
  workflow: Workflow,
  globe: Globe,
  message: MessageSquare,
  brain: Brain,
  languages: Languages,
  database: Database,
  gauge: Gauge,
};

export default function ServicesSection({ focusedIndex }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index];
    if (!card) return;
    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: 'smooth',
    });
    setActiveIndex(index);
  };

  useEffect(() => {
    if (typeof focusedIndex === 'number' && focusedIndex >= 0 && focusedIndex < SERVICES.length) {
      scrollToCard(focusedIndex);
    }
  }, [focusedIndex]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children);
    const center = track.scrollLeft + track.clientWidth * 0.35;
    let closestIdx = 0;
    let minDistance = Infinity;
    cards.forEach((card, idx) => {
      const dist = Math.abs(card.offsetLeft - track.offsetLeft - center);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  };

  return (
    <section
      id="services"
      className="mx-auto w-full max-w-[560px] px-4 py-12 md:max-w-5xl lg:max-w-6xl lg:py-16"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="text-[11px] font-bold tracking-[0.14em] text-[#B84A27] uppercase">
            (02) SERVICES
          </span>
          <h2 className="mt-2 text-[1.85rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#231A14] sm:text-[2.25rem] lg:text-[2.6rem]">
            From the first lead to the <span className="text-[#B84A27]">final dashboard.</span>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#6E6259] lg:text-base">
            Practical ways I help founders, clinics, and businesses cut manual work and grow
            faster.
          </p>
        </div>

        {/* Tablet/Mobile carousel arrow helpers (hidden on lg desktop grid) */}
        <div className="hidden sm:flex lg:hidden items-center gap-1.5 pb-1">
          <button
            type="button"
            onClick={() => scrollToCard(Math.max(0, activeIndex - 1))}
            aria-label="Previous service"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#231A14]/15 bg-[#FAF7F2] text-[#231A14] transition-colors hover:border-[#B84A27] hover:text-[#B84A27] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToCard(Math.min(SERVICES.length - 1, activeIndex + 1))}
            aria-label="Next service"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#231A14]/15 bg-[#FAF7F2] text-[#231A14] transition-colors hover:border-[#B84A27] hover:text-[#B84A27] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Swipeable Carousel on Mobile/Tablet -> 3-Column Bento Grid on Laptop/PC */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0"
      >
        {SERVICES.map((service, idx) => {
          const Icon = SERVICE_ICONS[service.icon] || Workflow;
          const isHighlighted = focusedIndex === idx;
          return (
            <article
              key={service.num}
              className={`flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-3xl border bg-[#FAF7F2] p-6 shadow-sm shadow-[#231A14]/5 transition-all sm:w-[62%] lg:w-full ${
                isHighlighted
                  ? 'border-[#B84A27] ring-2 ring-[#B84A27]/20'
                  : 'border-[#231A14]/12 hover:border-[#B84A27]/45'
              } ${idx === SERVICES.length - 1 ? 'lg:col-span-3 lg:flex-row lg:items-center lg:gap-8' : ''}`}
            >
              <div className={idx === SERVICES.length - 1 ? 'lg:max-w-2xl' : ''}>
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#231A14]/12 bg-[#EFE4D6]/80 text-[#231A14]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-[#B84A27]">
                    {service.num}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold tracking-[-0.025em] text-[#231A14]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-[1.6] text-[#6E6259]">
                  {service.description}
                </p>
              </div>

              <div
                className={`mt-6 flex flex-wrap gap-1.5 border-t border-[#231A14]/8 pt-4 ${
                  idx === SERVICES.length - 1 ? 'lg:mt-0 lg:border-t-0 lg:pt-0 lg:justify-end' : ''
                }`}
              >
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#231A14]/10 bg-[#F6F0E6] px-2.5 py-1 text-[11px] font-semibold text-[#231A14]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {/* Pagination Dots (Mobile / Tablet Carousel Only) */}
      <div
        className="mt-4 flex items-center justify-center gap-2 lg:hidden"
        role="tablist"
        aria-label="Service slides"
      >
        {SERVICES.map((service, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={service.num}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View service ${service.num}: ${service.title}`}
              onClick={() => scrollToCard(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                isActive ? 'w-6 bg-[#B84A27]' : 'w-2 bg-[#231A14]/20 hover:bg-[#231A14]/40'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
