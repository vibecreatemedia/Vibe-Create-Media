import { VERIFIED_HIGHLIGHTS, WHY_CHOOSE_US } from "@/data/vcm";
import { CountUp, Reveal } from "@/components/Reveal";

export function WhyAndMetricsSection() {
  return (
    <section className="bg-[#160505] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
              06 — Why Vibe Create Media
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Not another agency. A growth system with skin in the game.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CBBBA6]">
              We don&apos;t compete on promises. We compete on frameworks, data, and the kind of
              results that make other agencies uncomfortable.
            </p>
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
            {WHY_CHOOSE_US.map((item, i) => (
              <Reveal
                key={item.number}
                delay={i * 0.04}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-5 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#EEDEC5]">{item.number}</span>
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                </div>
                <p className="sm:col-span-7 text-sm leading-relaxed text-[#CBBBA6]">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_HIGHLIGHTS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.07}
              className="rounded-2xl border border-white/12 bg-[#000000] p-7"
            >
              <p className="font-display text-4xl font-bold text-[#EEDEC5] sm:text-5xl">
                {"value" in stat && typeof stat.value === "number" ? (
                  <CountUp
                    target={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                ) : (
                  stat.statement
                )}
              </p>
              <h3 className="mt-3 font-display text-base font-semibold text-white">
                {stat.label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#CBBBA6]">{stat.caption}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
