"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";
import { PortfolioLightbox, type LightboxItem } from "@/components/PortfolioLightbox";

export function CaseStudiesSection() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const { lightboxItems, imageIndexByKey } = useMemo(() => {
    const items: LightboxItem[] = [];
    const indexMap = new Map<string, number>();

    CASE_STUDIES.forEach((cs) => {
      if (cs.gallery && cs.gallery.length > 1) {
        cs.gallery.forEach((img, gIdx) => {
          const key = `${cs.slug}:${gIdx}`;
          indexMap.set(key, items.length);
          items.push({
            src: img.src,
            alt: img.alt,
            title: cs.client,
            category: cs.industry,
            href: `/case-studies/${cs.slug}`,
          });
        });
      } else {
        const key = `${cs.slug}:cover`;
        indexMap.set(key, items.length);
        items.push({
          src: cs.coverImage,
          alt: `${cs.client} — ${cs.industry}`,
          title: cs.client,
          category: cs.industry,
          href: `/case-studies/${cs.slug}`,
        });
      }
    });

    return { lightboxItems: items, imageIndexByKey: indexMap };
  }, []);

  const handleOpenImage = (key: string, trigger: HTMLButtonElement) => {
    const idx = imageIndexByKey.get(key);
    if (idx === undefined) return;
    lastTriggerRef.current = trigger;
    setActiveImageIndex(idx);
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

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {CASE_STUDIES.map((cs, i) => (
            <Reveal
              key={cs.slug}
              delay={(i % 2) * 0.08}
              className={`group overflow-hidden rounded-2xl border border-[#000000]/10 bg-[#EEDEC5] transition hover:border-[#490404]/50 ${
                i === 0 ? "md:col-span-2 grid md:grid-cols-12" : "flex flex-col"
              }`}
            >
              <div
                className={`relative overflow-hidden bg-[#160505] ${
                  i === 0 ? "md:col-span-6 min-h-[260px] md:min-h-[340px]" : "aspect-[16/10]"
                }`}
              >
                {cs.gallery && cs.gallery.length > 1 ? (
                  <div className="grid h-full w-full grid-cols-3 gap-2.5 p-3">
                    {cs.gallery.map((img, gIdx) => {
                      const key = `${cs.slug}:${gIdx}`;
                      return (
                        <button
                          key={img.src}
                          type="button"
                          data-cursor="project"
                          onClick={(event) => handleOpenImage(key, event.currentTarget)}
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
                      );
                    })}
                  </div>
                ) : (
                  <button
                    type="button"
                    data-cursor="project"
                    onClick={(event) => handleOpenImage(`${cs.slug}:cover`, event.currentTarget)}
                    aria-label={`Open full preview: ${cs.client} — ${cs.industry}`}
                    className="relative block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EEDEC5]"
                  >
                    <Image
                      src={cs.coverImage}
                      alt={`${cs.client} — ${cs.industry}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                )}
              </div>

              <div
                className={`flex flex-col justify-between p-7 sm:p-8 ${
                  i === 0 ? "md:col-span-6" : "flex-1"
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
          ))}
        </div>
      </div>

      <PortfolioLightbox
        items={lightboxItems}
        activeIndex={activeImageIndex}
        onClose={() => setActiveImageIndex(null)}
        onChangeIndex={setActiveImageIndex}
        returnFocusRef={lastTriggerRef}
      />
    </section>
  );
}
