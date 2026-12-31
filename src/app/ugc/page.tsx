"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { UGC_CATEGORIES, UGC_ITEMS, UgcItem } from "@/data/vcm";

export default function UgcPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeVideo, setActiveVideo] = useState<UgcItem | null>(null);

  const filterTabs = ["All", ...UGC_ITEMS.map((u) => u.category)];
  const visibleItems =
    selectedCategory === "All"
      ? UGC_ITEMS
      : UGC_ITEMS.filter((u) => u.category === selectedCategory);

  return (
    <>
      <section className="bg-[#000000] pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
            UGC Video Lab
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
            Scroll-stopping UGC that sells without looking like an ad.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBBBA6] sm:text-lg">
            UGC videos outperform traditional ads by up to 4x. We handle strategy, creator
            sourcing, scripting, production, editing, and A/B hook variations.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {UGC_CATEGORIES.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-white/12 bg-[#160505] px-3.5 py-1.5 text-xs text-[#EEDEC5]"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#160505] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="flex flex-wrap gap-2">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedCategory(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCategory === tab
                      ? "bg-[#490404] text-white"
                      : "border border-white/12 bg-[#000000] text-[#CBBBA6] hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <Link
              href={`/contact?service=${encodeURIComponent("UGC Video Creation")}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#490404] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#660909]"
            >
              Book a UGC Strategy Call
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#000000]"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(item)}
                  className="relative aspect-[9/14] w-full overflow-hidden text-left"
                  aria-label={`Play ${item.title}`}
                >
                  <Image
                    src={item.coverImage}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#490404] text-white shadow-lg transition-transform group-hover:scale-110">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block rounded-full bg-white/15 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                      {item.category}
                    </span>
                    <h2 className="mt-2 font-display text-lg font-bold text-white">
                      {item.title}
                    </h2>
                  </div>
                </button>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-xs leading-relaxed text-[#CBBBA6]">{item.description}</p>
                  <Link
                    href={`/contact?service=${encodeURIComponent("UGC Video Creation")}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EEDEC5] hover:underline"
                  >
                    Request Sample
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#160505] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#EEDEC5]">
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
    </>
  );
}
