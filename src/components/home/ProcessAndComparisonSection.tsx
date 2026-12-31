import { COMPARISON_ROWS, PROCESS_STEPS } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";

export function ProcessAndComparisonSection() {
  return (
    <section className="bg-[#EEDEC5] py-20 text-[#000000] lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
            08 — Our Process
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            How we turn ambition into momentum.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#492826]">
            No mystery. No magic. Just a proven process refined across dozens of brand launches and
            scaling stories.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal
              key={step.number}
              delay={i * 0.08}
              className="relative rounded-2xl border border-[#000000]/10 bg-white p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold text-[#490404]">
                  {step.number}
                </span>
                <span className="rounded-full bg-[#EEDEC5] px-3 py-1 font-mono text-[11px] text-[#492826]">
                  {step.timeline}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[#000000]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#492826]">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
                The Difference
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-4xl">
                Typical Agency vs. Vibe Create Media
              </h3>
            </div>
            <p className="text-sm text-[#492826]">
              An honest comparison—before you sign anything.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#000000]/12 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#000000]/10 bg-[#000000] text-white">
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-wider text-[#CBBBA6]">
                    Category
                  </th>
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-wider text-[#CBBBA6]">
                    Typical Agency
                  </th>
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-wider text-[#EEDEC5]">
                    Vibe Create Media
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#000000]/10">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.category} className="hover:bg-[#EEDEC5]/70 transition-colors">
                    <td className="px-6 py-4 font-display font-semibold text-[#000000]">
                      {row.category}
                    </td>
                    <td className="px-6 py-4 text-[#492826]">{row.typical}</td>
                    <td className="px-6 py-4 font-medium text-[#000000]">{row.vcm}</td>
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
