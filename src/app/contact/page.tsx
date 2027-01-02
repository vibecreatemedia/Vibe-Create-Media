import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/data/vcm";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start your project with Vibe Create Media. Reach out via our inquiry form, email, phone, or WhatsApp.",
};

async function ContactFormWithParams({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return <ContactForm defaultService={service} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <section className="bg-[#000000] pt-32 pb-24 text-white lg:pt-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
              Start a Project
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              LET&apos;S BUILD SOMETHING THAT MOVES YOUR BUSINESS FORWARD.
            </h1>
            <p className="text-base leading-relaxed text-[#CBBBA6]">
              Tell us where you are today and where you want to scale. No pitch decks—just a
              clear, honest conversation.
            </p>

            <div className="space-y-4 border-t border-white/10 pt-6 text-sm">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 text-[#EEDEC5] hover:text-[#EEDEC5]"
              >
                <Mail className="h-4 w-4 text-[#EEDEC5]" />
                <span>{SITE.email}</span>
              </a>
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-3 text-[#EEDEC5] hover:text-[#EEDEC5]"
              >
                <Phone className="h-4 w-4 text-[#EEDEC5]" />
                <span>{SITE.phone}</span>
              </a>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#EEDEC5] hover:text-[#EEDEC5]"
              >
                <MessageCircle className="h-4 w-4 text-[#EEDEC5]" />
                <span>Chat on WhatsApp</span>
              </a>
              <div className="flex items-start gap-3 text-[#CBBBA6]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EEDEC5]" />
                <span className="leading-relaxed">{SITE.address}</span>
              </div>
              <div className="flex items-start gap-3 text-[#CBBBA6]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EEDEC5]" />
                <span className="leading-relaxed">{SITE.regOfficeAddress}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithParams searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
