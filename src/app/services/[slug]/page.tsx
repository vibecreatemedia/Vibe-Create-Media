import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, MapPin, Mic } from "lucide-react";
import { SERVICES } from "@/data/vcm";
import { ContactForm } from "@/components/ContactForm";
import { ServiceVideoShowcase } from "@/components/ServiceVideoShowcase";
import { ServiceImageShowcase } from "@/components/ServiceImageShowcase";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="bg-[#000000] pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#CBBBA6] hover:text-[#EEDEC5]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
                Service {service.number}
              </span>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-6xl">
                {service.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#CBBBA6]">{service.fullDesc}</p>

              <div className="mt-8 rounded-2xl border border-white/12 bg-[#160505] p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
                  Expected Timeline
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-white">
                  {service.timeline}
                </p>
                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-[#CBBBA6]">
                  Ideal For
                </p>
                <p className="mt-1.5 text-sm text-[#EEDEC5]">{service.idealFor}</p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/12 bg-[#160505] p-7">
                <h2 className="font-display text-xl font-bold text-white">Key Deliverables</h2>
                <ul className="mt-5 space-y-3">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm text-[#EEDEC5]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EEDEC5]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-8 font-display text-lg font-bold text-white">
                  What This Unlocks
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#CBBBA6]">
                  {service.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#490404]" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {service.showcaseImage && (
        <ServiceImageShowcase {...service.showcaseImage} />
      )}

      {service.showcaseVideo && (
        <ServiceVideoShowcase {...service.showcaseVideo} />
      )}

      {service.studios && service.studios.length > 0 && (
        <section className="border-y border-white/10 bg-[#160505] py-20 text-white lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
                Studio Locations
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Two dedicated podcast studios built for creators &amp; brands.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#CBBBA6]">
                Choose the location that works best for you—both equipped for studio-grade audio,
                multi-camera video recording, and social clip production.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {service.studios.map((studio) => (
                <article
                  key={studio.id}
                  id={studio.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#EEDEC5]/15 bg-[#000000] p-8 transition-colors hover:border-[#EEDEC5]/55 sm:p-9"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EEDEC5]/25 bg-[#490404] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#EEDEC5]">
                        {studio.badge}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EEDEC5]/15 bg-[#160505] text-[#EEDEC5]">
                        <Mic className="h-5 w-5" />
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                      {studio.name}
                    </h3>

                    <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#CBBBA6]">
                      <MapPin className="h-3.5 w-3.5 text-[#EEDEC5]" />
                      {studio.location}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#EEDEC5]">
                      {studio.description}
                    </p>

                    {studio.image && (
                      <div className="relative mt-6 aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#EEDEC5]/15 bg-[#080B14]">
                        <Image
                          src={studio.image}
                          alt={`${studio.name} — ${studio.location}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 560px"
                          className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    )}

                    <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#CBBBA6]">
                      {studio.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EEDEC5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <a
                      href="#service-inquiry"
                      className="inline-flex items-center gap-2 rounded-full bg-[#490404] px-6 py-3 text-sm font-semibold text-[#EEDEC5] transition hover:bg-[#660909] hover:text-white"
                    >
                      Book {studio.name}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="service-inquiry" className="bg-[#EEDEC5] py-20 text-[#000000]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
                Start With {service.title}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to deploy {service.title.toLowerCase()}?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#492826]">
                Share your goals and current bottlenecks. Our team will respond within 24 hours
                with a clear next step.
              </p>

              <div className="mt-10 border-t border-[#000000]/10 pt-8">
                <p className="font-mono text-xs uppercase tracking-widest text-[#492826]">
                  Related Services
                </p>
                <div className="mt-4 space-y-3">
                  {others.map((o) => (
                    <Link
                      key={o.slug}
                      href={`/services/${o.slug}`}
                      className="flex items-center justify-between rounded-xl border border-[#000000]/10 bg-white px-4 py-3 text-sm font-semibold hover:border-[#490404]"
                    >
                      <span>{o.title}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#490404]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm defaultService={service.title} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
