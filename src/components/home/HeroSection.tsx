"use client";

import Image from "next/image";
import Link from "next/link";
import { PointerEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, Sparkles, Video, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PortfolioTransition } from "@/components/PortfolioTransition";

const PORTFOLIO_URL = "/portfolio";

interface HeroVideo {
  id: string;
  src: string;
  poster?: string;
  label: string;
  title: string;
  badgeIcon: "video" | "sparkles";
}

const HERO_VIDEOS: HeroVideo[] = [
  {
    id: "ugc",
    src: "/images/Videos/hero-ugc-film.mp4",
    label: "Campaign Storytelling",
    title: "UGC & Brand Films That Convert",
    badgeIcon: "video",
  },
  {
    id: "social",
    src: "/images/Videos/hero-social-campaign.mp4",
    label: "Social Campaigns",
    title: "Scroll-Stopping Creative",
    badgeIcon: "sparkles",
  },
  {
    id: "mumbai-maya-nagari",
    src: "/images/Videos/Recreate it.mp4",
    poster: "/images/ugc/ugc-cover-1.png",
    label: "Brand Story",
    title: "Mumbai Maya Nagari",
    badgeIcon: "video",
  },
  {
    id: "hello-malik",
    src: "/images/Videos/fourth one.mp4",
    poster: "/images/ugc/ugc-cover-2.jpg",
    label: "Behind The Scenes",
    title: "Hello Malik",
    badgeIcon: "sparkles",
  },
  {
    id: "different-faces",
    src: "/images/Videos/fifth one.mp4",
    poster: "/images/ugc/ugc-cover-3.jpg",
    label: "Local Business",
    title: "Different Faces",
    badgeIcon: "video",
  },
];

const CARD_COUNT = HERO_VIDEOS.length;
const BASE_ANGULAR_SPEED = 0.34; // radians/sec (~18.5s full seamless orbit)

export function HeroSection() {
  const [activeVideo, setActiveVideo] = useState<HeroVideo | null>(null);
  const [openingPortfolio, setOpeningPortfolio] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const angleRef = useRef(0);
  const speedRef = useRef(BASE_ANGULAR_SPEED);
  const pausedRef = useRef(false);
  const hoveredRef = useRef<number | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    lastX: number;
    moved: boolean;
  }>({ active: false, startX: 0, lastX: 0, moved: false });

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

  useEffect(() => {
    hoveredRef.current = hoveredIndex;
  }, [hoveredIndex]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let lastTime = 0;

    const layoutCards = () => {
      const stageWidth = stage.clientWidth || 560;
      const isCompact = stageWidth < 460;
      const rx = Math.min(stageWidth * 0.34, isCompact ? 112 : 192);
      const ry = isCompact ? 16 : 26;
      const rz = isCompact ? 76 : 135;

      const angle = angleRef.current;

      for (let i = 0; i < CARD_COUNT; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        const theta = angle + (i / CARD_COUNT) * Math.PI * 2;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const depth = (cosT + 1) / 2; // 1 = front, 0 = back

        const isHovered = hoveredRef.current === i;
        const x = sinT * rx;
        const y = -cosT * ry;
        const z = cosT * rz;
        const rotateY = sinT * -26;
        const baseScale = (isCompact ? 0.62 : 0.64) + depth * 0.4;
        const scale = isHovered ? Math.max(baseScale + 0.06, 1.04) : baseScale;
        const opacity = isHovered ? 1 : 0.34 + depth * 0.66;
        const brightness = isHovered ? 1.06 : 0.56 + depth * 0.44;
        const zIndex = isHovered ? 200 : Math.round(depth * 100);

        card.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = `brightness(${brightness.toFixed(3)})`;
        card.style.zIndex = String(zIndex);
      }
    };

    const tick = (now: number) => {
      if (!lastTime) lastTime = now;
      const dt = Math.min(48, now - lastTime) / 1000;
      lastTime = now;

      const shouldPause =
        motionQuery.matches || pausedRef.current || dragRef.current.active || activeVideo !== null;
      const targetSpeed = shouldPause ? 0 : BASE_ANGULAR_SPEED;
      speedRef.current += (targetSpeed - speedRef.current) * Math.min(1, dt * 5.5);

      if (!motionQuery.matches) {
        angleRef.current = (angleRef.current + speedRef.current * dt) % (Math.PI * 2);
      }

      layoutCards();
      rafId = requestAnimationFrame(tick);
    };

    layoutCards();
    rafId = requestAnimationFrame(tick);

    const onResize = () => layoutCards();
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [activeVideo]);

  const handlePointerEnter = () => {
    pausedRef.current = true;
  };

  const handlePointerLeave = () => {
    pausedRef.current = false;
    setHoveredIndex(null);
  };

  const handleStagePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      moved: false,
    };
  };

  const handleStagePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const deltaX = e.clientX - dragRef.current.lastX;
    dragRef.current.lastX = e.clientX;
    if (Math.abs(e.clientX - dragRef.current.startX) > 6) {
      dragRef.current.moved = true;
    }
    angleRef.current = (angleRef.current + deltaX * 0.008) % (Math.PI * 2);
  };

  const handleStagePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleCardClick = (video: HeroVideo) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }
    setActiveVideo(video);
  };

  return (
    <section className="relative overflow-hidden bg-[#000000] pt-28 pb-20 lg:pt-36 lg:pb-28">
      {/* Cinematic studio hero background image */}
      <Image
        src="/images/hero-studio-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-80 contrast-[1.12] brightness-[1.08] saturate-[1.18]"
      />
      {/* Refined dark readability scrim + seamless bottom fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.44) 48%, rgba(22,4,4,0.22) 100%), linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.04) 46%, rgba(0,0,0,0.88) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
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

          {/* 3D Circular Orbit Carousel (5 Existing Video Cards) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="lg:col-span-6"
          >
            <div
              ref={stageRef}
              onPointerEnter={handlePointerEnter}
              onPointerLeave={handlePointerLeave}
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
              aria-label="3D Video Showcase Orbit Carousel"
              className="relative h-[430px] w-full touch-pan-y select-none sm:h-[490px] lg:h-[520px]"
              style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
            >
              {HERO_VIDEOS.map((video, index) => {
                const isHovered = hoveredIndex === index;
                return (
                  <button
                    key={video.id}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    type="button"
                    data-cursor="video"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onFocus={() => {
                      pausedRef.current = true;
                      setHoveredIndex(index);
                    }}
                    onBlur={() => {
                      pausedRef.current = false;
                      setHoveredIndex(null);
                    }}
                    onClick={() => handleCardClick(video)}
                    aria-label={`Play ${video.title} with sound`}
                    className={`group absolute left-1/2 top-1/2 aspect-[4/5] w-[195px] overflow-hidden rounded-2xl border bg-[#160505] text-left shadow-2xl transition-[border-color,box-shadow] duration-300 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5] sm:w-[235px] lg:w-[252px] ${
                      isHovered
                        ? "border-[#EEDEC5]/75 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_24px_rgba(238,222,197,0.16)]"
                        : "border-white/15"
                    }`}
                  >
                    <video
                      src={video.src}
                      poster={video.poster}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={video.title}
                      className="pointer-events-none h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/25 to-transparent" />

                    <div className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#000000]/78 px-2.5 py-1 backdrop-blur-md">
                      {video.badgeIcon === "sparkles" ? (
                        <Sparkles className="h-3 w-3 text-[#EEDEC5]" />
                      ) : (
                        <Video className="h-3 w-3 text-[#EEDEC5]" />
                      )}
                      <span className="font-mono text-[9px] uppercase tracking-wider text-white">
                        {video.label}
                      </span>
                    </div>

                    <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                      <p className="font-display text-sm font-bold leading-snug text-white sm:text-base">
                        {video.title}
                      </p>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#490404] text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#660909]">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                      </span>
                    </div>
                  </button>
                );
              })}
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
