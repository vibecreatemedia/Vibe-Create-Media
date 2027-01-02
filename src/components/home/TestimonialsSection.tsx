import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";

export function TestimonialsSection() {
  return (
    <section className="bg-white py-20 text-[#000000] lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
            08 — What They Say
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Don&apos;t take our word for it. Take theirs.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((item, i) => (
            <Reveal
              key={item.name}
              delay={i * 0.07}
              className="flex flex-col justify-between rounded-2xl border border-[#000000]/10 bg-[#EEDEC5] p-8"
            >
              <div>
                <Quote className="h-7 w-7 text-[#490404]" />
                <p className="mt-5 font-display text-xl font-medium leading-relaxed text-[#000000]">
                  “{item.quote}”
                </p>
              </div>
              <div className="mt-8 border-t border-[#000000]/10 pt-4">
                <p className="font-display text-base font-bold text-[#000000]">{item.name}</p>
                <p className="text-xs font-mono uppercase tracking-wider text-[#492826]">
                  {item.role}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
