"use client";

import { useRef, useState } from "react";
import { ArrowDownRight, Play, Sparkles, Volume2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface ServiceVideoShowcaseProps {
  src: string;
  eyebrow: string;
  heading: string;
  description: string;
  highlights: string[];
  badgeLabel: string;
}

export function ServiceVideoShowcase({
  src,
  eyebrow,
  heading,
  description,
  highlights,
  badgeLabel,
}: ServiceVideoShowcaseProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handleStartPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasStarted(true);
    video.play().catch(() => {
      // Native controls remain accessible if browser blocks programmatic playback
    });
  };

  return (
    <section className="border-y border-white/10 bg-[#160505] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EEDEC5]/30 bg-[#490404]/50 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#EEDEC5]">
              <Sparkles className="h-3.5 w-3.5" />
              {eyebrow}
            </div>

            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              {heading}
            </h2>

            <p className="text-base leading-relaxed text-[#CBBBA6]">{description}</p>

            <ul className="space-y-3 border-t border-white/10 pt-6 text-sm text-[#EEDEC5]">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#490404]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href="#service-inquiry"
                className="inline-flex items-center gap-2 rounded-full bg-[#490404] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#660909]"
              >
                Start Your Website Project
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#000000] p-3 shadow-2xl sm:p-4">
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#490404]" />
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#EEDEC5]">
                    {badgeLabel}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#CBBBA6]">
                  <Volume2 className="h-3.5 w-3.5 text-[#EEDEC5]" />
                  Audio Included
                </span>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
                <video
                  ref={videoRef}
                  src={src}
                  controls={hasStarted}
                  playsInline
                  preload="metadata"
                  onPlay={() => setHasStarted(true)}
                  aria-label={heading}
                  className="max-h-[70vh] w-full bg-black object-contain"
                />

                {!hasStarted && (
                  <button
                    type="button"
                    onClick={handleStartPlayback}
                    aria-label={`Play ${badgeLabel}`}
                    className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-t from-black/80 via-black/35 to-black/20 transition hover:bg-black/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5]"
                  >
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#490404] text-white shadow-xl shadow-[#490404]/40 transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-8 w-8 fill-current ml-1" />
                    </span>
                    <span className="rounded-full border border-white/20 bg-[#000000]/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-white backdrop-blur-sm">
                      Watch Showcase Film
                    </span>
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
