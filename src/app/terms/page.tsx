import type { Metadata } from "next";
import { SITE } from "@/data/vcm";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions for ${SITE.name} (${SITE.legalEntity}).`,
};

export default function TermsPage() {
  return (
    <section className="bg-[#101114] pt-32 pb-24 text-white lg:pt-40">
      <div className="mx-auto max-w-3xl px-6 lg:px-10 space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">Legal</p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-[#A5A5AD]">
            {SITE.name} ({SITE.legalEntity}) · Effective {SITE.copyrightYear}
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-[#D4D4DC]">
          <div>
            <h2 className="font-display text-xl font-bold text-white">1. Scope of Services</h2>
            <p className="mt-2 text-[#A5A5AD]">
              All marketing, branding, UGC production, web development, and consulting engagements
              are governed by mutually agreed statements of work, timelines, and commercial terms.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white">2. Intellectual Property</h2>
            <p className="mt-2 text-[#A5A5AD]">
              All site copy, creative assets, brand marks, and frameworks published on this website
              belong to {SITE.name} ({SITE.legalEntity}) or their respective client owners.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white">3. Contact</h2>
            <p className="mt-2 text-[#A5A5AD]">
              Questions regarding these terms may be directed to{" "}
              <a href={`mailto:${SITE.email}`} className="text-[#FF693D] hover:underline">
                {SITE.email}
              </a>{" "}
              or {SITE.phone}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
