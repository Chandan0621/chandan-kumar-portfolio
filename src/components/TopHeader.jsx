import { Send } from 'lucide-react';

const DESKTOP_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Workflow', href: '#bigger-idea' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
];

export default function TopHeader({ activeSection, onOpenContact }) {
  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-[560px] px-4 md:max-w-5xl lg:max-w-6xl">
      <div className="flex items-center justify-between rounded-full border border-[#231A14]/10 bg-[#FAF7F2]/90 px-2.5 py-2 shadow-sm shadow-[#231A14]/5 backdrop-blur-md md:px-4">
        {/* Left: Circular Terracotta badge "c" + Brand "Chandan." */}
        <a
          href="#top"
          className="flex items-center gap-2.5 pl-0.5 transition-opacity hover:opacity-85"
          aria-label="Chandan Kumar Home"
        >
          <span className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-[#B84A27] text-sm font-extrabold lowercase text-[#FAF7F2]">
            c
          </span>
          <span className="text-base font-extrabold tracking-[-0.03em] text-[#231A14]">
            Chandan<span className="text-[#B84A27]">.</span>
          </span>
        </a>

        {/* Center: Desktop Navigation Links (hidden on mobile, visible on md+) */}
        <nav aria-label="Desktop Navigation" className="hidden items-center gap-1 md:flex">
          {DESKTOP_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-tight transition-colors ${
                  isActive
                    ? 'bg-[#EFE4D6] text-[#B84A27]'
                    : 'text-[#6E6259] hover:bg-[#EFE4D6]/60 hover:text-[#231A14]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Contact Pill on Desktop / Circular Paper-Plane Button on Mobile */}
        <button
          type="button"
          onClick={onOpenContact}
          aria-label="Open contact drawer"
          className="flex h-9 items-center justify-center gap-2 rounded-full bg-[#231A14] px-2.5 text-[#FAF7F2] transition-all hover:bg-[#B84A27] active:scale-95 md:px-4 cursor-pointer"
        >
          <span className="hidden text-xs font-bold md:inline">Let&apos;s Talk</span>
          <Send className="h-4 w-4 -translate-x-0.5 translate-y-0.25 md:h-3.5 md:w-3.5 md:translate-x-0" />
        </button>
      </div>
    </header>
  );
}
