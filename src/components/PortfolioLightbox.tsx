"use client";

import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
  src: string;
  alt: string;
  title: string;
  category: string;
  href: string;
}

interface PortfolioLightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

export function PortfolioLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  returnFocusRef,
}: PortfolioLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const handlePrev = useCallback(() => {
    if (activeIndex === null || items.length <= 1) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (activeIndex === null || items.length <= 1) return;
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  // Lock background scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [isOpen]);

  // Focus management: focus close button on open, restore trigger on close
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      const frame = window.requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      returnFocusRef?.current?.focus();
    }
  }, [isOpen, returnFocusRef]);

  // Keyboard navigation: Escape, ArrowLeft, ArrowRight, and Tab focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrev();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNext();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && currentItem && activeIndex !== null && (
        <motion.div
          key="portfolio-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-lightbox-title"
          aria-describedby="portfolio-lightbox-caption"
        >
          {/* Desktop side navigation arrows */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project image"
                className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#6A1616]/55 bg-[#0C0505]/90 p-3.5 text-[#EEDEC5] shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md transition duration-200 hover:scale-105 hover:border-[#EEDEC5]/55 hover:bg-[#490404] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5] md:inline-flex lg:left-7"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project image"
                className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#6A1616]/55 bg-[#0C0505]/90 p-3.5 text-[#EEDEC5] shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md transition duration-200 hover:scale-105 hover:border-[#EEDEC5]/55 hover:bg-[#490404] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5] md:inline-flex lg:right-7"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Main Luxury Black + Burgundy Modal */}
          <motion.div
            ref={dialogRef}
            key="portfolio-lightbox-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#6A1616]/50 bg-[#0A0505] text-white shadow-[0_36px_110px_rgba(0,0,0,0.95),0_0_90px_-24px_rgba(73,4,4,0.58)]"
          >
            {/* Subtle top burgundy ambient wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#490404]/28 to-transparent"
            />

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#EEDEC5]">
                    {currentItem.category}
                  </span>
                  <span className="text-[#6A1616]" aria-hidden="true">
                    •
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#CBBBA6]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
                  </span>
                </div>
                <h3
                  id="portfolio-lightbox-title"
                  className="mt-1 truncate font-display text-lg font-bold tracking-tight text-white sm:text-xl"
                >
                  {currentItem.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#6A1616]/55 bg-[#160505] text-[#EEDEC5] transition duration-200 hover:border-[#EEDEC5]/55 hover:bg-[#490404] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Stage — preserves exact natural aspect ratio without cropping */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(73,4,4,0.2)_0%,#050303_72%)] px-4 py-5 sm:px-8 sm:py-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentItem.src}-${activeIndex}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex max-h-[62vh] w-full items-center justify-center sm:max-h-[66vh]"
                >
                  <Image
                    src={currentItem.src}
                    alt={currentItem.alt}
                    width={1600}
                    height={1600}
                    sizes="(max-width: 768px) 92vw, 1024px"
                    priority
                    className="h-auto max-h-[62vh] w-auto max-w-full rounded-xl border border-white/10 bg-black object-contain shadow-[0_24px_65px_rgba(0,0,0,0.8)] sm:max-h-[66vh]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="relative z-10 flex flex-col gap-4 border-t border-white/10 bg-[#0D0606]/95 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <p
                id="portfolio-lightbox-caption"
                className="line-clamp-2 max-w-2xl text-xs leading-relaxed text-[#CBBBA6] sm:text-sm"
              >
                {currentItem.alt}
              </p>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                {/* Mobile / Compact Prev & Next */}
                {items.length > 1 && (
                  <div className="flex items-center gap-2 md:hidden">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous project image"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#6A1616]/55 bg-[#160505] text-[#EEDEC5] transition hover:bg-[#490404] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next project image"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#6A1616]/55 bg-[#160505] text-[#EEDEC5] transition hover:bg-[#490404] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {items.length > 1 && (
                  <div className="hidden items-center gap-1.5 lg:flex" aria-hidden="true">
                    {items.map((item, idx) => (
                      <button
                        key={`${item.src}-${idx}`}
                        type="button"
                        tabIndex={-1}
                        onClick={() => onChangeIndex(idx)}
                        aria-label={`Jump to image ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === activeIndex
                            ? "w-6 bg-[#EEDEC5]"
                            : "w-1.5 bg-[#6A1616]/80 hover:bg-[#EEDEC5]/60"
                        }`}
                      />
                    ))}
                  </div>
                )}

                <Link
                  href={currentItem.href}
                  onClick={onClose}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#6A1616]/70 bg-[#490404] px-4 py-2 text-xs font-semibold text-[#EEDEC5] transition hover:border-[#EEDEC5]/50 hover:bg-[#660909] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5]"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
