import type { Metadata } from "next";
import { SITE } from "@/data/vcm";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.name} (${SITE.legalEntity}).`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#101114] pt-32 pb-24 text-white lg:pt-40">
      <div className="mx-auto max-w-3xl px-6 lg:px-10 space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">Legal</p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-[#A5A5AD]">
            {SITE.name} ({SITE.legalEntity}) · Effective {SITE.copyrightYear}
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-[#D4D4DC]">
          <div>
            <h2 className="font-display text-xl font-bold text-white">1. Information We Collect</h2>
            <p className="mt-2 text-[#A5A5AD]">
              When you submit a project inquiry, UGC sample request, or career application, we
              collect the contact details and brief information you voluntarily provide (such as
              your name, business email, phone number, company name, and project description).
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white">2. How We Use Information</h2>
            <p className="mt-2 text-[#A5A5AD]">
              We use your information solely to respond to inquiries, prepare project proposals,
              deliver contracted services, and evaluate career applications. We do not sell or rent
              personal data to third parties.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white">3. Data Security &amp; Contact</h2>
            <p className="mt-2 text-[#A5A5AD]">
              For questions, access requests, or deletion requests regarding your data, contact us
              at{" "}
              <a href={`mailto:${SITE.email}`} className="text-[#FF693D] hover:underline">
                {SITE.email}
              </a>{" "}
              or {SITE.address}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
