"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { SITE } from "@/data/vcm";

interface ChatMessage {
  id: string;
  sender: "vibey" | "user";
  text: string;
  cta?: { label: string; href: string };
}

const QUICK_PROMPTS = [
  {
    label: "Services & Growth",
    reply:
      "We offer Performance Marketing, Branding & Identity, UGC Video Creation, Content & Social Media Marketing, Website Development, Video Production, Meta Ads Creatives, and WhatsApp Automation.",
    cta: { label: "Explore All Services", href: "/services" },
  },
  {
    label: "UGC Video Lab",
    reply:
      "UGC videos outperform traditional studio ads by up to 4x. We handle scripting, creator sourcing, production, editing, and A/B hook variations—first batch in 7–10 days.",
    cta: { label: "Open UGC Video Lab", href: "/ugc" },
  },
  {
    label: "Timelines & Pricing",
    reply:
      "Performance campaigns show movement in 2–4 weeks; landing pages ship in 2 weeks; UGC batches in 7–10 days. Pricing is outcome-linked—share your goals below and we'll send a tailored scope.",
    cta: { label: "View Case Studies", href: "/case-studies" },
  },
];

export function VibeyAssistant() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"chat" | "enquiry">("chat");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "vibey",
      text: "Hey! I'm Vibey, your Vibe Create Media assistant. Ask me about our services, UGC Video Lab, or start a quick project enquiry.",
    },
  ]);
  const [input, setInput] = useState("");

  // Quick enquiry form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [brief, setBrief] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleQuickPrompt = (prompt: (typeof QUICK_PROMPTS)[number]) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: prompt.label },
      { id: `v-${Date.now() + 1}`, sender: "vibey", text: prompt.reply, cta: prompt.cta },
    ]);
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setInput("");

    const lower = q.toLowerCase();
    let reply =
      "Great question. You can submit a quick project enquiry right here, or reach our growth team directly on WhatsApp for a 30-minute discovery call.";
    let cta: ChatMessage["cta"] = { label: "Start a Project", href: "/contact" };

    if (lower.includes("ugc") || lower.includes("video")) {
      reply = QUICK_PROMPTS[1].reply;
      cta = QUICK_PROMPTS[1].cta;
    } else if (lower.includes("price") || lower.includes("cost") || lower.includes("time")) {
      reply = QUICK_PROMPTS[2].reply;
      cta = QUICK_PROMPTS[2].cta;
    } else if (lower.includes("service") || lower.includes("marketing") || lower.includes("web")) {
      reply = QUICK_PROMPTS[0].reply;
      cta = QUICK_PROMPTS[0].cta;
    }

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: q },
      { id: `v-${Date.now() + 1}`, sender: "vibey", text: reply, cta },
    ]);
  };

  const handleEnquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !phone.trim() || !brief.trim()) {
      setError("Please complete all fields.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "project",
          name,
          email,
          phone,
          description: brief,
          services: ["Vibey Assistant Enquiry"],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to send enquiry.");
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setBrief("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Vibey AI Assistant"
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-2xl border border-white/15 bg-[#160505] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#000000] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#EEDEC5]/35 bg-[#160505]">
                  <Image
                    src="/images/icons/navbar-icon.png"
                    alt="Vibey mascot"
                    width={22}
                    height={22}
                    className="h-5 w-5 object-contain"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#000000] bg-emerald-400" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white flex items-center gap-1.5">
                    Vibey <Sparkles className="h-3 w-3 text-[#EEDEC5]" />
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#CBBBA6]">
                    VCM Growth Assistant
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Vibey assistant"
                className="rounded-lg p-1.5 text-[#CBBBA6] hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex border-b border-white/10 bg-[#000000]/60 text-xs font-medium">
              <button
                type="button"
                onClick={() => setMode("chat")}
                className={`flex-1 py-2.5 transition ${
                  mode === "chat"
                    ? "border-b-2 border-[#EEDEC5]/75 text-white"
                    : "text-[#CBBBA6] hover:text-white"
                }`}
              >
                Ask Vibey
              </button>
              <button
                type="button"
                onClick={() => setMode("enquiry")}
                className={`flex-1 py-2.5 transition ${
                  mode === "enquiry"
                    ? "border-b-2 border-[#EEDEC5]/75 text-white"
                    : "text-[#CBBBA6] hover:text-white"
                }`}
              >
                Quick Enquiry
              </button>
            </div>

            {mode === "chat" ? (
              <div className="flex flex-col">
                <div className="max-h-72 space-y-3 overflow-y-auto p-4 text-xs">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${
                        m.sender === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                          m.sender === "user"
                            ? "bg-[#490404] text-white"
                            : "border border-white/10 bg-[#000000] text-[#EEDEC5]"
                        }`}
                      >
                        {m.text}
                      </div>
                      {m.cta && (
                        <Link
                          href={m.cta.href}
                          onClick={() => setOpen(false)}
                          className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#EEDEC5] hover:underline"
                        >
                          {m.cta.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-4 py-2.5">
                  {QUICK_PROMPTS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => handleQuickPrompt(p)}
                      className="rounded-full border border-white/12 bg-[#000000] px-2.5 py-1 text-[11px] text-[#EEDEC5] hover:border-[#EEDEC5]/75 hover:text-white"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={handleChatSubmit}
                  className="flex items-center gap-2 border-t border-white/10 p-3"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about services, UGC, pricing..."
                    className="flex-1 rounded-full border border-white/12 bg-[#000000] px-3.5 py-2 text-xs text-white placeholder:text-white/40 focus:border-[#EEDEC5]/75 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#490404] text-white hover:bg-[#660909]"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-4">
                {submitted ? (
                  <div className="py-6 text-center space-y-3">
                    <CheckCircle2 className="mx-auto h-9 w-9 text-[#EEDEC5]" />
                    <p className="font-display text-base font-bold">Enquiry Sent!</p>
                    <p className="text-xs text-[#CBBBA6]">
                      Our team will reply within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-white/15 px-4 py-1.5 text-xs text-white hover:bg-white/5"
                    >
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} className="space-y-3">
                    <input
                      type="text"
                      placeholder="Your name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-white/12 bg-[#000000] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-[#EEDEC5]/75 focus:outline-none"
                    />
                    <input
                      type="email"
                      placeholder="Business email *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-white/12 bg-[#000000] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-[#EEDEC5]/75 focus:outline-none"
                    />
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-lg border border-white/12 bg-[#000000] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-[#EEDEC5]/75 focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      placeholder="What are you looking to build or scale? *"
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      className="w-full rounded-lg border border-white/12 bg-[#000000] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-[#EEDEC5]/75 focus:outline-none"
                    />
                    {error && <p className="text-[11px] text-red-400">{error}</p>}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#490404] py-2.5 text-xs font-semibold text-white hover:bg-[#660909] disabled:opacity-60"
                    >
                      {submitting ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <>
                          Submit Enquiry
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                    <a
                      href={SITE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-1.5 rounded-full border border-white/12 py-2 text-[11px] text-[#EEDEC5] hover:bg-white/5"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#EEDEC5]" />
                      Or Chat Directly on WhatsApp
                    </a>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close Vibey assistant" : "Open Vibey assistant"}
        className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-[#160505] px-4 py-3 text-white shadow-xl transition hover:border-[#EEDEC5]/75"
      >
        <Image
          src="/images/icons/navbar-icon.png"
          alt="Vibey"
          width={24}
          height={24}
          className="h-6 w-6 object-contain"
        />
        <span className="font-display text-xs font-semibold tracking-wide">
          Ask <span className="text-[#EEDEC5]">Vibey</span>
        </span>
      </button>
    </div>
  );
}
