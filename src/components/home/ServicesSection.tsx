import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/vcm";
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

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.slug}
              delay={(i % 3) * 0.06}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#160505] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#EEDEC5]/45 hover:shadow-[0_24px_60px_-20px_rgba(73,4,4,0.72),0_0_0_1px_rgba(238,222,197,0.12)]"
            >
              {/* Ambient burgundy hover glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_20%,rgba(122,18,18,0.34),transparent_72%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative z-10 flex flex-1 flex-col">
                {/* 3D Illustration Stage */}
                {service.cardImage && (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#120404]">
                    <div
                      className="service-card-float relative h-full w-full"
                      style={{ animationDelay: `${(i % 3) * -1.8}s` }}
                    >
                      <Image
                        src={service.cardImage}
                        alt={service.cardImageAlt ?? `${service.title} 3D illustration`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    </div>
                    {/* Soft seam fade into card body */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#160505] via-[#160505]/45 to-transparent"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col px-7 pb-6 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-wider text-[#EEDEC5]">
                      {service.number}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#CBBBA6] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EEDEC5]" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#CBBBA6]">
                    {service.shortDesc}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4 text-xs text-[#EEDEC5]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-[#6E1212]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative z-10 mt-auto flex items-center justify-between border-t border-white/10 px-7 py-4">
                <span className="line-clamp-1 font-mono text-[11px] text-[#CBBBA6]">
                  {service.timeline}
                </span>
                <Link
                  href={`/services/${service.slug}`}
                  className="ml-3 inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#EEDEC5] transition-colors hover:text-white"
                >
                  <span>Explore</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
