import { useEffect, useState } from 'react';
import { X, Mail, MessageCircle, Copy, Check, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { AvatarThumbnail } from './PortraitCutout';

function LinkedInIcon({ className = 'h-4.5 w-4.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function GitHubIcon({ className = 'h-4.5 w-4.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.59 2 12.25C2 16.78 4.87 20.62 8.84 21.97C9.34 22.06 9.52 21.75 9.52 21.48C9.52 21.24 9.51 20.59 9.51 19.74C6.73 20.36 6.14 18.37 6.14 18.37C5.68 17.19 5.03 16.88 5.03 16.88C4.12 16.25 5.1 16.26 5.1 16.26C6.1 16.33 6.63 17.32 6.63 17.32C7.52 18.88 8.97 18.43 9.54 18.17C9.63 17.51 9.89 17.06 10.17 16.8C7.95 16.54 5.62 15.66 5.62 11.74C5.62 10.62 6.01 9.71 6.65 8.99C6.55 8.73 6.2 7.68 6.75 6.26C6.75 6.26 7.59 5.99 9.5 7.31C10.3 7.08 11.15 6.97 12 6.97C12.85 6.97 13.7 7.08 14.5 7.31C16.41 5.99 17.25 6.26 17.25 6.26C17.8 7.68 17.45 8.73 17.35 8.99C17.99 9.71 18.38 10.62 18.38 11.74C18.38 15.67 16.05 16.54 13.82 16.79C14.18 17.11 14.5 17.73 14.5 18.69C14.5 20.06 14.49 21.17 14.49 21.48C14.49 21.75 14.67 22.07 15.18 21.97C19.14 20.62 22 16.78 22 12.25C22 6.59 17.52 2 12 2Z" />
    </svg>
  );
}

export default function ContactModal({ open, contextProject, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-drawer-title"
      className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-4"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#231A14]/45 backdrop-blur-sm"
      />

      {/* Drawer / Modal Panel */}
      <div className="animate-sheet-up relative z-10 max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-3xl border border-[#231A14]/12 bg-[#FAF7F2] p-6 shadow-2xl shadow-[#231A14]/25">
        <div className="flex items-start justify-between gap-3 border-b border-[#231A14]/10 pb-4">
          <div className="flex items-center gap-3">
            <AvatarThumbnail size="lg" />
            <div>
              <span className="text-[10px] font-bold tracking-[0.14em] text-[#B84A27] uppercase">
                Let&apos;s Work Together
              </span>
              <h3
                id="contact-drawer-title"
                className="text-lg font-extrabold tracking-[-0.02em] text-[#231A14]"
              >
                {PROFILE.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#231A14]/12 bg-[#F6F0E6] text-[#231A14] transition-colors hover:border-[#B84A27] hover:text-[#B84A27] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#6E6259]">
          {contextProject
            ? `Interested in something like "${contextProject}"? Reach out directly via email, LinkedIn, or WhatsApp.`
            : 'Available for freelance web builds, n8n workflow automations, and Hindi localization projects.'}
        </p>

        <div className="mt-5 space-y-3">
          {/* Direct Email */}
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#231A14]/12 bg-[#F6F0E6] p-3.5">
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                contextProject
                  ? `Project Inquiry (${contextProject})`
                  : 'Project Inquiry — Chandan Kumar'
              )}`}
              className="flex min-w-0 flex-1 items-center gap-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B84A27] text-[#FAF7F2]">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-wider text-[#6E6259] uppercase">
                  Direct Email
                </p>
                <p className="truncate text-sm font-bold text-[#231A14]">{PROFILE.email}</p>
              </div>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#231A14]/15 bg-[#FAF7F2] px-3 py-1.5 text-xs font-bold text-[#231A14] transition-colors hover:border-[#B84A27] hover:text-[#B84A27] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#15803D]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* LinkedIn */}
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-[#231A14]/12 bg-[#F6F0E6] p-3.5 transition-colors hover:border-[#B84A27]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#231A14] text-[#FAF7F2]">
                <LinkedInIcon className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-[#6E6259] uppercase">
                  LinkedIn
                </p>
                <p className="text-sm font-bold text-[#231A14]">in/chandan-kumarwork</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#6E6259]" />
          </a>

          {/* WhatsApp */}
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-[#231A14]/12 bg-[#F6F0E6] p-3.5 transition-colors hover:border-[#B84A27]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#16A34A] text-[#FAF7F2]">
                <MessageCircle className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-[#6E6259] uppercase">
                  WhatsApp
                </p>
                <p className="text-sm font-bold text-[#231A14]">Start a quick chat</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#6E6259]" />
          </a>

          {/* GitHub */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-[#231A14]/12 bg-[#F6F0E6] p-3.5 transition-colors hover:border-[#B84A27]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#231A14] text-[#FAF7F2]">
                <GitHubIcon className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-[#6E6259] uppercase">
                  GitHub
                </p>
                <p className="text-sm font-bold text-[#231A14]">Chandan0621</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#6E6259]" />
          </a>
        </div>
      </div>
    </div>
  );
}
