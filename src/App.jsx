import { useEffect, useState } from 'react';
import TopHeader from './components/TopHeader';
import BottomDock from './components/BottomDock';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import BiggerIdeaSection from './components/BiggerIdeaSection';
import MarqueeRibbons from './components/MarqueeRibbons';
import ServicesSection from './components/ServicesSection';
import WorkFeedSection from './components/WorkFeedSection';
import ContactModal from './components/ContactModal';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('top');
  const [focusedService, setFocusedService] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactProject, setContactProject] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const sectionIds = ['top', 'about', 'bigger-idea', 'services', 'work'];
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let current = 'top';
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleSelectStory = (serviceIdx) => {
    setFocusedService(serviceIdx);
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenContact = (projectTitle = '') => {
    setContactProject(typeof projectTitle === 'string' ? projectTitle : '');
    setContactOpen(true);
  };

  const handleSharePost = async (post) => {
    const shareUrl = post.visitUrl || window.location.href;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${post.title} — Chandan Kumar`,
          text: post.caption,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setToastMessage(`Copied link for ${post.title}`);
    } catch {
      setToastMessage(`Ready to share: ${post.title}`);
    }
  };

  return (
    <div className="bg-vertical-grid min-h-screen overflow-x-clip text-[#231A14]">
      <TopHeader activeSection={activeSection} onOpenContact={() => handleOpenContact('')} />

      <main>
        <HeroSection
          onSelectStory={handleSelectStory}
          onOpenContact={() => handleOpenContact('')}
        />
        <AboutSection />
        <BiggerIdeaSection />
        <MarqueeRibbons />
        <ServicesSection focusedIndex={focusedService} />
        <WorkFeedSection onOpenContact={handleOpenContact} onShare={handleSharePost} />
      </main>

      {/* Clean Desktop / Tablet Footer (hidden below md where mobile dock sits) */}
      <footer className="hidden border-t border-[#231A14]/10 bg-[#FAF7F2]/75 py-8 md:block">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 lg:max-w-6xl">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#B84A27] text-xs font-extrabold text-[#FAF7F2]">
              c
            </span>
            <span className="text-sm font-bold text-[#231A14]">
              {PROFILE.name} — {PROFILE.location}
            </span>
          </div>
          <div className="flex items-center gap-5 text-xs font-semibold text-[#6E6259]">
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[#B84A27]">
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B84A27]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B84A27]"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>

      <BottomDock activeSection={activeSection} onOpenContact={() => handleOpenContact('')} />

      <ContactModal
        open={contactOpen}
        contextProject={contactProject}
        onClose={() => setContactOpen(false)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#231A14] px-4 py-2 text-xs font-semibold text-[#FAF7F2] shadow-lg md:bottom-6"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
