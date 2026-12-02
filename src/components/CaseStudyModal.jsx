import { useEffect } from 'react';
import { X, ExternalLink, ArrowRight, Target, Wrench, TrendingUp } from 'lucide-react';

const CATEGORY_TO_SERVICE = {
  'SaaS & Apps': 'Website / SaaS Development',
  'n8n Automation': 'n8n Workflow Automation',
  'Hindi & AI Evaluation': 'Hindi Localization & Translation',
};

export default function CaseStudyModal({ project, onClose, onInquire }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleInquireClick = () => {
    const mappedService = CATEGORY_TO_SERVICE[project.category] || 'Multiple / Custom Project';
    onInquire(mappedService);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#090D16]/80 backdrop-blur-sm transition-opacity"
      />

      {/* Dialog Panel */}
      <div className="animate-modal-in relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-6 shadow-2xl sm:p-8 dark:border-[#1E2640] dark:bg-[#111625]">
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E7E5E4] pb-5 dark:border-[#1E2640]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#B45309] dark:text-[#D4AF37]">
                {project.architectureTag}
              </span>
              <span className="rounded-full border border-[#E7E5E4] bg-[#F5F3EE] px-2.5 py-0.5 text-[11px] font-medium text-[#52525B] dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#94A3B8]">
                {project.category}
              </span>
            </div>
            <h3
              id="case-study-title"
              className="mt-2.5 font-editorial text-2xl font-bold tracking-tight text-[#18181B] dark:text-[#F8FAFC]"
            >
              {project.title}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-[#71717A] dark:text-[#94A3B8]">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#52525B] transition-colors hover:border-[#B45309]/50 hover:text-[#18181B] dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#94A3B8] dark:hover:border-[#D4AF37]/50 dark:hover:text-[#F8FAFC] cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Case Study Breakdown */}
        <div className="mt-6 space-y-5">
          <div className="rounded-xl border border-[#E7E5E4] bg-white p-4 dark:border-[#1E2640] dark:bg-[#151B2B]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#94A3B8]">
              <Target className="h-4 w-4 text-[#B45309] dark:text-[#D4AF37]" />
              <span>The Challenge</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#18181B] dark:text-[#F8FAFC]/90">
              {project.modal.challenge}
            </p>
          </div>

          <div className="rounded-xl border border-[#E7E5E4] bg-white p-4 dark:border-[#1E2640] dark:bg-[#151B2B]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#E5C158]">
              <Wrench className="h-4 w-4" />
              <span>The Solution</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#18181B] dark:text-[#F8FAFC]/90">
              {project.modal.solution}
            </p>
          </div>

          <div className="rounded-xl border border-[#E7E5E4] bg-white p-4 dark:border-[#1E2640] dark:bg-[#151B2B]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#059669] dark:text-[#10B981]">
              <TrendingUp className="h-4 w-4" />
              <span>Tech &amp; Impact</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#18181B] dark:text-[#F8FAFC]/90">
              {project.modal.techAndImpact}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                tag === 'Live'
                  ? 'border-[#10B981]/35 bg-[#10B981]/10 font-semibold text-[#059669] dark:text-[#10B981]'
                  : 'border-[#E7E5E4] bg-[#F5F3EE] text-[#18181B] dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#94A3B8]'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Modal Footer Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E5E4] pt-5 dark:border-[#1E2640]">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-sm font-semibold text-[#18181B] transition-colors hover:border-[#B45309]/60 hover:text-[#B45309] dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#F8FAFC] dark:hover:border-[#D4AF37]/60 dark:hover:text-[#E5C158]"
            >
              <span>Visit Live Product</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : (
            <span className="font-mono text-xs text-[#71717A] dark:text-[#94A3B8]">
              Available for custom implementation
            </span>
          )}

          <a
            href="#contact"
            onClick={handleInquireClick}
            className="inline-flex items-center gap-2 rounded-xl bg-[#B45309] px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] shadow-sm shadow-[#B45309]/20 transition-all hover:bg-[#92400E] dark:bg-[#D4AF37] dark:text-[#090D16] dark:hover:bg-[#E5C158]"
          >
            <span>Build Something Similar</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
