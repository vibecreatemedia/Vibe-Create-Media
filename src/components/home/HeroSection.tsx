"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Layers, Play, Sparkles, TrendingUp, Video, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PortfolioTransition } from "@/components/PortfolioTransition";

const PORTFOLIO_URL = "/portfolio";

interface HeroVideo {
  src: string;
  label: string;
  title: string;
}

const HERO_VIDEOS = {
  ugc: {
    src: "/images/Videos/hero-ugc-film.mp4",
    label: "Campaign Storytelling",
    title: "UGC & Brand Films That Convert",
  },
  social: {
    src: "/images/Videos/hero-social-campaign.mp4",
    label: "Social Campaigns",
    title: "Scroll-Stopping Creative",
  },
} as const;

export function HeroSection() {
  const [activeVideo, setActiveVideo] = useState<HeroVideo | null>(null);
  const [openingPortfolio, setOpeningPortfolio] = useState(false);

  useEffect(() => {
    if (!activeVideo) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideo]);

  return (
    <section className="relative overflow-hidden bg-[#000000] pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 right-0 h-[520px] w-[520px] rounded-full bg-[#490404]/45 blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[#CBBBA6]"
            >
              <span className="h-2 w-2 rounded-full bg-[#490404]" />
              Strategy · Creativity · Technology · Growth
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-7 font-display text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.15rem]"
            >
              YOUR BRAND DESERVES{" "}
              <span className="text-[#EEDEC5]">MORE THAN AVERAGE.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#CBBBA6] sm:text-lg"
            >
              We build powerful brands, create compelling content, and engineer digital growth
              systems that help ambitious businesses stand out and scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#490404] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#660909]"
              >
                Start Your Project
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href={PORTFOLIO_URL}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                    return;
                  }
                  e.preventDefault();
                  setOpeningPortfolio(true);
                }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
              >
                Explore Our Work
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-xs font-mono uppercase tracking-wider text-[#CBBBA6]"
            >
              <span>94% Client Retention</span>
              <span className="text-white/20">/</span>
              <span>4x UGC Ad Outperformance</span>
              <span className="text-white/20">/</span>
              <span>Full-Stack Growth Partner</span>
            </motion.div>
          </div>

          {/* Creative Campaign Showcase Collage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="lg:col-span-6"
          >
            <div className="relative grid grid-cols-12 gap-4">
              {/* Primary Campaign Production Card */}
              <div className="col-span-7 space-y-4">
                <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/12 bg-[#160505]">
                  <video
                    src="/images/Videos/hero-ugc-film.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label="Vibe Create Media UGC & Brand Film Showcase"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/25 to-transparent" />

                  <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#000000]/80 px-3 py-1 backdrop-blur-md">
                    <Video className="h-3.5 w-3.5 text-[#EEDEC5]" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white">
                      Content Production
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[#EEDEC5]">
                        Campaign Storytelling
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                        UGC &amp; Brand Films That Convert
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveVideo(HERO_VIDEOS.ugc)}
                      aria-label="Play UGC & Brand Film with sound"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#490404] text-white transition hover:scale-105 hover:bg-[#660909]"
                    >
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    </button>
                  </div>
                </div>

                {/* Creative Strategy Strip */}
                <div className="rounded-2xl border border-white/12 bg-[#160505] p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#490404]/70 text-[#EEDEC5]">
                        <TrendingUp className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-white">
                          Performance &amp; Strategy
                        </p>
                        <p className="text-[11px] text-[#CBBBA6]">
                          Meta Ads · Funnels · Attribution
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/services/performance-marketing"
                      aria-label="Explore Performance Marketing"
                      className="text-[#EEDEC5] hover:translate-x-0.5 transition-transform"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Secondary Stacked Campaign Tiles */}
              <div className="col-span-5 flex flex-col gap-4 pt-6">
                <div className="rounded-2xl border border-white/12 bg-[#160505] p-4">
                  <div className="flex items-center gap-2 text-[#EEDEC5]">
                    <Layers className="h-4 w-4" />
                    <span className="font-mono text-[10px] uppercase tracking-widest">
                      Brand Identity
                    </span>
                  </div>
                  <p className="mt-2 font-display text-sm font-bold text-white leading-snug">
                    Positioning &amp; Visual Systems
                  </p>
                  <p className="mt-1 text-[11px] text-[#CBBBA6]">
                    Built to command category authority.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveVideo(HERO_VIDEOS.social)}
                  aria-label="Play Social Campaigns video with sound"
                  className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#160505] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5]"
                >
                  <video
                    src={HERO_VIDEOS.social.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label="Social Media Campaign & Scroll-Stopping Creative video"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#490404] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                      <Sparkles className="h-3 w-3" />
                      Social Campaigns
                    </span>
                    <p className="mt-1.5 font-display text-sm font-bold text-white">
                      Scroll-Stopping Creative
                    </p>
                  </div>
                </button>

                <Link
                  href="/case-studies"
                  className="group flex items-center justify-between rounded-2xl border border-white/12 bg-[#160505] px-4 py-3.5 transition hover:border-[#EEDEC5]/50"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#CBBBA6]">
                      Selected Work
                    </p>
                    <p className="font-display text-sm font-bold text-white group-hover:text-[#EEDEC5] transition-colors">
                      5 Client Stories
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#EEDEC5]" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#160505] p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#EEDEC5]">
                    {activeVideo.label}
                  </p>
                  <p className="font-display text-base font-bold text-white">
                    {activeVideo.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video preview"
                  className="rounded-lg border border-white/15 p-2 text-white transition hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <video
                src={activeVideo.src}
                controls
                autoPlay
                playsInline
                className="max-h-[75vh] w-full rounded-xl bg-black object-contain"
              />
              <div className="mt-3 flex justify-end">
                <Link
                  href="/ugc"
                  onClick={() => setActiveVideo(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EEDEC5] hover:underline"
                >
                  Explore UGC Video Lab
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PortfolioTransition
        open={openingPortfolio}
        url={PORTFOLIO_URL}
        onCancel={() => setOpeningPortfolio(false)}
      />
    </section>
  );
}
