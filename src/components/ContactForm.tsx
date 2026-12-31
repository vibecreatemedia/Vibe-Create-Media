"use client";

import { useState, FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { BUDGET_RANGES, SERVICES, SITE } from "@/data/vcm";

interface ContactFormProps {
  defaultService?: string;
  compact?: boolean;
}

export function ContactForm({ defaultService, compact = false }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(
    defaultService ? [defaultService] : []
  );
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim() || !email.trim() || !phone.trim() || !description.trim()) {
      setErrorMessage("Please fill in your name, email, phone number, and project details.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "project",
          name,
          email,
          phone,
          company,
          services: selectedServices,
          budget,
          description,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setDescription("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Unable to submit right now. Try WhatsApp below."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-white/15 bg-[#160505] p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#EEDEC5]" />
        <h3 className="mt-4 font-display text-2xl font-semibold text-white">
          Inquiry Received
        </h3>
        <p className="mt-2 text-sm text-[#CBBBA6]">
          Thank you for reaching out. Our growth team will review your brief and respond within 24
          hours.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/5"
          >
            Send Another Inquiry
          </button>
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#490404] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#660909]"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/12 bg-[#160505] p-6 sm:p-8 space-y-6"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-[#CBBBA6]">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-2 w-full rounded-lg border border-white/12 bg-[#000000] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EEDEC5]/75 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-[#CBBBA6]">
            Business Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-2 w-full rounded-lg border border-white/12 bg-[#000000] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EEDEC5]/75 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-mono uppercase tracking-wider text-[#CBBBA6]">
            Phone / WhatsApp *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="mt-2 w-full rounded-lg border border-white/12 bg-[#000000] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EEDEC5]/75 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-company" className="block text-xs font-mono uppercase tracking-wider text-[#CBBBA6]">
            Company Name
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Brand or company"
            className="mt-2 w-full rounded-lg border border-white/12 bg-[#000000] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EEDEC5]/75 focus:outline-none"
          />
        </div>
      </div>

      {!compact && (
        <div>
          <span className="block text-xs font-mono uppercase tracking-wider text-[#CBBBA6]">
            Required Services
          </span>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {SERVICES.map((s) => {
              const active = selectedServices.includes(s.title);
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => toggleService(s.title)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? "border-[#EEDEC5]/75 bg-[#490404]/70 text-[#EEDEC5]"
                      : "border-white/12 bg-[#000000] text-[#CBBBA6] hover:border-white/30 hover:text-white"
                  }`}
                >
                  {s.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <label htmlFor="contact-budget" className="block text-xs font-mono uppercase tracking-wider text-[#CBBBA6]">
          Project Budget Range
        </label>
        <select
          id="contact-budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="mt-2 w-full rounded-lg border border-white/12 bg-[#000000] px-4 py-3 text-sm text-white focus:border-[#EEDEC5]/75 focus:outline-none"
        >
          {BUDGET_RANGES.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-description" className="block text-xs font-mono uppercase tracking-wider text-[#CBBBA6]">
          Project Description *
        </label>
        <textarea
          id="contact-description"
          rows={4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about your business, current bottlenecks, and growth goals..."
          className="mt-2 w-full rounded-lg border border-white/12 bg-[#000000] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EEDEC5]/75 focus:outline-none"
        />
      </div>

      {errorMessage && (
        <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">
          {errorMessage}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#490404] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#660909] disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Brief...
            </>
          ) : (
            <>
              Start Your Project
              <ArrowUpRight className="h-4 w-4" />
            </>
          )}
        </button>

        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-white transition hover:border-white/35 hover:bg-white/5"
        >
          <MessageCircle className="h-4 w-4 text-[#EEDEC5]" />
          Chat on WhatsApp
        </a>
      </div>
    </form>
  );
}
