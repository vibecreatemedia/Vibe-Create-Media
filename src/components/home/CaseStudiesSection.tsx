import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="bg-white py-20 text-[#171717] lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
              05 — Selected Work / Case Studies
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Featured client work.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 px-6 py-3 text-sm font-semibold text-[#171717] transition hover:border-[#FF693D] hover:text-[#FF693D]"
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
              className={`group overflow-hidden rounded-2xl border border-[#171717]/10 bg-[#F6F5F2] transition hover:border-[#FF693D]/50 ${
                i === 0 ? "md:col-span-2 grid md:grid-cols-12" : "flex flex-col"
              }`}
            >
              <div
                className={`relative overflow-hidden bg-[#191A1F] ${
                  i === 0 ? "md:col-span-6 min-h-[260px] md:min-h-[340px]" : "aspect-[16/10]"
                }`}
              >
                {cs.gallery && cs.gallery.length > 1 ? (
                  <div className="grid h-full w-full grid-cols-3 gap-2.5 p-3">
                    {cs.gallery.map((img) => (
                      <div
                        key={img.src}
                        className="relative aspect-[4/5] w-full self-center overflow-hidden rounded-lg border border-white/10 bg-[#101114]"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          className="object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <Image
                    src={cs.coverImage}
                    alt={`${cs.client} — ${cs.industry}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>

              <div
                className={`flex flex-col justify-between p-7 sm:p-8 ${
                  i === 0 ? "md:col-span-6" : "flex-1"
                }`}
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
                    {cs.industry}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#171717]">
                    {cs.client}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A5A62]">{cs.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cs.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-[#171717]/10 bg-white px-3 py-1 text-xs font-medium text-[#171717]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-[#171717]/10">
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] group-hover:text-[#FF693D] transition-colors"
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
    </section>
  );
}
