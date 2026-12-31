import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CASE_STUDIES } from "@/data/vcm";
import { ContactSection } from "@/components/home/ContactSection";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) return { title: "Case Study Not Found" };
  return {
    title: `${cs.client} Case Study`,
    description: cs.summary,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) notFound();

  const related = CASE_STUDIES.filter((c) => c.slug !== slug).slice(0, 2);

  return (
    <>
      <section className="bg-[#000000] pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#CBBBA6] hover:text-[#EEDEC5]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Case Studies
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
                {cs.industry}
              </span>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-6xl">
                {cs.client}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#CBBBA6]">{cs.summary}</p>

              <div className="mt-8 flex flex-wrap gap-2">
                {cs.deliverables.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-white/15 bg-[#160505] px-3.5 py-1.5 text-xs font-medium text-white"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              {cs.gallery && cs.gallery.length > 1 ? (
                <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/12 bg-[#160505] p-3.5">
                  {cs.gallery.map((img) => (
                    <div
                      key={img.src}
                      className="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-[#000000]"
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/12 bg-[#160505]">
                  <Image src={cs.coverImage} alt={cs.client} fill className="object-cover" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EEDEC5] py-20 text-[#000000]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-[#000000]/10 bg-white p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
                01 · The Challenge
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#492826]">{cs.challenge}</p>
            </div>
            <div className="rounded-2xl border border-[#000000]/10 bg-white p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
                02 · Strategic Approach
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#492826]">{cs.approach}</p>
            </div>
            <div className="rounded-2xl border border-[#000000]/10 bg-white p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
                03 · Services Delivered
              </p>
              <ul className="mt-4 space-y-2.5">
                {cs.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-[#000000]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#490404]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {cs.gallery && cs.gallery.length > 0 && (
            <div className="mt-16">
              <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
                Campaign Creatives
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#000000] sm:text-3xl">
                Featured Social &amp; Promotional Designs
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cs.gallery.map((img) => (
                  <div
                    key={img.src}
                    className="overflow-hidden rounded-2xl border border-[#000000]/10 bg-white p-3 shadow-sm"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#000000]">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <p className="mt-3 px-1 text-xs font-medium text-[#492826]">{img.alt}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-[#000000]">
              More Client Work
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/case-studies/${item.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-[#000000]/10 bg-white p-6 hover:border-[#490404]"
                >
                  <div>
                    <span className="font-mono text-xs text-[#490404]">{item.industry}</span>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#000000]">
                      {item.client}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#000000] group-hover:text-[#490404]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
