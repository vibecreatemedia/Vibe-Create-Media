"use client";

import Link from "next/link";
import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { SITE } from "@/data/vcm";

interface ChatMessage {
  id: string;
  sender: "vibey" | "user";
  text: string;
  cta?: { label: string; href: string };
}

interface SuggestedPrompt {
  label: string;
  reply: string;
  cta?: { label: string; href: string };
  action?: "enquiry";
}

const SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    label: "Grow My Brand",
    reply:
      "We combine brand positioning, high-converting creatives, performance ads, and UGC video storytelling into one compounding growth system tailored to your audience.",
    cta: { label: "View Our Case Studies", href: "/case-studies" },
  },
  {
    label: "Explore Our Services",
    reply:
      "We offer Performance Marketing, Branding & Identity, UGC Video Creation, Content & Social Media Marketing, Website Development, Business Development, Video Editing, Meta Ads Creatives, and WhatsApp Automation.",
    cta: { label: "Browse All Services", href: "/services" },
  },
  {
    label: "Create a Marketing Strategy",
    reply:
      "Our 3-step method starts with behavioral research, builds a revenue-linked growth blueprint in 3–5 days, and launches testable sprints within 1–2 weeks.",
    cta: { label: "See How We Work", href: "/about" },
  },
  {
    label: "Start a Project",
    reply:
      "Awesome—let's build something unforgettable. Fill in the quick enquiry form below and our team will reply within 24 hours.",
    action: "enquiry",
  },
];

function AiSparkIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.2C12.35 7.4 16.6 11.65 21.8 12C16.6 12.35 12.35 16.6 12 21.8C11.65 16.6 7.4 12.35 2.2 12C7.4 11.65 11.65 7.4 12 2.2Z"
        fill="currentColor"
      />
      <circle cx="18.2" cy="5.8" r="1.35" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

function EnergyOrbCore({ compact = false }: { compact?: boolean }) {
  const sizeClass = compact ? "h-8 w-8" : "h-12 w-12";
  const ringASize = compact ? "h-11 w-11" : "h-16 w-16";
  const ringBSize = compact ? "h-12 w-12" : "h-[74px] w-[74px]";
  const ringCSize = compact ? "h-14 w-14" : "h-[84px] w-[84px]";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${
        compact ? "h-9 w-9" : "h-16 w-16"
      }`}
      style={{ perspective: "260px" }}
      aria-hidden="true"
    >
      {/* Ambient golden + burgundy glow */}
      <span
        className="vibey-aura pointer-events-none absolute inset-[-10px] rounded-full blur-xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,234,41,0.45) 0%, rgba(168,24,24,0.3) 48%, rgba(0,0,0,0) 76%)",
        }}
      />

      {/* Rotating 3D orbital rings */}
      <span
        className={`vibey-orbit-a pointer-events-none absolute rounded-full border border-[#FFEA29]/65 ${ringASize}`}
        style={{ boxShadow: "0 0 8px rgba(255,234,41,0.35)" }}
      />
      <span
        className={`vibey-orbit-b pointer-events-none absolute rounded-full border border-[#EEDEC5]/40 ${ringBSize}`}
      />
      {!compact && (
        <span
          className={`vibey-orbit-c pointer-events-none absolute rounded-full border border-[#8F1515]/60 ${ringCSize}`}
        />
      )}

      {/* Tiny floating golden particles */}
      {!compact && (
        <>
          <span className="vibey-mote-1 pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#FFEA29] shadow-[0_0_8px_#FFEA29]" />
          <span className="vibey-mote-2 pointer-events-none absolute h-1 w-1 rounded-full bg-[#FFF3A1] shadow-[0_0_6px_#FFEA29]" />
          <span className="vibey-mote-3 pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#F5B700] shadow-[0_0_8px_#F5B700]" />
          <span className="vibey-mote-4 pointer-events-none absolute h-1 w-1 rounded-full bg-[#FFEA29] shadow-[0_0_6px_#FFEA29]" />
        </>
      )}

      {/* 3D-inspired golden energy sphere */}
      <span
        className={`relative flex items-center justify-center rounded-full border border-[#FFF5AD]/60 ${sizeClass}`}
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #FFF9C4 0%, #FFEA29 30%, #D99200 68%, #490404 100%)",
          boxShadow:
            "inset 0 2px 6px rgba(255,255,255,0.65), inset 0 -6px 12px rgba(73,4,4,0.65), 0 0 24px rgba(255,234,41,0.5), 0 10px 24px rgba(0,0,0,0.65)",
        }}
      >
        <span className="vibey-spark text-[#1A0505]">
          <AiSparkIcon className={compact ? "h-4 w-4" : "h-5 w-5"} />
        </span>
      </span>
    </span>
  );
}

export function VibeyAssistant() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipDismissed, setTooltipDismissed] = useState(false);
  const [mode, setMode] = useState<"chat" | "enquiry">("chat");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "vibey",
      text: "Hey! I'm Vibey, your creative growth assistant. Choose a prompt below or ask me anything about scaling your brand.",
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<number | null>(null);
  const msgIdRef = useRef(0);

  // Magnetic hover motion values
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(magY, { stiffness: 260, damping: 20, mass: 0.5 });

  // Quick enquiry form state (preserved API & validation)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [brief, setBrief] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Occasional greeting tooltip when idle and closed
  useEffect(() => {
    if (open || tooltipDismissed) return;
    const showTimer = window.setTimeout(() => setShowTooltip(true), 4500);
    const hideTimer = window.setTimeout(() => setShowTooltip(false), 11500);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [open, tooltipDismissed]);

  // Auto-scroll messages when new messages or typing indicator arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, mode, open]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    };
  }, []);

  const handleOrbMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    magX.set(Math.max(-8, Math.min(8, dx * 0.22)));
    magY.set(Math.max(-8, Math.min(8, dy * 0.22)));
  };

  const handleOrbLeave = () => {
    setHovered(false);
    magX.set(0);
    magY.set(0);
  };

  const queueReply = (
    userText: string,
    replyText: string,
    cta?: { label: string; href: string },
    action?: "enquiry"
  ) => {
    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    const userId = `u-${++msgIdRef.current}`;
    const botId = `v-${++msgIdRef.current}`;
    setMessages((prev) => [...prev, { id: userId, sender: "user", text: userText }]);
    setIsTyping(true);

    replyTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: botId, sender: "vibey", text: replyText, cta },
      ]);
      if (action === "enquiry") {
        window.setTimeout(() => setMode("enquiry"), 350);
      }
    }, 520);
  };

  const handleQuickPrompt = (prompt: SuggestedPrompt) => {
    queueReply(prompt.label, prompt.reply, prompt.cta, prompt.action);
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setInput("");

    const lower = q.toLowerCase();
    let reply =
      "Great question! You can switch to Quick Enquiry to share your brief, or connect directly on WhatsApp for a 30-minute discovery call.";
    let cta: ChatMessage["cta"] = { label: "Start a Project", href: "/contact" };
    let action: "enquiry" | undefined;

    if (lower.includes("ugc") || lower.includes("video")) {
      reply =
        "UGC videos outperform traditional studio ads by up to 4x. We handle scripting, creator sourcing, production, editing, and A/B hook variations—first batch in 7–10 days.";
      cta = { label: "Open UGC Video Lab", href: "/ugc" };
    } else if (lower.includes("price") || lower.includes("cost") || lower.includes("time")) {
      reply =
        "Performance campaigns show movement in 2–4 weeks; landing pages ship in 2 weeks; UGC batches in 7–10 days. Pricing is outcome-linked—share your goals in Quick Enquiry for a tailored scope.";
      cta = { label: "View Case Studies", href: "/case-studies" };
    } else if (lower.includes("strategy") || lower.includes("plan")) {
      reply = SUGGESTED_PROMPTS[2].reply;
      cta = SUGGESTED_PROMPTS[2].cta;
    } else if (lower.includes("grow") || lower.includes("brand")) {
      reply = SUGGESTED_PROMPTS[0].reply;
      cta = SUGGESTED_PROMPTS[0].cta;
    } else if (lower.includes("start") || lower.includes("project") || lower.includes("hire")) {
      reply = SUGGESTED_PROMPTS[3].reply;
      action = "enquiry";
    } else if (lower.includes("service") || lower.includes("marketing") || lower.includes("web")) {
      reply = SUGGESTED_PROMPTS[1].reply;
      cta = SUGGESTED_PROMPTS[1].cta;
    }

    queueReply(q, reply, cta, action);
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

  const toggleOpen = () => {
    setShowTooltip(false);
    setTooltipDismissed(true);
    setOpen((prev) => !prev);
  };

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[90] flex flex-col items-end sm:bottom-6 sm:right-6">
      {/* Spring-animated Dark Glass Chatbot Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="vibey-panel"
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            role="dialog"
            aria-label="Vibey AI Assistant"
            className="pointer-events-auto relative mb-4 w-[calc(100vw-2.5rem)] max-w-[390px] overflow-hidden rounded-3xl border border-[#FFEA29]/25 bg-[#070404]/92 text-white shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
          >
            {/* Subtle burgundy + golden top ambient sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 right-[-30px] h-44 w-44 rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,234,41,0.2) 0%, rgba(120,16,16,0.25) 55%, rgba(0,0,0,0) 78%)",
              }}
            />

            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-white/10 bg-black/50 px-5 py-4">
              <div className="flex items-center gap-3">
                <EnergyOrbCore compact />
                <div>
                  <p className="font-display text-base font-bold leading-tight text-white">
                    Hey, I&apos;m <span className="text-[#FFEA29]">Vibey.</span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#CBBBA6]">
                    Your creative growth assistant.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Vibey assistant"
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-[#CBBBA6] transition hover:border-[#FFEA29]/50 hover:text-[#FFEA29]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="relative flex border-b border-white/10 bg-black/40 text-xs font-medium">
              <button
                type="button"
                onClick={() => setMode("chat")}
                className={`flex-1 py-2.5 transition ${
                  mode === "chat"
                    ? "border-b-2 border-[#FFEA29] text-[#FFEA29]"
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
                    ? "border-b-2 border-[#FFEA29] text-[#FFEA29]"
                    : "text-[#CBBBA6] hover:text-white"
                }`}
              >
                Quick Enquiry
              </button>
            </div>

            {mode === "chat" ? (
              <div className="relative flex flex-col">
                <div
                  ref={scrollRef}
                  className="max-h-72 space-y-3 overflow-y-auto p-4 text-xs"
                >
                  <AnimatePresence initial={false}>
                    {messages.map((m) => (
                      <motion.div
                        key={m.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className={`flex flex-col ${
                          m.sender === "user" ? "items-end" : "items-start"
                        }`}
                      >
                        <div
                          className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                            m.sender === "user"
                              ? "bg-[#FFEA29] font-medium text-[#120404]"
                              : "border border-white/10 bg-white/[0.06] text-[#EEDEC5] backdrop-blur-md"
                          }`}
                        >
                          {m.text}
                        </div>
                        {m.cta && (
                          <Link
                            href={m.cta.href}
                            onClick={() => setOpen(false)}
                            className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#FFEA29] hover:underline"
                          >
                            {m.cta.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Smooth typing indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-1.5 w-fit rounded-2xl border border-white/10 bg-white/[0.06] px-3.5 py-3"
                      aria-label="Vibey is typing"
                    >
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                          transition={{
                            duration: 0.85,
                            repeat: Infinity,
                            delay: dot * 0.16,
                            ease: "easeInOut",
                          }}
                          className="h-1.5 w-1.5 rounded-full bg-[#FFEA29]"
                        />
                      ))}
                    </motion.div>
                  )}
                </div>

                {/* Suggested prompts */}
                <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-black/35 px-4 py-3">
                  {SUGGESTED_PROMPTS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => handleQuickPrompt(p)}
                      className="rounded-full border border-[#FFEA29]/25 bg-[#160505]/80 px-3 py-1 text-[11px] font-medium text-[#EEDEC5] transition hover:border-[#FFEA29] hover:bg-[#FFEA29]/12 hover:text-[#FFEA29]"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                {/* Input bar */}
                <form
                  onSubmit={handleChatSubmit}
                  className="flex items-center gap-2 border-t border-white/10 bg-black/55 p-3"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about services, strategy, pricing..."
                    className="flex-1 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#FFEA29]/75 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFEA29] text-[#120404] shadow-[0_0_16px_rgba(255,234,41,0.35)] transition hover:scale-105 hover:bg-[#FFF066]"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="relative p-4">
                {submitted ? (
                  <div className="space-y-3 py-7 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#FFEA29]" />
                    <p className="font-display text-base font-bold text-white">
                      Enquiry Sent!
                    </p>
                    <p className="text-xs text-[#CBBBA6]">
                      Our team will reply within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-white/15 px-4 py-1.5 text-xs text-[#EEDEC5] transition hover:border-[#FFEA29] hover:text-[#FFEA29]"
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
                      className="w-full rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#FFEA29]/75 focus:outline-none"
                    />
                    <input
                      type="email"
                      placeholder="Business email *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#FFEA29]/75 focus:outline-none"
                    />
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#FFEA29]/75 focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      placeholder="What are you looking to build or scale? *"
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#FFEA29]/75 focus:outline-none"
                    />
                    {error && <p className="text-[11px] text-red-400">{error}</p>}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FFEA29] py-2.5 text-xs font-semibold text-[#120404] shadow-[0_0_18px_rgba(255,234,41,0.3)] transition hover:bg-[#FFF066] disabled:opacity-60"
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
                      className="flex w-full items-center justify-center gap-1.5 rounded-full border border-white/12 py-2 text-[11px] text-[#EEDEC5] transition hover:border-[#FFEA29]/60 hover:bg-white/5"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#FFEA29]" />
                      Or Chat Directly on WhatsApp
                    </a>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Occasional Greeting Tooltip */}
      <AnimatePresence>
        {!open && showTooltip && (
          <motion.button
            key="vibey-tooltip"
            type="button"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            onClick={toggleOpen}
            className="pointer-events-auto mb-2.5 rounded-full border border-[#FFEA29]/35 bg-black/85 px-4 py-2 text-xs font-medium text-[#EEDEC5] shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-xl transition hover:border-[#FFEA29] hover:text-white"
          >
            Hey! Need creative help?
          </motion.button>
        )}
      </AnimatePresence>

      {/* Vibey Energy Orb Floating Launcher with magnetic hover & pill expansion */}
      <div className="vibey-float pointer-events-auto">
        <motion.button
          type="button"
          onClick={toggleOpen}
          onMouseEnter={() => {
            setHovered(true);
            setShowTooltip(false);
          }}
          onMouseMove={handleOrbMove}
          onMouseLeave={handleOrbLeave}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          style={{ x: springX, y: springY }}
          whileTap={{ scale: 0.94 }}
          aria-expanded={open}
          aria-label={open ? "Close Vibey assistant" : "Open Ask Vibey assistant"}
          className={`group relative flex items-center rounded-full border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFEA29] ${
            hovered || open
              ? "gap-2 border-[#FFEA29]/45 bg-[#0A0303]/85 pr-5 pl-1 py-1 shadow-[0_16px_44px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
              : "border-transparent bg-transparent p-0"
          }`}
        >
          <EnergyOrbCore />

          <AnimatePresence>
            {(hovered || open) && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden whitespace-nowrap font-display text-sm font-semibold tracking-tight text-white"
              >
                {open ? "Close " : "Ask "}
                <span className="text-[#FFEA29]">Vibey</span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
