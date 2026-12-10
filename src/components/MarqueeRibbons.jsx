const TOP_ITEMS = [
  'N8N AUTOMATION',
  'CRM WORKFLOWS',
  'AI AGENTS',
  'SAAS APPS',
  'HINDI LOCALIZATION',
];

const BOTTOM_ITEMS = ['Automate.', 'Design.', 'Deploy.', 'Scale.'];

export default function MarqueeRibbons() {
  return (
    <div aria-hidden="true" className="relative my-12 overflow-x-clip py-10 select-none">
      {/* Top Ribbon: Solid Terracotta tilted -4deg */}
      <div className="relative z-10 -mx-6 -rotate-[3.5deg] bg-[#B84A27] py-3 text-[#FAF7F2] shadow-md shadow-[#231A14]/10">
        <div className="animate-marquee-left items-center">
          {[...TOP_ITEMS, ...TOP_ITEMS, ...TOP_ITEMS, ...TOP_ITEMS].map((item, idx) => (
            <span
              key={`top-${idx}`}
              className="inline-flex items-center gap-4 px-3 text-xs font-extrabold tracking-[0.14em] uppercase whitespace-nowrap sm:text-sm"
            >
              <span>{item}</span>
              <span className="text-[#FAF7F2]/80">&#10022;</span>
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Ribbon: Warm Cream tilted +3deg */}
      <div className="relative z-20 -mx-6 -mt-2 rotate-[2.8deg] border-y border-[#231A14]/15 bg-[#FAF7F2] py-3 text-[#231A14] shadow-sm">
        <div className="animate-marquee-right items-center">
          {[...BOTTOM_ITEMS, ...BOTTOM_ITEMS, ...BOTTOM_ITEMS, ...BOTTOM_ITEMS, ...BOTTOM_ITEMS].map(
            (item, idx) => (
              <span
                key={`bot-${idx}`}
                className="inline-flex items-center gap-5 px-3 text-sm font-bold tracking-[-0.02em] whitespace-nowrap sm:text-base"
              >
                <span>{item}</span>
                <span className="text-[#B84A27]">&#10022;</span>
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}
