"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE } from "@/data/vcm";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#000000]/94 backdrop-blur-md border-b border-[#EEDEC5]/14"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5] rounded-md"
          aria-label="Vibe Create Media Home"
        >
          <Image
            src="/images/icons/navbar-icon.png"
            alt="Vibe Create Media icon"
            width={34}
            height={34}
            className="h-8 w-8 object-contain"
            priority
          />
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Vibe Create <span className="text-[#EEDEC5]">Media</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-3 xl:gap-4 ml-auto">
          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-3.5 xl:gap-5 rounded-full border border-[#C9A86A]/55 bg-[#0A0806]/75 px-4 xl:px-6 py-2.5 backdrop-blur-md shadow-[0_0_0_1px_rgba(201,168,106,0.08)] transition-colors hover:border-[#C9A86A]/80"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                    active ? "text-[#EEDEC5]" : "text-[#CBBBA6]/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            className="group shrink-0 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#EEDEC5]/25 bg-[#490404] px-5 py-2.5 text-sm font-semibold text-[#EEDEC5] transition-all hover:bg-[#660909] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5]"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#EEDEC5]/20 bg-[#160505] p-2.5 text-[#EEDEC5] hover:bg-[#490404]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEDEC5]"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden border-t border-[#EEDEC5]/12 bg-[#000000] px-6 pb-8 pt-6"
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                      active
                        ? "bg-[#490404] text-[#EEDEC5]"
                        : "text-[#CBBBA6] hover:bg-[#160505] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 flex flex-col gap-3 border-t border-[#EEDEC5]/12 pt-6">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#EEDEC5]/25 bg-[#490404] px-6 py-3 text-sm font-semibold text-[#EEDEC5]"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#EEDEC5]/20 px-6 py-3 text-sm font-medium text-[#EEDEC5] hover:bg-[#160505]"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
