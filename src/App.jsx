import { useEffect, useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExpertiseSection from './components/ExpertiseSection';
import ProjectsSection from './components/ProjectsSection';
import ProcessSection from './components/ProcessSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CaseStudyModal from './components/CaseStudyModal';
import Toast from './components/Toast';
import { SERVICE_OPTIONS } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem('ck-portfolio-theme') || 'dark';
  });

  const [activeProject, setActiveProject] = useState(null);
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('ck-portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleNotify = useCallback((nextToast) => {
    setToast(nextToast);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF9F6] text-[#18181B] transition-colors duration-300 dark:bg-[#090D16] dark:text-[#F8FAFC]">
      {/* Subtle full-page architectural grid overlay */}
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none fixed inset-0 -z-20" />

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main>
        <Hero />
        <ExpertiseSection />
        <ProjectsSection onSelectProject={setActiveProject} />
        <ProcessSection />
        <AboutSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          onNotify={handleNotify}
        />
      </main>

      <Footer />

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquire={(service) => setSelectedService(service)}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
