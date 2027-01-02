import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";

export function InsightsSection() {
  const [featured, ...rest] = INSIGHTS;

  return (
    <section id="insights" className="bg-[#160505] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
              10 — Insights &amp; Research
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Thinking that moves industries forward.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#EEDEC5]/75 hover:text-[#EEDEC5]"
            >
              View All Insights
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-white/12 bg-[#000000] lg:grid-cols-12">
          <div className="relative min-h-[260px] lg:col-span-5">
            <Image
              src={featured.coverImage}
              alt={featured.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-between p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#EEDEC5]">
                <span>{featured.category}</span>
                <span className="text-white/25">•</span>
                <span className="text-[#CBBBA6]">{featured.readTime} read</span>
                <span className="text-white/25">•</span>
                <span className="text-[#CBBBA6]">{featured.publishedAt}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#CBBBA6]">{featured.excerpt}</p>
            </div>
            <div className="mt-6">
              <Link
                href={`/insights/${featured.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#EEDEC5] hover:underline"
              >
                Read Insight
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {rest.slice(0, 3).map((article, i) => (
            <Reveal
              key={article.slug}
              delay={i * 0.06}
              className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-[#000000] p-6 transition hover:border-[#EEDEC5]/50"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#CBBBA6]">
                  <span className="text-[#EEDEC5]">{article.category}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white group-hover:text-[#EEDEC5] transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#CBBBA6]">{article.excerpt}</p>
              </div>
              <Link
                href={`/insights/${article.slug}`}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EEDEC5] hover:underline"
              >
                Read More
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
