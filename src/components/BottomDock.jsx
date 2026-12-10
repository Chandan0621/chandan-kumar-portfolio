import { Home, Compass, Briefcase } from 'lucide-react';
import { AvatarThumbnail } from './PortraitCutout';

function FourPointSparkle({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
    </svg>
  );
}

export default function BottomDock({ activeSection, onOpenContact }) {
  const isHome = activeSection === 'top';
  const isExplore = activeSection === 'bigger-idea';
  const isWork = activeSection === 'work';
  const isServices = activeSection === 'services';
  const isAbout = activeSection === 'about';

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-[calc(0.9rem+env(safe-area-inset-bottom))] left-1/2 z-40 w-[calc(100%-2rem)] max-w-[360px] -translate-x-1/2 md:hidden"
    >
      <div className="flex items-center justify-between rounded-full border border-[#231A14]/12 bg-[#FAF7F2]/95 px-4 py-2 shadow-xl shadow-[#231A14]/12 backdrop-blur-md">
        {/* 1. Home (with active terracotta dot underneath) */}
        <a
          href="#top"
          aria-label="Home"
          className={`relative flex h-10 w-10 flex-col items-center justify-center rounded-full transition-colors ${
            isHome ? 'text-[#231A14]' : 'text-[#6E6259] hover:text-[#231A14]'
          }`}
        >
          <Home className="h-5 w-5" strokeWidth={isHome ? 2.3 : 1.8} />
          <span
            className={`mt-0.5 h-1 w-1 rounded-full transition-opacity ${
              isHome ? 'bg-[#B84A27] opacity-100' : 'opacity-0'
            }`}
          />
        </a>

        {/* 2. Compass / Explore */}
        <a
          href="#bigger-idea"
          aria-label="Explore workflow idea"
          className={`relative flex h-10 w-10 flex-col items-center justify-center rounded-full transition-colors ${
            isExplore ? 'text-[#231A14]' : 'text-[#6E6259] hover:text-[#231A14]'
          }`}
        >
          <Compass className="h-5 w-5" strokeWidth={isExplore ? 2.3 : 1.8} />
          <span
            className={`mt-0.5 h-1 w-1 rounded-full transition-opacity ${
              isExplore ? 'bg-[#B84A27] opacity-100' : 'opacity-0'
            }`}
          />
        </a>

        {/* 3. Raised Square-Rounded Terracotta Center Button (Work/Projects) */}
        <a
          href="#work"
          aria-label="Selected Work"
          className={`-mt-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B84A27] text-[#FAF7F2] shadow-lg shadow-[#B84A27]/35 ring-4 ring-[#F6F0E6] transition-transform hover:scale-105 active:scale-95 ${
            isWork ? 'ring-[#EFE4D6]' : ''
          }`}
        >
          <Briefcase className="h-5 w-5" strokeWidth={2.1} />
        </a>

        {/* 4. Four-Point Sparkle (Services) */}
        <a
          href="#services"
          aria-label="Services"
          className={`relative flex h-10 w-10 flex-col items-center justify-center rounded-full transition-colors ${
            isServices ? 'text-[#231A14]' : 'text-[#6E6259] hover:text-[#231A14]'
          }`}
        >
          <FourPointSparkle className="h-5 w-5" />
          <span
            className={`mt-0.5 h-1 w-1 rounded-full transition-opacity ${
              isServices ? 'bg-[#B84A27] opacity-100' : 'opacity-0'
            }`}
          />
        </a>

        {/* 5. Circular User Avatar Thumbnail (About / Quick Contact) */}
        <button
          type="button"
          onClick={onOpenContact}
          aria-label="Contact Chandan Kumar"
          className={`relative flex h-10 w-10 flex-col items-center justify-center rounded-full transition-transform hover:scale-105 cursor-pointer ${
            isAbout ? 'ring-2 ring-[#B84A27] ring-offset-2 ring-offset-[#FAF7F2]' : ''
          }`}
        >
          <AvatarThumbnail size="sm" />
        </button>
      </div>
    </nav>
  );
}
