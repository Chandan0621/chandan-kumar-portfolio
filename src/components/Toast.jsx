import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex max-w-md items-start gap-3 rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6]/95 p-4 shadow-2xl shadow-black/15 backdrop-blur-xl dark:border-[#1E2640] dark:bg-[#111625]/95 dark:shadow-black/60"
    >
      {isError ? (
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309] dark:text-[#D4AF37]" />
      ) : (
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669] dark:text-[#10B981]" />
      )}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[#18181B] dark:text-[#F8FAFC]">{toast.title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
          {toast.message}
        </p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="rounded-lg p-1 text-[#71717A] transition-colors hover:bg-[#F3EFE6] hover:text-[#18181B] dark:text-[#94A3B8] dark:hover:bg-[#151B2B] dark:hover:text-[#F8FAFC] cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
