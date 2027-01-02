"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";
import { PortfolioLightbox, type LightboxItem } from "@/components/PortfolioLightbox";

function getProjectLightboxItems(cs: CaseStudy): LightboxItem[] {
  if (cs.gallery && cs.gallery.length > 0) {
    return cs.gallery.map((img) => ({
      src: img.src,
      alt: img.alt,
      title: cs.client,
      category: cs.industry,
      href: `/case-studies/${cs.slug}`,
    }));
  }

  return [
    {
      src: cs.coverImage,
      alt: `${cs.client} — ${cs.industry}`,
      title: cs.client,
      category: cs.industry,
      href: `/case-studies/${cs.slug}`,
    },
  ];
}

export function CaseStudiesSection() {
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleOpenProjectImage = (
    cs: CaseStudy,
    imageIndex: number,
    trigger: HTMLButtonElement
  ) => {
    lastTriggerRef.current = trigger;
    setLightboxState({
      items: getProjectLightboxItems(cs),
      index: imageIndex,
    });
  };

  return (
    <section id="case-studies" className="bg-white py-20 text-[#000000] lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
              05 — Selected Work / Case Studies
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Featured Work.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-[#000000]/15 px-6 py-3 text-sm font-semibold text-[#000000] transition hover:border-[#490404] hover:text-[#490404]"
            >
              All Case Studies
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8">
          {CASE_STUDIES.map((cs, i) => {
            const isReversed = i % 2 === 1;
            return (
            <Reveal
              key={cs.slug}
              delay={0.05}
              className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#000000]/10 bg-[#EEDEC5] transition hover:border-[#490404]/50 md:grid-cols-12"
            >
              <div
                className={`relative min-h-[260px] overflow-hidden bg-[#160505] md:col-span-6 md:min-h-[340px] ${
                  isReversed ? "md:order-2" : "md:order-1"
                }`}
              >
                {cs.gallery && cs.gallery.length > 1 ? (
                  <div className="grid h-full w-full grid-cols-3 gap-2.5 p-3">
                    {cs.gallery.map((img, gIdx) => (
                      <button
                        key={img.src}
                        type="button"
                        data-cursor="project"
                        onClick={(event) => handleOpenProjectImage(cs, gIdx, event.currentTarget)}
                        aria-label={`Open full preview: ${img.alt}`}
                        className="relative aspect-[4/5] w-full cursor-zoom-in self-center overflow-hidden rounded-lg border border-white/10 bg-[#000000] transition hover:border-[#EEDEC5]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5]"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          className="object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-full min-h-[260px] w-full items-center justify-center p-3 md:min-h-[340px]">
                    <button
                      type="button"
                      data-cursor="project"
                      onClick={(event) => handleOpenProjectImage(cs, 0, event.currentTarget)}
                      aria-label={`Open full preview: ${cs.client} — ${cs.industry}`}
                      className="relative h-[280px] w-full cursor-zoom-in overflow-hidden rounded-lg border border-white/10 bg-[#000000] transition hover:border-[#EEDEC5]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5] md:h-[316px]"
                    >
                      <Image
                        src={cs.coverImage}
                        alt={`${cs.client} — ${cs.industry}`}
                        fill
                        className="object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  </div>
                )}
              </div>

              <div
                className={`flex flex-col justify-between p-7 sm:p-8 md:col-span-6 ${
                  isReversed ? "md:order-1" : "md:order-2"
                }`}
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#490404]">
                    {cs.industry}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#000000]">
                    {cs.client}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#492826]">{cs.summary}</p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#000000]/10">
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#000000] group-hover:text-[#490404] transition-colors"
                  >
                    View Case Study
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
            );
          })}
        </div>
      </div>

      <PortfolioLightbox
        items={lightboxState?.items ?? []}
        activeIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(index) =>
          setLightboxState((prev) => (prev ? { ...prev, index } : prev))
        }
        returnFocusRef={lastTriggerRef}
      />
    </section>
  );
}
