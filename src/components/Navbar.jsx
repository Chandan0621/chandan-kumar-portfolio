import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'glass-surface border-b border-[#E7E5E4] dark:border-[#1E2640] shadow-sm shadow-black/5 dark:shadow-black/40'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo & Availability Pill */}
        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="font-editorial text-2xl font-bold tracking-tight text-[#18181B] dark:text-[#F8FAFC] transition-opacity hover:opacity-85"
            aria-label="Chandan Kumar Home"
          >
            {PROFILE.brandMark}
            <span className="text-[#B45309] dark:text-[#D4AF37]">.</span>
          </a>

          <div className="hidden xl:inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-xs font-medium text-[#047857] dark:text-[#10B981]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>
        </div>

        {/* Center: Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#52525B] transition-colors hover:bg-[#F3EFE6] hover:text-[#18181B] dark:text-[#94A3B8] dark:hover:bg-[#151B2B] dark:hover:text-[#F8FAFC]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme Toggle & Primary CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white/85 text-[#18181B] transition-all hover:border-[#B45309]/60 hover:text-[#B45309] dark:border-[#1E2640] dark:bg-[#111625] dark:text-[#F8FAFC] dark:hover:border-[#D4AF37]/60 dark:hover:text-[#E5C158] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#B45309] px-4 py-2 text-sm font-semibold text-[#FAF9F6] shadow-sm shadow-[#B45309]/20 transition-all hover:bg-[#92400E] dark:bg-[#D4AF37] dark:text-[#090D16] dark:shadow-[#D4AF37]/15 dark:hover:bg-[#E5C158] active:scale-[0.98]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white/85 text-[#18181B] md:hidden dark:border-[#1E2640] dark:bg-[#111625] dark:text-[#F8FAFC] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E7E5E4] bg-[#FAF9F6]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden dark:border-[#1E2640] dark:bg-[#090D16]/95">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-xs font-medium text-[#047857] dark:text-[#10B981]">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            <span>{PROFILE.availability}</span>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#18181B] hover:bg-[#F3EFE6] dark:text-[#F8FAFC] dark:hover:bg-[#151B2B]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={handleNavClick}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#B45309] px-4 py-2.5 text-sm font-semibold text-[#FAF9F6] dark:bg-[#D4AF37] dark:text-[#090D16]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
