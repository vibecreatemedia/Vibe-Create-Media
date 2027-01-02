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
      className="relative border-t border-[#000000]/10 bg-[#EEDEC5] py-16 text-[#000000] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_16px_28px_-24px_rgba(0,0,0,0.32)] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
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

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:auto-rows-fr">
          {INDUSTRIES.map((industry, i) => {
            const Icon = ICON_MAP[industry.icon];
            return (
              <Reveal
                key={industry.number}
                delay={(i % 3) * 0.06}
                className="group flex h-full flex-col rounded-2xl border border-[#490404]/10 bg-white p-6 shadow-[0_2px_10px_-2px_rgba(20,5,5,0.05),0_8px_24px_-12px_rgba(73,4,4,0.06)] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-[3px] hover:border-[#490404]/38 hover:shadow-[0_12px_30px_-10px_rgba(73,4,4,0.14),0_4px_12px_-4px_rgba(20,5,5,0.06)] sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#490404]">
                    {industry.number}
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#490404] text-[#EEDEC5] shadow-[0_4px_12px_-4px_rgba(73,4,4,0.4)] transition-colors duration-300 ease-out group-hover:bg-[#660909]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-5 flex flex-1 flex-col">
                  <h3 className="font-display text-xl font-bold leading-snug text-[#000000] transition-colors duration-300 ease-out group-hover:text-[#490404]">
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
