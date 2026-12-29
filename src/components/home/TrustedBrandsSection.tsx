import Link from "next/link";
import { CLIENT_BRANDS } from "@/data/vcm";

export function TrustedBrandsSection() {
  const repeated = [...CLIENT_BRANDS, ...CLIENT_BRANDS];

  return (
    <section
      aria-label="Trusted by Brands"
      className="border-y border-white/10 bg-[#191A1F] py-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 mb-5 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-widest text-[#A5A5AD]">
          02 — Brands We&apos;ve Worked With
        </p>
        <Link
          href="/case-studies"
          className="text-xs font-medium text-[#FF693D] hover:underline"
        >
          View Case Studies →
        </Link>
      </div>

      <div className="relative overflow-hidden">
        <div className="animate-marquee items-center gap-6">
          {repeated.map((brand, idx) => (
            <Link
              key={`${brand.slug}-${idx}`}
              href={`/case-studies/${brand.slug}`}
              className="group mx-3 flex items-center gap-4 rounded-full border border-white/10 bg-[#101114] px-6 py-3 transition hover:border-[#FF693D]/60"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF693D]" />
              <span className="font-display text-sm font-semibold tracking-tight text-white group-hover:text-[#FF693D] transition-colors whitespace-nowrap">
                {brand.name}
              </span>
              <span className="text-xs text-[#A5A5AD] whitespace-nowrap">
                {brand.industry}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
