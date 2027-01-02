import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ADDITIONAL_CAPABILITIES, SERVICES } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";

export function ServicesSection() {
  return (
    <section id="services" className="bg-[#000000] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
              03 — What We Build
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Services that move the needle.
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#CBBBA6]">
              Every service is designed with one outcome in mind: growth. Not vanity metrics. Not
              recycled playbooks. Just results.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#EEDEC5]/75 hover:text-[#EEDEC5]"
            >
              All Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.slug}
              delay={(i % 3) * 0.06}
              className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-[#160505] p-7 transition-colors hover:border-[#EEDEC5]/50"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#EEDEC5]">{service.number}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#CBBBA6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EEDEC5]" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBBBA6]">
                  {service.shortDesc}
                </p>
                <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4 text-xs text-[#EEDEC5]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#490404]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-[11px] font-mono text-[#CBBBA6] line-clamp-1">
                  {service.timeline}
                </span>
                <Link
                  href={`/services/${service.slug}`}
                  className="shrink-0 text-xs font-semibold text-[#EEDEC5] hover:underline ml-3"
                >
                  Explore →
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 rounded-2xl border border-white/12 bg-[#160505] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
                Specialized Growth Tools &amp; Local Dominance
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                SEO, VibeQR, WhatsApp Automation &amp; Google Business Profile
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:flex-1 lg:max-w-3xl">
              {ADDITIONAL_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-xl border border-white/10 bg-[#000000] p-4"
                >
                  <span className="inline-block rounded-full bg-[#490404]/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#EEDEC5]">
                    {cap.badge}
                  </span>
                  <p className="mt-2 font-display text-sm font-semibold text-white">
                    {cap.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
