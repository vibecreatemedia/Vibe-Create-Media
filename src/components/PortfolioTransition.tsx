"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

interface PortfolioTransitionProps {
  open: boolean;
  url: string;
  onCancel: () => void;
}

const TRANSITION_DURATION_MS = 2500;

export function PortfolioTransition({
  open,
  url,
  onCancel,
}: PortfolioTransitionProps) {
  const router = useRouter();
  const timerRef = useRef<number | null>(null);
  const isInternal = url.startsWith("/");

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const navigate = () => {
      if (isInternal) {
        router.push(url);
      } else {
        window.location.assign(url);
      }
    };

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      navigate();
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }

    timerRef.current = window.setTimeout(navigate, TRANSITION_DURATION_MS);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (timerRef.current) window.clearTimeout(timerRef.current);
        onCancel();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [open, url, isInternal, router, onCancel]);

  const handleCancel = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    onCancel();
  };

  const hostname = isInternal
    ? "vcm-portfolio-fawn.vercel.app"
    : url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="vcm-portfolio-transition"
          role="dialog"
          aria-modal="true"
          aria-label="Opening Vibe Create Media Portfolio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[#000000] px-6 text-white"
        >
          {/* Ambient golden & deep wine illumination */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: [0, 0.65, 0.45], scale: [0.65, 1.15, 1.05] }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-[58vw] max-h-[580px] w-[58vw] max-w-[580px] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255,234,41,0.22) 0%, rgba(73,4,4,0.42) 48%, rgba(0,0,0,0) 76%)",
            }}
          />

          {/* Top & bottom subtle cinematic letterbox hairlines */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-x-0 top-10 h-px origin-center"
            style={{
              background:
                "linear-gradient(90deg, rgba(238,222,197,0) 0%, rgba(255,234,41,0.35) 50%, rgba(238,222,197,0) 100%)",
            }}
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-x-0 bottom-10 h-px origin-center"
            style={{
              background:
                "linear-gradient(90deg, rgba(238,222,197,0) 0%, rgba(255,234,41,0.35) 50%, rgba(238,222,197,0) 100%)",
            }}
          />

          {/* Leading horizontal golden sweep */}
          <motion.div
            aria-hidden="true"
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: "100%", opacity: [0, 0.9, 0] }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,234,41,0) 0%, #FFEA29 50%, rgba(255,234,41,0) 100%)",
              boxShadow: "0 0 22px 3px rgba(255,234,41,0.45)",
            }}
          />

          {/* Cancel button */}
          <button
            type="button"
            onClick={handleCancel}
            aria-label="Cancel and stay on page"
            className="absolute right-6 top-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-[11px] uppercase tracking-widest text-[#EEDEC5] transition hover:border-[#FFEA29] hover:text-[#FFEA29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFEA29]"
          >
            <X className="h-3.5 w-3.5" />
            Cancel
          </button>

          {/* Center cinematic card */}
          <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
            {/* Glowing lightbulb emblem + subtle rotating ring */}
            <motion.div
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-24 w-24 items-center justify-center"
            >
              <motion.span
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-0 rounded-full border border-[#FFEA29]/35 border-t-[#FFEA29]"
              />
              <motion.span
                aria-hidden="true"
                animate={{ rotate: -360 }}
                transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-2 rounded-full border border-[#EEDEC5]/20 border-b-[#490404]"
              />
              <div
                className="relative h-12 w-12"
                style={{
                  filter: "drop-shadow(0 0 18px rgba(255,234,41,0.55))",
                }}
              >
                <Image
                  src="/images/logo-bulb-only.png"
                  alt="Vibe Create Media"
                  fill
                  priority
                  sizes="48px"
                  className="object-contain"
                />
              </div>
            </motion.div>

            {/* Staggered editorial copy */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-8 font-mono text-[11px] uppercase tracking-[0.32em] text-[#FFEA29]"
            >
              Entering Portfolio
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Selected Work &amp;{" "}
              <span className="text-[#EEDEC5]">Creative Archive</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.55 }}
              className="mt-3 font-mono text-xs tracking-wider text-[#CBBBA6]"
            >
              {hostname}
            </motion.p>

            {/* Smooth golden loading bar */}
            <div className="mt-9 h-[2px] w-full max-w-xs overflow-hidden rounded-full bg-white/12">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: TRANSITION_DURATION_MS / 1000 - 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full origin-left rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #490404 0%, #EEDEC5 40%, #FFEA29 100%)",
                  boxShadow: "0 0 12px rgba(255,234,41,0.7)",
                }}
              />
            </div>

            {/* Instant open fallback */}
            <motion.a
              href={url}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[#EEDEC5]/80 transition hover:text-[#FFEA29]"
            >
              Open Now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
