import {
  Building2,
  GraduationCap,
  HeartPulse,
  Package,
  Plane,
  UtensilsCrossed,
} from "lucide-react";
import { INDUSTRIES, IndustryItem } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";

const ICON_MAP: Record<IndustryItem["icon"], typeof HeartPulse> = {
  heart: HeartPulse,
  building: Building2,
  utensils: UtensilsCrossed,
  graduation: GraduationCap,
  plane: Plane,
  package: Package,
};

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="bg-[#EEDEC5] py-20 text-[#000000] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
              04 — Industry We Work With
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#000000] sm:text-5xl">
              Built for high-growth sectors.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#492826]">
            Tailored strategy, creative, and growth systems shaped around how buyers actually
            decide inside your industry.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, i) => {
            const Icon = ICON_MAP[industry.icon];
            return (
              <Reveal
                key={industry.number}
                delay={(i % 3) * 0.06}
                className="group flex flex-col justify-between rounded-2xl border border-[#490404]/12 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#490404]/45 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#490404]">
                      {industry.number}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#490404] text-[#EEDEC5] transition-colors group-hover:bg-[#660909]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#000000] transition-colors group-hover:text-[#490404]">
                    {industry.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#492826]">
                    {industry.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
