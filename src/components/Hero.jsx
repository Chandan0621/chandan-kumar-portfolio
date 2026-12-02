import { ArrowRight, ArrowUpRight, Workflow, Code2, Languages, CheckCircle2 } from 'lucide-react';
import { PROFILE, TRUST_METRICS } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Ambient architectural glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#B45309]/12 via-[#10B981]/6 to-transparent blur-3xl dark:from-[#D4AF37]/14 dark:via-[#10B981]/8"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Hero Copy */}
          <div className="lg:col-span-7">
            {/* Mobile/Tablet availability pill */}
            <div className="mb-5 inline-flex xl:hidden items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-xs font-medium text-[#047857] dark:text-[#10B981]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B45309]/25 bg-[#B45309]/8 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#B45309] dark:border-[#D4AF37]/30 dark:bg-[#D4AF37]/10 dark:text-[#E5C158]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B45309] dark:bg-[#D4AF37]" />
              <span>AI AUTOMATION • WEB &amp; SAAS • HINDI LOCALIZATION</span>
            </div>

            <h1 className="font-editorial text-4xl font-bold tracking-tight text-[#18181B] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08] dark:text-[#F8FAFC]">
              Building Intelligent Systems &amp;{' '}
              <span className="bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#92400E] bg-clip-text italic text-transparent dark:from-[#E5C158] dark:via-[#D4AF37] dark:to-[#F3E5AB]">
                Bridging Language Nuances.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg dark:text-[#94A3B8]">
              I help global teams and ambitious founders automate complex workflows with n8n, launch
              scalable web applications, and localize digital products for the Hindi market with
              native accuracy.
            </p>

            <p className="mt-3 font-mono text-xs text-[#71717A] dark:text-[#94A3B8]/80">
              {PROFILE.name} — {PROFILE.tagline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#B45309] px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] shadow-lg shadow-[#B45309]/20 transition-all hover:bg-[#92400E] dark:bg-[#D4AF37] dark:text-[#090D16] dark:shadow-[#D4AF37]/15 dark:hover:bg-[#E5C158] active:scale-[0.98]"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#18181B] transition-all hover:border-[#B45309]/60 hover:bg-white dark:border-[#1E2640] dark:bg-[#111625] dark:text-[#F8FAFC] dark:hover:border-[#D4AF37]/60 dark:hover:bg-[#151B2B]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4 text-[#71717A] dark:text-[#94A3B8]" />
              </a>
            </div>
          </div>

          {/* Right: Bespoke Architectural Dual-Engine Panel */}
          <div className="lg:col-span-5">
            <div className="glass-surface relative rounded-2xl border border-[#E7E5E4] p-6 shadow-xl shadow-black/5 dark:border-[#1E2640] dark:shadow-black/50">
              <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-4 dark:border-[#1E2640]">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#B45309] dark:text-[#D4AF37]">
                    Dual-Core Architecture
                  </span>
                  <h2 className="mt-0.5 text-base font-bold text-[#18181B] dark:text-[#F8FAFC]">
                    Chandan Kumar // Execution Stack
                  </h2>
                </div>
                <span className="rounded-md border border-[#E7E5E4] bg-[#F5F3EE] px-2 py-1 font-mono text-[10px] font-medium text-[#52525B] dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#94A3B8]">
                  GLOBAL + IN
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="rounded-xl border border-[#E7E5E4] bg-[#FAF9F6]/80 p-4 transition-colors hover:border-[#B45309]/40 dark:border-[#1E2640] dark:bg-[#151B2B]/80 dark:hover:border-[#D4AF37]/40">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B45309]/10 text-[#B45309] dark:bg-[#D4AF37]/12 dark:text-[#E5C158]">
                      <Workflow className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#18181B] dark:text-[#F8FAFC]">
                          Systems &amp; n8n Automation
                        </p>
                        <span className="font-mono text-[10px] font-semibold text-[#059669] dark:text-[#10B981]">
                          ACTIVE
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
                        AI agents, WhatsApp workflows, CRM sync, and automated publishing pipelines.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E7E5E4] bg-[#FAF9F6]/80 p-4 transition-colors hover:border-[#B45309]/40 dark:border-[#1E2640] dark:bg-[#151B2B]/80 dark:hover:border-[#D4AF37]/40">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B45309]/10 text-[#B45309] dark:bg-[#D4AF37]/12 dark:text-[#E5C158]">
                      <Code2 className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#18181B] dark:text-[#F8FAFC]">
                          Full-Stack Web &amp; SaaS Builds
                        </p>
                        <span className="font-mono text-[10px] text-[#B45309] dark:text-[#E5C158]">
                          REACT / FIREBASE
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
                        ProposalIQAI, ApnaDera, high-converting sites &amp; Vercel edge deployments.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E7E5E4] bg-[#FAF9F6]/80 p-4 transition-colors hover:border-[#B45309]/40 dark:border-[#1E2640] dark:bg-[#151B2B]/80 dark:hover:border-[#D4AF37]/40">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B45309]/10 text-[#B45309] dark:bg-[#D4AF37]/12 dark:text-[#E5C158]">
                      <Languages className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#18181B] dark:text-[#F8FAFC]">
                          Hindi Localization &amp; LLM Eval
                        </p>
                        <span className="font-mono text-[10px] font-semibold text-[#059669] dark:text-[#10B981]">
                          NATIVE QA
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
                        Cultural transcreation, bilingual UI copy &amp; AI model preference ranking.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E7E5E4] pt-4 text-xs text-[#52525B] dark:border-[#1E2640] dark:text-[#94A3B8]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#059669] dark:text-[#10B981]" />
                  <span>Direct founder-level execution</span>
                </span>
                <span className="font-mono text-[11px]">USD / INR Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Strip: 3 Clean Metric Cards */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {TRUST_METRICS.map((metric) => (
            <div
              key={metric.value}
              className="glass-surface group rounded-2xl border border-[#E7E5E4] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B45309]/50 dark:border-[#1E2640] dark:hover:border-[#D4AF37]/50 dark:hover:shadow-lg dark:hover:shadow-[#D4AF37]/5"
            >
              <span className="font-mono text-[10px] font-medium tracking-widest text-[#B45309] dark:text-[#D4AF37]">
                {metric.code}
              </span>
              <p className="mt-1.5 text-lg font-bold text-[#059669] sm:text-xl dark:text-[#10B981]">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-[#52525B] dark:text-[#94A3B8]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
