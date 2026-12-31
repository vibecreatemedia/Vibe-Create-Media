"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_KEY = "vcm_intro_seen";
const FORCE_KEY = "vcm_intro_force";
const TAGLINE_ITEMS = ["CREATIVES", "ADS", "SOCIAL MEDIA", "MARKETING"];

// Fixed deterministic positions for restrained golden particles (no hydration mismatch)
const GOLDEN_PARTICLES = [
  { id: 1, x: "14%", y: "48%", size: 4, delay: 0.08, dx: 44, dy: -22 },
  { id: 2, x: "24%", y: "52%", size: 3, delay: 0.14, dx: 52, dy: 18 },
  { id: 3, x: "31%", y: "46%", size: 5, delay: 0.19, dx: 36, dy: -28 },
  { id: 4, x: "39%", y: "51%", size: 3, delay: 0.25, dx: 48, dy: 24 },
  { id: 5, x: "45%", y: "45%", size: 4, delay: 0.3, dx: 28, dy: -32 },
  { id: 6, x: "52%", y: "41%", size: 5, delay: 0.36, dx: 34, dy: -24 },
  { id: 7, x: "56%", y: "34%", size: 3, delay: 0.42, dx: 24, dy: -26 },
  { id: 8, x: "61%", y: "28%", size: 4, delay: 0.56, dx: 28, dy: -30 },
  { id: 9, x: "54%", y: "22%", size: 3, delay: 0.68, dx: -26, dy: -22 },
  { id: 10, x: "63%", y: "19%", size: 4, delay: 0.74, dx: 30, dy: -16 },
  { id: 11, x: "48%", y: "27%", size: 3, delay: 0.8, dx: -22, dy: 16 },
  { id: 12, x: "66%", y: "26%", size: 3, delay: 0.86, dx: 24, dy: 20 },
  { id: 13, x: "34%", y: "38%", size: 2.5, delay: 0.22, dx: 40, dy: -16 },
  { id: 14, x: "20%", y: "44%", size: 2.5, delay: 0.12, dx: 46, dy: -12 },
];

// Sequential bulb illumination rays matching the integrated lightbulb halo
const BULB_RAYS = [
  { angle: -65, delay: 0.72 },
  { angle: -40, delay: 0.79 },
  { angle: -15, delay: 0.86 },
  { angle: 12, delay: 0.93 },
  { angle: 36, delay: 1.0 },
  { angle: 58, delay: 1.07 },
];

export function IntroAnimation() {
  const [phase, setPhase] = useState<"idle" | "playing" | "exiting" | "done">("idle");
  const timersRef = useRef<number[]>([]);

  const finishIntro = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    setPhase("done");
  }, []);

  const skipIntro = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setPhase("exiting");
    const exitTimer = window.setTimeout(() => setPhase("done"), 420);
    timersRef.current.push(exitTimer);
  }, []);

  useEffect(() => {
    // Detect strong/hard refresh shortcuts (Ctrl+Shift+R, Cmd/Win+Shift+R, Ctrl+F5, Shift+F5)
    // and arm a one-time replay before the browser reloads the page.
    const onHardRefreshKey = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const isHardReload =
        (key === "r" && e.shiftKey && (e.ctrlKey || e.metaKey)) ||
        (e.key === "F5" && (e.ctrlKey || e.shiftKey));

      if (isHardReload) {
        try {
          window.sessionStorage.setItem(FORCE_KEY, "1");
          window.sessionStorage.removeItem(SESSION_KEY);
        } catch {
          // Ignore storage access errors in restricted browsing modes
        }
      }
    };

    window.addEventListener("keydown", onHardRefreshKey, { capture: true });

    const startFrame = window.requestAnimationFrame(() => {
      let alreadySeen = false;
      let forceReplay = false;
      try {
        forceReplay = window.sessionStorage.getItem(FORCE_KEY) === "1";
        if (forceReplay) {
          window.sessionStorage.removeItem(FORCE_KEY);
        }
        alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {
        alreadySeen = false;
        forceReplay = false;
      }

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if ((!forceReplay && alreadySeen) || prefersReducedMotion) {
        setPhase("done");
        return;
      }

      setPhase("playing");

      // Scene 5 starts cinematic wipe at 2.7s and completes at 3.25s
      const tExit = window.setTimeout(() => setPhase("exiting"), 2700);
      const tDone = window.setTimeout(finishIntro, 3300);
      timersRef.current.push(tExit, tDone);
    });

    return () => {
      window.removeEventListener("keydown", onHardRefreshKey, { capture: true });
      window.cancelAnimationFrame(startFrame);
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [finishIntro]);

  useEffect(() => {
    if (phase !== "playing" && phase !== "exiting") return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") skipIntro();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase, skipIntro]);

  if (phase === "idle" || phase === "done") return null;

  return (
    <AnimatePresence>
      <div
        key="vcm-intro-wrapper"
        className={`fixed inset-0 z-[10000] ${phase === "exiting" ? "pointer-events-none" : "pointer-events-auto"}`}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Vibe Create Media Opening Animation"
          initial={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          animate={
            phase === "exiting"
              ? { clipPath: "inset(0% 0% 0% 100%)", opacity: 1 }
              : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
          }
          transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 flex items-center justify-center overflow-hidden bg-[#000000] text-white"
        >
        {/* Subtle warm golden ambient illumination (pure black + yellow only) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 0.35, 0.22, 0.16], scale: [0.6, 1.12, 1.04, 1.08] }}
          transition={{ duration: 2.2, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute h-[62vw] max-h-[640px] w-[62vw] max-w-[640px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,234,41,0.22) 0%, rgba(245,183,0,0.08) 38%, rgba(0,0,0,0) 72%)",
          }}
        />

        {/* Scene 1 — Horizontal golden energy streak entering from the left (0–0.6s) */}
        <motion.div
          aria-hidden="true"
          initial={{ x: "-115%", opacity: 0 }}
          animate={{ x: ["-115%", "2%", "18%"], opacity: [0, 1, 0] }}
          transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1], times: [0, 0.72, 1] }}
          className="pointer-events-none absolute left-0 top-1/2 h-[3px] w-[68vw] -translate-y-1/2"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,234,41,0) 0%, rgba(245,183,0,0.55) 42%, #FFEA29 88%, #FFFFFF 100%)",
            boxShadow: "0 0 24px 4px rgba(255, 234, 41, 0.55)",
          }}
        >
          <div
            className="absolute inset-x-0 -top-6 h-12 blur-2xl"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,234,41,0) 0%, rgba(255,214,10,0.35) 65%, rgba(255,234,41,0.75) 100%)",
            }}
          />
        </motion.div>

        {/* Restrained flowing golden particles along the energy wake */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {GOLDEN_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
              animate={{
                opacity: [0, 0.9, 0],
                x: [0, p.dx],
                y: [0, p.dy],
                scale: [0.4, 1.15, 0.2],
              }}
              transition={{
                duration: 0.95,
                delay: p.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute rounded-full"
              style={{
                left: p.x,
                top: p.y,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: "#FFEA29",
                boxShadow: "0 0 10px 2px rgba(255, 234, 41, 0.65)",
              }}
            />
          ))}
        </div>

        {/* Center stage: exact original logo + bulb ignition + tagline */}
        <div className="relative z-10 flex w-full max-w-3xl flex-col items-center px-6">
          {/* Exact logo coordinate stage (aspect 601 / 417) */}
          <div className="relative w-full max-w-[290px] sm:max-w-[400px] md:max-w-[470px] aspect-[601/417]">
            {/* Scene 2 — Controlled warm golden bloom behind the exact lightbulb coordinate */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{ opacity: [0, 0.95, 0.48, 0.35], scale: [0.2, 1.35, 1.05, 1.1] }}
              transition={{ duration: 1.55, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: "57.57%",
                top: "20.5%",
                width: "46%",
                height: "66%",
                background:
                  "radial-gradient(circle, rgba(255,234,41,0.58) 0%, rgba(245,183,0,0.22) 40%, rgba(0,0,0,0) 72%)",
                filter: "blur(12px)",
              }}
            />

            {/* Scene 2 — Sequential light rays igniting around the lightbulb */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: "57.57%", top: "20.5%", width: "26%", height: "38%" }}
            >
              {BULB_RAYS.map((ray) => (
                <motion.span
                  key={ray.angle}
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: [0, 0.85, 0], scaleY: [0, 1, 0.65] }}
                  transition={{ duration: 0.42, delay: ray.delay, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1/2 top-1/2 h-14 w-[2px] origin-bottom rounded-full sm:h-20"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(255,234,41,0.9), rgba(255,234,41,0))",
                    transform: `translate(-50%, -100%) rotate(${ray.angle}deg) translateY(-28px)`,
                  }}
                />
              ))}
            </div>

            {/* Scene 2 — Exact extracted lightbulb sprite lighting up before full logo mask reveal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.62 }}
              animate={{
                opacity: [0, 1, 1, 0],
                scale: [0.62, 1.06, 1, 1],
              }}
              transition={{
                duration: 0.85,
                delay: 0.56,
                times: [0, 0.32, 0.72, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none absolute"
              style={{
                left: "44.92%",
                top: "0%",
                width: "25.62%",
                height: "41.49%",
                filter: "drop-shadow(0 0 18px rgba(255, 234, 41, 0.6))",
              }}
            >
              <Image
                src="/images/logo-bulb-only.png"
                alt=""
                fill
                priority
                sizes="160px"
                className="object-contain"
              />
            </motion.div>

            {/* Scene 3 — Complete original Vibe Create Media logo revealed via horizontal mask */}
            <motion.div
              initial={{ clipPath: "inset(0% 100% 0% 0%)", opacity: 0.92 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              transition={{ duration: 0.78, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src="/images/logo-intro-white.png"
                alt="Vibe Create Media"
                fill
                priority
                sizes="(max-width: 640px) 290px, (max-width: 768px) 400px, 470px"
                className="object-contain"
              />

              {/* Subtle golden shimmer sweep passing across the complete logo */}
              <motion.div
                aria-hidden="true"
                initial={{ x: "-120%", opacity: 0 }}
                animate={{ x: "140%", opacity: [0, 0.65, 0] }}
                transition={{ duration: 0.85, delay: 1.38, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-y-0 w-1/2 skew-x-[-20deg] mix-blend-screen"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255,234,41,0) 0%, rgba(255,234,41,0.42) 50%, rgba(255,234,41,0) 100%)",
                }}
              />
            </motion.div>
          </div>

          {/* Scene 4 — Staggered tagline + golden underline (2.2–2.7s) */}
          <div className="mt-8 flex flex-col items-center sm:mt-10">
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-[11px] font-medium tracking-[0.22em] text-white sm:gap-x-3.5 sm:text-xs md:text-sm">
              {TAGLINE_ITEMS.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-x-2.5 sm:gap-x-3.5">
                  <motion.span
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.34,
                      delay: 2.02 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {item}
                  </motion.span>
                  {idx < TAGLINE_ITEMS.length - 1 && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ opacity: 0, scaleY: 0 }}
                      animate={{ opacity: 0.9, scaleY: 1 }}
                      transition={{
                        duration: 0.28,
                        delay: 2.08 + idx * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="text-[#FFEA29]"
                    >
                      |
                    </motion.span>
                  )}
                </span>
              ))}
            </div>

            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.48, delay: 2.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 block h-[1px] w-full max-w-[360px] origin-center"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,234,41,0) 0%, #FFEA29 50%, rgba(255,234,41,0) 100%)",
              }}
            />
          </div>
        </div>

        {/* Accessible Skip Intro control */}
        <button
          type="button"
          onClick={skipIntro}
          className="absolute right-5 top-5 z-20 rounded-full border border-white/20 bg-black/70 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-white/85 backdrop-blur-sm transition hover:border-[#FFEA29] hover:text-[#FFEA29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFEA29] sm:right-8 sm:top-7"
        >
          Skip Intro →
        </button>
      </motion.div>

      {/* Scene 5 — Unclipped golden energy wipe edge leading the homepage reveal */}
      {phase === "exiting" && (
        <motion.div
          aria-hidden="true"
          initial={{ x: "-4px", opacity: 1 }}
          animate={{ x: "100vw", opacity: [1, 1, 0.8] }}
          transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
          className="pointer-events-none fixed inset-y-0 left-0 z-[10001] w-[3px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,234,41,0.18) 0%, #FFEA29 45%, #FFFFFF 50%, #FFEA29 55%, rgba(255,234,41,0.18) 100%)",
            boxShadow: "0 0 38px 10px rgba(255, 234, 41, 0.65)",
          }}
        />
      )}
      </div>
    </AnimatePresence>
  );
}
