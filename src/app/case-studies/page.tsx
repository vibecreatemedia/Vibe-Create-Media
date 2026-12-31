import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/vcm";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore verified client engagements across immigration, travel & hospitality, fintech, and media.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-[#000000] pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
            Selected Work
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
            Client work built for commercial momentum.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBBBA6] sm:text-lg">
            Every engagement pairs strategic positioning with disciplined execution. Explore how we
            partnered with brands across industries.
          </p>
        </div>
      </section>

      <section className="bg-[#EEDEC5] py-20 text-[#000000]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#000000]/10 bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#160505]">
                  {cs.gallery && cs.gallery.length > 1 ? (
                    <div className="grid h-full w-full grid-cols-3 gap-2.5 p-3">
                      {cs.gallery.map((img) => (
                        <div
                          key={img.src}
                          className="relative h-full w-full overflow-hidden rounded-lg border border-white/10 bg-[#000000]"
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
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-[#490404]">
                      {cs.industry}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#000000]">
                      {cs.client}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#492826]">{cs.summary}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {cs.deliverables.map((d) => (
                        <span
                          key={d}
                          className="rounded-full bg-[#EEDEC5] px-3 py-1 text-xs font-medium text-[#000000]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-7 border-t border-[#000000]/10 pt-4">
                    <Link
                      href={`/case-studies/${cs.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#000000] group-hover:text-[#490404]"
                    >
                      View Case Study
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
