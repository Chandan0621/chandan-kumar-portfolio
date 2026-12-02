import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-[#E7E5E4] bg-[#F5F3EE]/80 py-10 dark:border-[#1E2640] dark:bg-[#070A12]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <a
            href="#top"
            className="font-editorial text-xl font-bold tracking-tight text-[#18181B] dark:text-[#F8FAFC]"
          >
            {PROFILE.brandMark}
            <span className="text-[#B45309] dark:text-[#D4AF37]">.</span>
          </a>
          <p className="mt-1 text-xs text-[#52525B] dark:text-[#94A3B8]">
            {PROFILE.name} — {PROFILE.tagline}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[#52525B] transition-colors hover:text-[#B45309] dark:text-[#94A3B8] dark:hover:text-[#E5C158]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-between gap-4 md:justify-end">
          <span className="font-mono text-[11px] text-[#71717A] dark:text-[#94A3B8]">
            &copy; {CURRENT_YEAR} {PROFILE.name}
          </span>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E7E5E4] bg-white text-[#52525B] transition-colors hover:border-[#B45309]/60 hover:text-[#B45309] dark:border-[#1E2640] dark:bg-[#111625] dark:text-[#94A3B8] dark:hover:border-[#D4AF37]/60 dark:hover:text-[#E5C158]"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
