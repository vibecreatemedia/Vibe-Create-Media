import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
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
      <section className="bg-[#101114] pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A5A5AD] hover:text-[#FF693D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
                Service {service.number}
              </span>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-6xl">
                {service.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#A5A5AD]">{service.fullDesc}</p>

              <div className="mt-8 rounded-2xl border border-white/12 bg-[#191A1F] p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
                  Expected Timeline
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-white">
                  {service.timeline}
                </p>
                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-[#A5A5AD]">
                  Ideal For
                </p>
                <p className="mt-1.5 text-sm text-[#D4D4DC]">{service.idealFor}</p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/12 bg-[#191A1F] p-7">
                <h2 className="font-display text-xl font-bold text-white">Key Deliverables</h2>
                <ul className="mt-5 space-y-3">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm text-[#D4D4DC]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF693D]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-8 font-display text-lg font-bold text-white">
                  What This Unlocks
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#A5A5AD]">
                  {service.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF693D]" />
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

      <section id="service-inquiry" className="bg-[#F6F5F2] py-20 text-[#171717]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
                Start With {service.title}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to deploy {service.title.toLowerCase()}?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5A5A62]">
                Share your goals and current bottlenecks. Our team will respond within 24 hours
                with a clear next step.
              </p>

              <div className="mt-10 border-t border-[#171717]/10 pt-8">
                <p className="font-mono text-xs uppercase tracking-widest text-[#5A5A62]">
                  Related Services
                </p>
                <div className="mt-4 space-y-3">
                  {others.map((o) => (
                    <Link
                      key={o.slug}
                      href={`/services/${o.slug}`}
                      className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-sm font-semibold hover:border-[#FF693D]"
                    >
                      <span>{o.title}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#FF693D]" />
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
