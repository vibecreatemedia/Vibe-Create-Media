import { WHY_CHOOSE_US } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";

export function WhyAndMetricsSection() {
  return (
    <section
      id="why-vcm"
      className="relative overflow-hidden border-y border-white/10 bg-[#0B0909] bg-[linear-gradient(155deg,#0B0909_0%,#140707_50%,#240909_100%)] py-20 text-white lg:py-32"
    >
      {/* Subtle burgundy ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(98,16,16,0.32)_0%,transparent_68%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 -left-36 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(73,4,4,0.28)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Top Banner Statement */}
        <Reveal className="max-w-4xl">
          <p className="inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#EEDEC5]">
            <span className="h-px w-8 bg-[#7A1818]" aria-hidden="true" />
            <span>06 — Why Vibe Create Media</span>
          </p>

          <h2 className="mt-6 font-display text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.65rem]">
            Not another agency.
            <br />
            A growth system with skin in the game.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#CBBBA6] sm:text-lg">
            We don&apos;t compete on promises. We compete on frameworks, data, and the kind of
            results that make other agencies uncomfortable.
          </p>
        </Reveal>

        {/* Continuous Architectural 2×2 Manifesto Grid */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#0F0707]/55 backdrop-blur-sm lg:mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {WHY_CHOOSE_US.map((item, i) => {
              const isLeftColumn = i % 2 === 0;
              const isTopRow = i < 2;
              const isLast = i === WHY_CHOOSE_US.length - 1;

              return (
                <Reveal
                  key={item.number}
                  delay={0.08 + i * 0.08}
                  className={`group relative overflow-hidden p-8 transition-colors duration-500 sm:p-10 lg:p-12 ${
                    !isLast ? "border-b border-[#6E1E1E]/35" : ""
                  } ${
                    isTopRow ? "md:border-b md:border-[#6E1E1E]/35" : "md:border-b-0"
                  } ${
                    isLeftColumn ? "md:border-r md:border-[#6E1E1E]/35" : ""
                  }`}
                >
                  {/* Hover ambient glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_12%_12%,rgba(110,20,20,0.28),transparent_72%)] opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        aria-hidden="true"
                        className="font-display text-5xl font-bold leading-none tracking-tight text-[#EEDEC5]/18 transition-colors duration-500 ease-out group-hover:text-[#EEDEC5]/48 sm:text-6xl"
                      >
                        {item.number}
                      </span>
                      <span className="mt-2 h-px w-10 bg-[#7A1818] transition-all duration-500 ease-out group-hover:w-20 group-hover:bg-[#EEDEC5]/70" />
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-[#EEDEC5] sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3.5 max-w-md text-sm leading-relaxed text-[#CBBBA6] sm:text-[15px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
