import { Check, Cpu, Globe2, MessageSquareCode } from 'lucide-react';
import { STACK_BADGES } from '../data/portfolioData';
import Reveal from './Reveal';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[#E7E5E4] py-20 sm:py-24 dark:border-[#1E2640]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Narrative Column */}
          <div className="lg:col-span-6">
            <Reveal>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#B45309] dark:text-[#D4AF37]">
                // About &amp; The Dual-Advantage
              </span>
              <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#F8FAFC]">
                Where Technical Engineering Meets Native Linguistic Precision.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
                <p>
                  Most software builders ship workflows and products while treating language,
                  cultural nuance, and user tone as an afterthought. Conversely, most language
                  specialists operate outside the codebase—unable to wire APIs, configure LLM
                  pipelines, or deploy production apps.
                </p>
                <p>
                  I bridge both disciplines directly. Whether I am architecting an n8n automation
                  pipeline for a US agency, launching a React and Firebase SaaS product, or
                  evaluating and transcreating AI experiences for Hindi-speaking users in India,
                  every system is engineered for both{' '}
                  <strong className="font-semibold text-[#18181B] dark:text-[#F8FAFC]">
                    operational reliability
                  </strong>{' '}
                  and{' '}
                  <strong className="font-semibold text-[#18181B] dark:text-[#F8FAFC]">
                    human clarity
                  </strong>
                  .
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {STACK_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-lg border border-[#E7E5E4] bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#18181B] dark:border-[#1E2640] dark:bg-[#111625] dark:text-[#94A3B8]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Comparative Dual-Advantage Matrix */}
          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <div className="glass-surface rounded-2xl border border-[#E7E5E4] p-6 sm:p-8 dark:border-[#1E2640]">
                <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-4 dark:border-[#1E2640]">
                  <h3 className="text-lg font-bold text-[#18181B] dark:text-[#F8FAFC]">
                    Why Clients Choose This Hybrid Edge
                  </h3>
                  <span className="font-mono text-xs text-[#B45309] dark:text-[#D4AF37]">
                    DUAL_ADVANTAGE
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B45309]/10 text-[#B45309] dark:bg-[#D4AF37]/12 dark:text-[#E5C158]">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#18181B] dark:text-[#F8FAFC]">
                        Systems That Don&apos;t Break in Translation
                      </h4>
                      <p className="mt-1 text-sm text-[#52525B] dark:text-[#94A3B8]">
                        Prompt engineering, n8n workflows, and UI copy designed together so
                        multilingual outputs stay accurate inside automated pipelines.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B45309]/10 text-[#B45309] dark:bg-[#D4AF37]/12 dark:text-[#E5C158]">
                      <Globe2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#18181B] dark:text-[#F8FAFC]">
                        Built for Global Standards &amp; Indian Context
                      </h4>
                      <p className="mt-1 text-sm text-[#52525B] dark:text-[#94A3B8]">
                        International engineering rigor (clean architecture, speed, documentation)
                        paired with deep understanding of Indian user behavior and Hindi nuance.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B981]/12 text-[#059669] dark:text-[#10B981]">
                      <MessageSquareCode className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#18181B] dark:text-[#F8FAFC]">
                        One Senior Builder — Zero Agency Overhead
                      </h4>
                      <p className="mt-1 text-sm text-[#52525B] dark:text-[#94A3B8]">
                        You work directly with the person architecting the product, writing the
                        automation, and validating linguistic quality.
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="mt-7 grid grid-cols-1 gap-2.5 border-t border-[#E7E5E4] pt-5 text-xs font-medium text-[#18181B] sm:grid-cols-2 dark:border-[#1E2640] dark:text-[#F8FAFC]">
                  <li className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#059669] dark:text-[#10B981]" />
                    <span>Async-friendly US / EU overlap</span>
                  </li>
                  <li className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#059669] dark:text-[#10B981]" />
                    <span>Fast MVP &amp; automation turnaround</span>
                  </li>
                  <li className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#059669] dark:text-[#10B981]" />
                    <span>Native Hindi &amp; English fluency</span>
                  </li>
                  <li className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#059669] dark:text-[#10B981]" />
                    <span>Clean handoff &amp; documentation</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
