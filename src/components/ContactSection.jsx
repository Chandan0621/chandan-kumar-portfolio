import { useState } from 'react';
import {
  Copy,
  Check,
  MapPin,
  Send,
  ExternalLink,
  Mail,
  Loader2,
  Globe,
} from 'lucide-react';
import { BUDGET_TIERS, PROFILE, SERVICE_OPTIONS } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ContactSection({ selectedService, onServiceChange, onNotify }) {
  const [currency, setCurrency] = useState('USD');
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: BUDGET_TIERS.USD[1],
    brief: '',
  });

  const activeService =
    selectedService && SERVICE_OPTIONS.includes(selectedService)
      ? selectedService
      : SERVICE_OPTIONS[0];

  const handleCurrencyChange = (nextCurrency) => {
    setCurrency(nextCurrency);
    setFormData((prev) => ({
      ...prev,
      budget: BUDGET_TIERS[nextCurrency][1],
    }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify({
        type: 'success',
        title: 'Email Copied',
        message: `${PROFILE.email} has been copied to your clipboard.`,
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onNotify({
        type: 'error',
        title: 'Clipboard Unavailable',
        message: `Please copy directly: ${PROFILE.email}`,
      });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: PROFILE.web3formsAccessKey,
          subject: `New Portfolio Inquiry: ${activeService} — ${formData.name}`,
          from_name: 'Chandan Kumar Portfolio',
          name: formData.name,
          email: formData.email,
          service_needed: activeService,
          currency,
          budget_range: formData.budget,
          message: formData.brief,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        onNotify({
          type: 'success',
          title: 'Project Inquiry Sent',
          message:
            'Thank you for reaching out. Your project brief has been received and I will respond within 24 hours.',
        });
        setFormData({
          name: '',
          email: '',
          budget: BUDGET_TIERS[currency][1],
          brief: '',
        });
        onServiceChange(SERVICE_OPTIONS[0]);
      } else {
        const isPlaceholderKey = PROFILE.web3formsAccessKey === 'YOUR_WEB3FORMS_ACCESS_KEY';
        onNotify({
          type: 'error',
          title: isPlaceholderKey ? 'Web3Forms Key Required' : 'Submission Failed',
          message: isPlaceholderKey
            ? 'Replace YOUR_WEB3FORMS_ACCESS_KEY in src/data/portfolioData.js (or set VITE_WEB3FORMS_ACCESS_KEY) to activate live email delivery.'
            : result.message || 'Unable to send inquiry right now. Please email directly.',
        });
      }
    } catch {
      onNotify({
        type: 'error',
        title: 'Network Error',
        message: `Could not reach Web3Forms. Please try again or email ${PROFILE.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E7E5E4] py-20 sm:py-24 dark:border-[#1E2640]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#B45309] dark:text-[#D4AF37]">
              // Start a Conversation
            </span>
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#F8FAFC]">
              Let&apos;s Build or Automate Your Next Project
            </h2>
            <p className="mt-3 text-base text-[#52525B] dark:text-[#94A3B8]">
              Serving US, European, Global, and Indian businesses. Share your goals and preferred
              currency below for a clear, actionable proposal.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <form
                onSubmit={handleSubmit}
                className="glass-surface rounded-2xl border border-[#E7E5E4] p-6 sm:p-8 dark:border-[#1E2640]"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#F8FAFC]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Alex Morgan / Aarav Sharma"
                      className="mt-2 w-full rounded-xl border border-[#E7E5E4] bg-white px-4 py-3 text-sm text-[#18181B] placeholder:text-[#71717A] focus:border-[#B45309] focus:outline-none focus:ring-2 focus:ring-[#B45309]/20 dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#F8FAFC] dark:placeholder:text-[#94A3B8]/60 dark:focus:border-[#D4AF37] dark:focus:ring-[#D4AF37]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#F8FAFC]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-xl border border-[#E7E5E4] bg-white px-4 py-3 text-sm text-[#18181B] placeholder:text-[#71717A] focus:border-[#B45309] focus:outline-none focus:ring-2 focus:ring-[#B45309]/20 dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#F8FAFC] dark:placeholder:text-[#94A3B8]/60 dark:focus:border-[#D4AF37] dark:focus:ring-[#D4AF37]/20"
                    />
                  </div>
                </div>

                {/* Service Needed */}
                <div className="mt-5">
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#F8FAFC]"
                  >
                    Service Needed
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={activeService}
                    onChange={(event) => onServiceChange(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#E7E5E4] bg-white px-4 py-3 text-sm text-[#18181B] focus:border-[#B45309] focus:outline-none focus:ring-2 focus:ring-[#B45309]/20 dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#F8FAFC] dark:focus:border-[#D4AF37] dark:focus:ring-[#D4AF37]/20"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget Range with USD / INR Toggle */}
                <div className="mt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#F8FAFC]"
                    >
                      Budget Range ({currency})
                    </label>

                    <div
                      role="group"
                      aria-label="Select budget currency"
                      className="inline-flex rounded-lg border border-[#E7E5E4] bg-[#F5F3EE] p-0.5 dark:border-[#1E2640] dark:bg-[#151B2B]"
                    >
                      {['USD', 'INR'].map((unit) => {
                        const active = currency === unit;
                        return (
                          <button
                            key={unit}
                            type="button"
                            onClick={() => handleCurrencyChange(unit)}
                            className={`rounded-md px-3 py-1 font-mono text-xs font-semibold transition-all cursor-pointer ${
                              active
                                ? 'bg-[#B45309] text-[#FAF9F6] shadow-sm dark:bg-[#D4AF37] dark:text-[#090D16]'
                                : 'text-[#52525B] hover:text-[#18181B] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                            }`}
                          >
                            {unit === 'USD' ? 'USD ($)' : 'INR (₹)'}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <select
                    id="contact-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-[#E7E5E4] bg-white px-4 py-3 text-sm text-[#18181B] focus:border-[#B45309] focus:outline-none focus:ring-2 focus:ring-[#B45309]/20 dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#F8FAFC] dark:focus:border-[#D4AF37] dark:focus:ring-[#D4AF37]/20"
                  >
                    {BUDGET_TIERS[currency].map((tier) => (
                      <option key={tier} value={tier}>
                        {tier}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Project Brief */}
                <div className="mt-5">
                  <label
                    htmlFor="contact-brief"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#F8FAFC]"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-brief"
                    name="brief"
                    rows={4}
                    required
                    value={formData.brief}
                    onChange={handleChange}
                    placeholder="Briefly describe your workflow bottleneck, product scope, or localization goals and target timeline..."
                    className="mt-2 w-full resize-y rounded-xl border border-[#E7E5E4] bg-white px-4 py-3 text-sm text-[#18181B] placeholder:text-[#71717A] focus:border-[#B45309] focus:outline-none focus:ring-2 focus:ring-[#B45309]/20 dark:border-[#1E2640] dark:bg-[#151B2B] dark:text-[#F8FAFC] dark:placeholder:text-[#94A3B8]/60 dark:focus:border-[#D4AF37] dark:focus:ring-[#D4AF37]/20"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-[11px] text-[#71717A] dark:text-[#94A3B8]">
                    Typical response time: &lt; 24 hours
                  </span>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B45309] px-6 py-3 text-sm font-semibold text-[#FAF9F6] shadow-lg shadow-[#B45309]/20 transition-all hover:bg-[#92400E] disabled:opacity-60 dark:bg-[#D4AF37] dark:text-[#090D16] dark:shadow-[#D4AF37]/15 dark:hover:bg-[#E5C158] cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Project Inquiry</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>

          {/* Direct Contact Sidebar */}
          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <div className="glass-surface flex h-full flex-col justify-between rounded-2xl border border-[#E7E5E4] p-6 sm:p-8 dark:border-[#1E2640]">
                <div>
                  <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#B45309] dark:text-[#D4AF37]">
                    Direct Channels
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-bold text-[#18181B] dark:text-[#F8FAFC]">
                    Prefer a Direct Conversation?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#94A3B8]">
                    Copy my email for immediate outreach or connect via your preferred global
                    marketplace or developer network.
                  </p>

                  {/* Copy Email Card */}
                  <div className="mt-6 rounded-xl border border-[#E7E5E4] bg-white p-4 dark:border-[#1E2640] dark:bg-[#151B2B]">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#B45309]/10 text-[#B45309] dark:bg-[#D4AF37]/12 dark:text-[#E5C158]">
                          <Mail className="h-4.5 w-4.5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A] dark:text-[#94A3B8]">
                            Direct Email
                          </p>
                          <p className="truncate text-sm font-semibold text-[#18181B] dark:text-[#F8FAFC]">
                            {PROFILE.email}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-[#F5F3EE] px-3 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#B45309]/60 hover:text-[#B45309] dark:border-[#1E2640] dark:bg-[#111625] dark:text-[#F8FAFC] dark:hover:border-[#D4AF37]/60 dark:hover:text-[#E5C158] cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#10B981]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#E7E5E4] bg-white p-4 dark:border-[#1E2640] dark:bg-[#151B2B]">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/12 text-[#059669] dark:text-[#10B981]">
                      <MapPin className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A] dark:text-[#94A3B8]">
                        Base &amp; Coverage
                      </p>
                      <p className="text-sm font-semibold text-[#18181B] dark:text-[#F8FAFC]">
                        {PROFILE.location}
                      </p>
                    </div>
                  </div>

                  {/* Platform Links */}
                  <div className="mt-6">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#71717A] dark:text-[#94A3B8]">
                      Verified Profiles
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      {PROFILE.socials.map((social) => (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-3 text-sm transition-all hover:border-[#B45309]/55 dark:border-[#1E2640] dark:bg-[#151B2B] dark:hover:border-[#D4AF37]/55"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-[#18181B] dark:text-[#F8FAFC]">
                              {social.name}
                            </p>
                            <p className="truncate font-mono text-[10px] text-[#71717A] dark:text-[#94A3B8]">
                              {social.handle}
                            </p>
                          </div>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B45309] dark:text-[#94A3B8] dark:group-hover:text-[#E5C158]" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-[#E7E5E4] pt-4 text-xs text-[#52525B] dark:border-[#1E2640] dark:text-[#94A3B8]">
                  <Globe className="h-4 w-4 text-[#B45309] dark:text-[#D4AF37]" />
                  <span>Flexible invoicing in USD, EUR, GBP, or INR.</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
