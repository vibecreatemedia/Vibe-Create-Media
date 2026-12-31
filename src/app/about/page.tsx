import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GROWTH_MAP, METHOD_STEPS, WHY_CHOOSE_US } from "@/data/vcm";
import { TeamSection } from "@/components/home/TeamSection";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Vibe Create Media—strategy-led digital growth, behavioral research, creative production, and full-stack execution.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#000000] pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
            About Vibe Create Media
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
            WE THINK BEYOND MARKETING. WE BUILD GROWTH SYSTEMS.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#CBBBA6] sm:text-lg">
            Through behavioral research, sharp creative thinking, and relentless iteration, we help
            ambitious brands realize their full digital potential. No fluff. No generic agency
            playbooks. Just strategies that move revenue.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#490404] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#660909]"
            >
              Start Your Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#EEDEC5] py-20 text-[#000000]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
            The Vibe Create Media Method
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            We don&apos;t guess. We decode.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {METHOD_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#000000]/10 bg-white p-7"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-[#490404]">
                  {step.number} · {step.phase}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#492826]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#160505] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
            The Growth Map
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Wherever you are in your growth journey, we meet you there.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {GROWTH_MAP.map((stage) => (
              <div
                key={stage.stage}
                className="rounded-2xl border border-white/12 bg-[#000000] p-7"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
                  {stage.stage} · {stage.label}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">{stage.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBBBA6]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.number} className="border-t border-white/12 pt-5">
                <span className="font-mono text-xs text-[#EEDEC5]">{item.number}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-[#CBBBA6]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />
      <ContactSection />
    </>
  );
}
