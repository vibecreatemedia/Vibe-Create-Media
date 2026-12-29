import { COMPARISON_ROWS, PROCESS_STEPS } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";

export function ProcessAndComparisonSection() {
  return (
    <section className="bg-[#F6F5F2] py-20 text-[#171717] lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
            08 — Our Process
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            How we turn ambition into momentum.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#5A5A62]">
            No mystery. No magic. Just a proven process refined across dozens of brand launches and
            scaling stories.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal
              key={step.number}
              delay={i * 0.08}
              className="relative rounded-2xl border border-[#171717]/10 bg-white p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold text-[#FF693D]">
                  {step.number}
                </span>
                <span className="rounded-full bg-[#F6F5F2] px-3 py-1 font-mono text-[11px] text-[#5A5A62]">
                  {step.timeline}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[#171717]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5A5A62]">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
                The Difference
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-4xl">
                Typical Agency vs. Vibe Create Media
              </h3>
            </div>
            <p className="text-sm text-[#5A5A62]">
              An honest comparison—before you sign anything.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#171717]/12 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#171717]/10 bg-[#101114] text-white">
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-wider text-[#A5A5AD]">
                    Category
                  </th>
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-wider text-[#A5A5AD]">
                    Typical Agency
                  </th>
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-wider text-[#FF693D]">
                    Vibe Create Media
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]/10">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.category} className="hover:bg-[#F6F5F2]/70 transition-colors">
                    <td className="px-6 py-4 font-display font-semibold text-[#171717]">
                      {row.category}
                    </td>
                    <td className="px-6 py-4 text-[#5A5A62]">{row.typical}</td>
                    <td className="px-6 py-4 font-medium text-[#171717]">{row.vcm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
