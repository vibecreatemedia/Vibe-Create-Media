import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { METHOD_STEPS } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section id="about" className="bg-[#EEDEC5] py-20 text-[#000000] lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
              03 — Meet Vibe Create Media
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#000000] sm:text-5xl">
              WE THINK BEYOND MARKETING. WE BUILD GROWTH SYSTEMS.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 space-y-5">
            <p className="text-base leading-relaxed text-[#492826]">
              Through research, creative thinking, and relentless iteration, we help ambitious
              brands realize their full digital potential. No fluff. No generic agency playbooks.
              Just strategies that work.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full bg-[#000000] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#490404]"
            >
              About Vibe Create Media
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {METHOD_STEPS.map((step, i) => (
            <Reveal
              key={step.number}
              delay={i * 0.08}
              className="rounded-2xl border border-[#000000]/10 bg-white p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#490404]">
                    {step.number} · {step.phase}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#000000]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#492826]">
                  {step.description}
                </p>
              </div>
              <ul className="mt-6 space-y-1.5 border-t border-[#000000]/10 pt-4 text-xs font-medium text-[#000000]">
                {step.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#490404]" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
