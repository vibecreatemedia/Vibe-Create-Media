"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { UGC_CATEGORIES, UGC_ITEMS, UgcItem } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";

export function UgcLabSection() {
  const [activeVideo, setActiveVideo] = useState<UgcItem | null>(null);

  return (
    <section id="ugc" className="bg-[#101114] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
              06 — UGC Video Lab
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Content that sells without looking like an ad.
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#A5A5AD]">
              UGC videos outperform traditional ads by up to 4x. Preview our production formats or
              request custom samples for your brand.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3">
            <Link
              href="/ugc"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF693D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#FF7E57]"
            >
              Explore UGC Portfolio
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {UGC_CATEGORIES.map((cat) => (
            <span
              key={cat}
              className="rounded-full border border-white/12 bg-[#191A1F] px-3.5 py-1.5 text-xs font-medium text-[#D4D4DC]"
            >
              {cat}
            </span>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {UGC_ITEMS.map((item, i) => (
            <Reveal
              key={item.id}
              delay={i * 0.07}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#191A1F]"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(item)}
                className="relative aspect-[9/14] w-full overflow-hidden bg-[#101114] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF693D]"
                aria-label={`Play ${item.title} preview`}
              >
                <Image
                  src={item.coverImage}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/90 via-[#101114]/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF693D] text-white shadow-lg transition-transform group-hover:scale-110">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block rounded-full bg-white/15 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <p className="text-xs leading-relaxed text-[#A5A5AD]">{item.description}</p>
                <Link
                  href={`/contact?service=${encodeURIComponent("UGC Video Creation")}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF693D] hover:underline"
                >
                  Request Sample
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#191A1F] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF693D]">
                  {activeVideo.category}
                </p>
                <h3 className="font-display text-lg font-bold text-white">{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video preview"
                className="rounded-lg border border-white/15 p-2 text-white hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <video
              src={activeVideo.videoSrc}
              controls
              autoPlay
              playsInline
              className="aspect-[9/16] w-full rounded-xl bg-black object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}
