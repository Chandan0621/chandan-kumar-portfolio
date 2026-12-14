import { useState } from 'react';
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  ExternalLink,
  CheckCircle2,
  Workflow,
  Home,
} from 'lucide-react';
import { PROFILE, WORK_POSTS } from '../data/portfolioData';
import { AvatarThumbnail } from './PortraitCutout';

function ScoreRing({ label, value }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#16A34A] bg-[#16A34A]/10 text-xs font-extrabold text-[#15803D] sm:h-12 sm:w-12 sm:text-sm">
        {value}
      </div>
      <span className="text-center text-[10px] font-semibold leading-tight text-[#231A14]">
        {label}
      </span>
    </div>
  );
}

function BrowserFrame({ url, href, children }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#231A14]/12 bg-[#FAF7F2] shadow-md shadow-[#231A14]/10">
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-[#231A14]/10 bg-[#F6F0E6] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
        </div>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto flex-1 max-w-[210px] truncate rounded-full border border-[#231A14]/10 bg-[#FAF7F2] px-3 py-0.5 text-center text-[10px] font-semibold text-[#B84A27] transition-colors hover:border-[#B84A27]"
          >
            {url}
          </a>
        ) : (
          <div className="mx-auto flex-1 max-w-[210px] truncate rounded-full border border-[#231A14]/10 bg-[#FAF7F2] px-3 py-0.5 text-center text-[10px] font-medium text-[#6E6259]">
            {url}
          </div>
        )}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export default function WorkFeedSection({ onOpenContact, onShare }) {
  const [liked, setLiked] = useState({});
  const [saved, setSaved] = useState({});

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id) => {
    setSaved((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[560px] px-4 pt-8 pb-32 md:max-w-5xl md:pb-16 lg:max-w-6xl lg:py-16"
    >
      <div className="max-w-2xl">
        <span className="text-[11px] font-bold tracking-[0.14em] text-[#B84A27] uppercase">
          (03) SELECTED WORK
        </span>
        <h2 className="mt-2 text-[1.85rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#231A14] sm:text-[2.25rem] lg:text-[2.6rem]">
          Work that <span className="text-[#B84A27]">ships</span> and keeps running.
        </h2>
        <p className="mt-3 text-[15px] leading-[1.6] text-[#6E6259] lg:text-base">
          Live products, web platforms, and automation systems built solo from scratch.
        </p>
      </div>

      {/* 1-Column Instagram Post Feed on Mobile -> 3-Column Grid on Laptop/PC */}
      <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
        {WORK_POSTS.map((post) => {
          const isLiked = !!liked[post.id];
          const isSaved = !!saved[post.id];
          const displayLikes = post.likesCount + (isLiked ? 1 : 0);

          return (
            <article
              key={post.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#231A14]/12 bg-[#FAF7F2] shadow-sm shadow-[#231A14]/5 transition-shadow hover:shadow-md"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <AvatarThumbnail size="md" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-[#231A14]">
                        {PROFILE.handle}
                      </p>
                      <p className="truncate text-[11px] font-medium text-[#6E6259]">
                        {post.subtitle}
                      </p>
                    </div>
                  </div>

                  {post.visitUrl ? (
                    <a
                      href={post.visitUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#231A14]/15 bg-[#F6F0E6] px-3.5 py-1.5 text-xs font-bold text-[#231A14] transition-colors hover:border-[#B84A27] hover:bg-[#B84A27] hover:text-[#FAF7F2]"
                    >
                      <span>{post.visitLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenContact(post.title)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#231A14]/15 bg-[#F6F0E6] px-3.5 py-1.5 text-xs font-bold text-[#231A14] transition-colors hover:border-[#B84A27] hover:bg-[#B84A27] hover:text-[#FAF7F2] cursor-pointer"
                    >
                      <span>{post.visitLabel}</span>
                    </button>
                  )}
                </div>

                {/* Card Media Area (#EBD5C1 Peach/Tan Frame) */}
                <div className="bg-[#EBD5C1] p-4 sm:p-5">
                  {post.mediaType === 'lighthouse' && (
                    <BrowserFrame url={post.browserUrl} href={post.visitUrl}>
                      <div className="flex items-center justify-between gap-2 border-b border-[#231A14]/8 pb-3">
                        <div>
                          <p className="text-xs font-extrabold text-[#231A14]">
                            ProposalIQ AI Audit
                          </p>
                          <p className="text-[11px] text-[#6E6259]">
                            Web Vitals &amp; Proposal Engine
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#16A34A]/12 px-2.5 py-0.5 text-[10px] font-bold text-[#15803D]">
                          LIVE SAAS
                        </span>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 lg:gap-3">
                        {post.scores.map((score) => (
                          <ScoreRing key={score.label} label={score.label} value={score.value} />
                        ))}
                      </div>
                    </BrowserFrame>
                  )}

                  {post.mediaType === 'apnadera' && (
                    <BrowserFrame url={post.browserUrl} href={post.visitUrl}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#B84A27]/12 text-[#B84A27]">
                            <Home className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-xs font-extrabold text-[#231A14]">
                              ApnaDera Discovery
                            </p>
                            <p className="text-[11px] text-[#6E6259]">
                              Firebase Firestore + Auth
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#EFE4D6] px-2 py-1 text-[10px] font-bold text-[#B84A27]">
                          20-Day Expiry
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        <div className="rounded-xl border border-[#231A14]/10 bg-[#F6F0E6] p-2.5">
                          <p className="text-[10px] font-bold text-[#B84A27] uppercase">
                            Crowdsourced
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-[#231A14]">
                            Room-Filled Flag
                          </p>
                        </div>
                        <div className="rounded-xl border border-[#231A14]/10 bg-[#F6F0E6] p-2.5">
                          <p className="text-[10px] font-bold text-[#15803D] uppercase">
                            Zero Brokerage
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-[#231A14]">
                            Mobile-First UI
                          </p>
                        </div>
                      </div>
                    </BrowserFrame>
                  )}

                  {post.mediaType === 'n8n' && (
                    <BrowserFrame url={post.browserUrl}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#B84A27]/12 text-[#B84A27]">
                            <Workflow className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-xs font-extrabold text-[#231A14]">
                              Automated Intake Flow
                            </p>
                            <p className="text-[11px] text-[#6E6259]">
                              n8n + WhatsApp + Sheets
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#16A34A]/12 px-2 py-0.5 text-[10px] font-bold text-[#15803D]">
                          <CheckCircle2 className="h-3 w-3" />
                          ACTIVE
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                        {['Booking', 'Slot Check', 'WhatsApp', 'Sheets'].map((node, i) => (
                          <div
                            key={node}
                            className="w-full rounded-xl border border-[#231A14]/12 bg-[#F6F0E6] px-2 py-2 text-[11px] font-bold text-[#231A14]"
                          >
                            <span className="mr-1 text-[#B84A27]">0{i + 1}</span>
                            {node}
                          </div>
                        ))}
                      </div>
                    </BrowserFrame>
                  )}
                </div>

                {/* Card Action Row */}
                <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => toggleLike(post.id)}
                      aria-label={isLiked ? `Unlike ${post.title}` : `Like ${post.title}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#231A14] transition-transform active:scale-90 cursor-pointer"
                    >
                      <Heart
                        className={`h-5 w-5 transition-colors ${
                          isLiked ? 'fill-[#B84A27] text-[#B84A27]' : 'text-[#231A14]'
                        }`}
                        strokeWidth={1.85}
                      />
                      <span>{displayLikes}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenContact(post.title)}
                      aria-label={`Inquire about ${post.title}`}
                      className="text-[#231A14] transition-colors hover:text-[#B84A27] cursor-pointer"
                    >
                      <MessageCircle className="h-5 w-5" strokeWidth={1.85} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onShare(post)}
                      aria-label={`Share ${post.title}`}
                      className="text-[#231A14] transition-colors hover:text-[#B84A27] cursor-pointer"
                    >
                      <Send className="h-5 w-5" strokeWidth={1.85} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSave(post.id)}
                    aria-label={isSaved ? `Unsave ${post.title}` : `Save ${post.title}`}
                    className="text-[#231A14] transition-transform active:scale-90 cursor-pointer"
                  >
                    <Bookmark
                      className={`h-5 w-5 transition-colors ${
                        isSaved ? 'fill-[#231A14] text-[#231A14]' : 'text-[#231A14]'
                      }`}
                      strokeWidth={1.85}
                    />
                  </button>
                </div>

                {/* Card Caption & Hashtags */}
                <div className="px-4 pb-4">
                  <p className="text-sm leading-[1.6] text-[#231A14]">
                    {post.visitUrl ? (
                      <a
                        href={post.visitUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-extrabold underline decoration-[#B84A27]/40 underline-offset-2 hover:text-[#B84A27]"
                      >
                        {post.title}
                      </a>
                    ) : (
                      <strong className="font-extrabold">{post.title}</strong>
                    )}{' '}
                    <span className="text-[#6E6259]">{post.caption}</span>
                  </p>

                  <div className="mt-2.5 flex flex-wrap gap-x-2 gap-y-1">
                    {post.hashtags.map((tag) => (
                      <span key={tag} className="text-xs font-semibold text-[#B84A27]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[#231A14]/8 px-4 py-3">
                <p className="text-[11px] font-medium text-[#6E6259]">{post.footerNote}</p>
                {post.visitUrl && (
                  <a
                    href={post.visitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B84A27] hover:underline"
                  >
                    <span>Live Site</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
