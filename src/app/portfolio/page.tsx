"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ExternalLink, Loader2 } from "lucide-react";

const PORTFOLIO_EXTERNAL_URL = "https://vcm-portfolio-fawn.vercel.app";

export default function PortfolioPage() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-[#000000] text-white">
      {/* Persistent top bar with Back to Main Website button */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[#EEDEC5]/15 bg-[#000000] px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#EEDEC5]/25 bg-[#490404] px-4 py-1.5 text-xs font-semibold text-[#EEDEC5] transition hover:bg-[#660909] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Back to Main Website</span>
          <span className="sm:hidden">Back</span>
        </Link>

        <p className="truncate font-mono text-[11px] uppercase tracking-[0.2em] text-[#EEDEC5]/80">
          Vibe Create Media · Portfolio
        </p>

        <a
          href={PORTFOLIO_EXTERNAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#EEDEC5] transition hover:border-[#EEDEC5]/50 hover:text-white"
        >
          <span className="hidden sm:inline">Open Direct</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </header>

      {/* Embedded portfolio frame */}
      <div className="relative flex-1 bg-[#000000]">
        {loading && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#000000]">
            <Loader2 className="h-6 w-6 animate-spin text-[#FFEA29]" />
            <p className="font-mono text-xs uppercase tracking-widest text-[#CBBBA6]">
              Loading Portfolio...
            </p>
          </div>
        )}

        <iframe
          src={PORTFOLIO_EXTERNAL_URL}
          title="Vibe Create Media Portfolio"
          onLoad={() => setLoading(false)}
          className="h-full w-full border-0 bg-white"
          allow="fullscreen; autoplay; clipboard-write"
        />
      </div>
    </div>
  );
}
