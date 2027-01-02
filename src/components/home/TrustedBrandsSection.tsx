import Link from "next/link";
import { CLIENT_BRANDS } from "@/data/vcm";

export function TrustedBrandsSection() {
  const repeated = [...CLIENT_BRANDS, ...CLIENT_BRANDS];

  return (
    <section
      aria-label="Trusted by Brands"
      className="relative overflow-hidden border-y border-[#171717]/14 bg-[#F2EBDD] bg-[radial-gradient(ellipse_90%_80%_at_50%_0%,#F8F3E8_0%,#F2EBDD_62%,#EAE0CC_100%)] py-8 text-[#171717] shadow-[inset_0_14px_24px_-22px_rgba(0,0,0,0.26),inset_0_-14px_24px_-22px_rgba(0,0,0,0.24)]"
    >
      <div className="mx-auto mb-5 flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-10">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#490404]">
          02 — Brands We&apos;ve Worked With
        </p>
        <Link
          href="/case-studies"
          className="group/cta inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#171717] transition-colors duration-300 hover:text-[#490404]"
        >
          <span>View Case Studies</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover/cta:translate-x-0.5"
          >
            →
          </span>
        </Link>
      </div>

      <div className="relative overflow-hidden">
        {/* Soft ivory edge fades for smooth marquee entry/exit */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F2EBDD] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F2EBDD] to-transparent sm:w-20"
        />

        <div className="animate-marquee items-center gap-6">
          {repeated.map((brand, idx) => {
            const inner = (
              <>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#490404] transition-transform duration-300 group-hover:scale-125"
                />
                <span className="whitespace-nowrap font-display text-sm font-bold tracking-tight text-[#171717] transition-colors duration-300 group-hover:text-[#490404]">
                  {brand.name}
                </span>
                <span className="whitespace-nowrap text-xs text-[#4F4339]">
                  {brand.industry}
                </span>
              </>
            );

            const classes =
              "group mx-3 flex items-center gap-3.5 rounded-full border border-[#171717]/18 bg-transparent px-6 py-3 transition-colors duration-300 ease-out hover:border-[#490404] hover:bg-[#E7DCC7]/85";

            if (brand.slug) {
              return (
                <Link
                  key={`${brand.name}-${idx}`}
                  href={`/case-studies/${brand.slug}`}
                  className={classes}
                >
                  {inner}
                </Link>
              );
            }

            return (
              <div key={`${brand.name}-${idx}`} className={classes}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
