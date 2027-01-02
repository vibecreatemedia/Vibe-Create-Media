import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/data/vcm";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";

export function ContactSection() {
  return (
    <section id="contact" className="bg-[#000000] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
              10 — Let&apos;s Build Something Together
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              LET&apos;S BUILD SOMETHING THAT MOVES YOUR BUSINESS FORWARD.
            </h2>
            <p className="text-base leading-relaxed text-[#CBBBA6]">
              No pitch decks. No pressure. Just a genuine conversation about your business, your
              goals, and whether we&apos;re the right partner to get you there.
            </p>

            <div className="space-y-4 border-t border-white/10 pt-6 text-sm">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 text-[#EEDEC5] hover:text-[#EEDEC5] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#EEDEC5]" />
                <span>{SITE.email}</span>
              </a>
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-3 text-[#EEDEC5] hover:text-[#EEDEC5] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#EEDEC5]" />
                <span>{SITE.phone}</span>
              </a>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#EEDEC5] hover:text-[#EEDEC5] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#EEDEC5]" />
                <span>WhatsApp Direct Support</span>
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
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
