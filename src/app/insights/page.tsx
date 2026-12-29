"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/data/vcm";

export default function InsightsPage() {
  const [category, setCategory] = useState("All");
  const categories = ["All", "Research", "Consulting", "Education", "Promotional"];

  const filtered =
    category === "All" ? INSIGHTS : INSIGHTS.filter((a) => a.category === category);

  return (
    <>
      <section className="bg-[#101114] pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
            Insights &amp; Research
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
            Thinking that moves industries forward.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A5A5AD] sm:text-lg">
            Frameworks, playbooks, and teardowns from our growth, creative, and performance teams.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-[#FF693D] text-white"
                    : "border border-white/12 bg-[#191A1F] text-[#A5A5AD] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F5F2] py-20 text-[#171717]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#171717]/10 bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#191A1F]">
                  <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-[#5A5A62]">
                      <span className="text-[#FF693D]">{article.category}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                      <span>•</span>
                      <span>{article.publishedAt}</span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold leading-snug text-[#171717] group-hover:text-[#FF693D] transition-colors">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5A5A62]">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#171717]/10 pt-4">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] group-hover:text-[#FF693D]"
                    >
                      Read Article
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
