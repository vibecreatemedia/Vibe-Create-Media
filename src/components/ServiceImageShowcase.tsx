"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Maximize2, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface ServiceImageShowcaseProps {
  src: string;
  alt: string;
  eyebrow: string;
  heading: string;
  description: string;
  badgeLabel: string;
  ctaLabel: string;
  aspectClass?: string;
}

export function ServiceImageShowcase({
  src,
  alt,
  eyebrow,
  heading,
  description,
  badgeLabel,
  ctaLabel,
  aspectClass = "aspect-[3/2]",
}: ServiceImageShowcaseProps) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded]);

  return (
    <section className="border-y border-white/10 bg-[#160505] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#CBBBA6]">
              {description}
            </p>
          </div>
          <a
            href="#service-inquiry"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#490404] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#660909] lg:self-end"
          >
            {ctaLabel}
            <ArrowDownRight className="h-4 w-4" />
          </a>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#000000] p-3 shadow-2xl sm:p-5">
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#490404]" />
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#EEDEC5]">
                  {badgeLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#EEDEC5] transition hover:border-[#EEDEC5]/75 hover:text-white"
              >
                <Maximize2 className="h-3 w-3 text-[#EEDEC5]" />
                View Full Size
              </button>
            </div>

            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label={`Expand ${badgeLabel}`}
              className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5]"
            >
              <div className={`relative ${aspectClass} w-full`}>
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </div>
            </button>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={badgeLabel}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setExpanded(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[#160505] p-3 shadow-2xl sm:p-4"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
                  {badgeLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="Close full size image"
                  className="rounded-lg border border-white/15 p-2 text-white transition hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className={`relative ${aspectClass} max-h-[82vh] w-full overflow-hidden rounded-xl bg-white`}>
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
