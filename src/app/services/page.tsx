import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ADDITIONAL_CAPABILITIES, SERVICES } from "@/data/vcm";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Performance marketing, branding, UGC video creation, content marketing, social media, web development, business development, video production, and Meta Ads creatives.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-[#101114] pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
            Our Services
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
            Services that move the needle.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A5A5AD] sm:text-lg">
            Every service is built around one metric: measurable business growth. Explore each
            discipline to see deliverables, timelines, and how we execute.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F5F2] py-20 text-[#171717]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#171717]/10 bg-white p-7 transition hover:border-[#FF693D]/60"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#FF693D]">
                    {service.number}
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold text-[#171717]">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A5A62]">
                    {service.fullDesc}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-[#171717]/10 pt-4 text-xs text-[#171717]">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF693D]" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#171717]/10 pt-4">
                  <span className="font-mono text-[11px] text-[#5A5A62] line-clamp-1">
                    {service.timeline}
                  </span>
                  <Link
                    href={`/services/${service.slug}`}
                    className="ml-3 inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#FF693D] hover:underline"
                  >
                    Explore
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-[#101114] p-8 text-white sm:p-10">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
              Additional Capabilities &amp; Automation
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
              Specialized tools &amp; local growth infrastructure
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ADDITIONAL_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-xl border border-white/12 bg-[#191A1F] p-5"
                >
                  <span className="inline-block rounded-full bg-[#FF693D]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#FF693D]">
                    {cap.badge}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold text-white">{cap.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A5A5AD]">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
