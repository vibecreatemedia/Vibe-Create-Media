import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/data/vcm";
import { ContactSection } from "@/components/home/ContactSection";

export function generateStaticParams() {
  return INSIGHTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = INSIGHTS.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <article className="bg-[#101114] pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A5A5AD] hover:text-[#FF693D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Insights
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-[#A5A5AD]">
            <span className="text-[#FF693D]">{article.category}</span>
            <span>•</span>
            <span>{article.readTime} read</span>
            <span>•</span>
            <span>{article.publishedAt}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#A5A5AD]">{article.excerpt}</p>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-white/12">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </article>

      <section className="bg-[#F6F5F2] py-16 text-[#171717] lg:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-10 space-y-10">
          {article.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="font-display text-2xl font-bold text-[#171717] sm:text-3xl">
                {sec.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#3B3B42]">
                {sec.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-20 max-w-7xl px-6 lg:px-10">
          <div className="border-t border-[#171717]/10 pt-12">
            <h2 className="font-display text-2xl font-bold text-[#171717]">Related Insights</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#171717]/10 bg-white p-6 hover:border-[#FF693D]"
                >
                  <div>
                    <span className="font-mono text-xs text-[#FF693D]">{item.category}</span>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#171717] group-hover:text-[#FF693D]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717]">
                    Read More
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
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
