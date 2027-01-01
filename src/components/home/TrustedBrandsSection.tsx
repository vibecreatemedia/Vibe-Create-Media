import Link from "next/link";
import { CLIENT_BRANDS } from "@/data/vcm";

export function TrustedBrandsSection() {
  const repeated = [...CLIENT_BRANDS, ...CLIENT_BRANDS];

  return (
    <section
      aria-label="Trusted by Brands"
      className="border-y border-white/10 bg-[#160505] py-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 mb-5 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-widest text-[#CBBBA6]">
          02 — Brands We&apos;ve Worked With
        </p>
        <Link
          href="/case-studies"
          className="text-xs font-medium text-[#EEDEC5] hover:underline"
        >
          View Case Studies →
        </Link>
      </div>

      <div className="relative overflow-hidden">
        <div className="animate-marquee items-center gap-6">
          {repeated.map((brand, idx) => {
            const inner = (
              <>
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#490404]" />
                <span className="font-display text-sm font-semibold tracking-tight text-white group-hover:text-[#EEDEC5] transition-colors whitespace-nowrap">
                  {brand.name}
                </span>
                <span className="text-xs text-[#CBBBA6] whitespace-nowrap">
                  {brand.industry}
                </span>
              </>
            );

            const classes =
              "group mx-3 flex items-center gap-3.5 rounded-full border border-white/10 bg-[#000000] px-6 py-3 transition hover:border-[#EEDEC5]/50";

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
