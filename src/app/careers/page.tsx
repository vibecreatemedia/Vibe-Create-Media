"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Code2,
  FileText,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import {
  CAREER_ROLES,
  FeaturedCareerPosition,
  NEW_OPEN_POSITIONS,
  SITE,
} from "@/data/vcm";

const ACCEPTED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getRoleIcon(id: string) {
  if (id === "web-developer") return Code2;
  if (id === "ai-automation-specialist") return Bot;
  return Briefcase;
}

export default function CareersPage() {
  // Existing Careers page state (preserved)
  const [selectedRole, setSelectedRole] = useState(CAREER_ROLES[0].title);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Dedicated application modal state for the two new Open Positions
  const [modalPosition, setModalPosition] = useState<FeaturedCareerPosition | null>(null);
  const [appFullName, setAppFullName] = useState("");
  const [appEmail, setAppEmail] = useState("");
  const [appPhone, setAppPhone] = useState("");
  const [appPosition, setAppPosition] = useState("");
  const [appPortfolioUrl, setAppPortfolioUrl] = useState("");
  const [appResume, setAppResume] = useState<File | null>(null);
  const [appStatus, setAppStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [appError, setAppError] = useState("");
  const [appRefId, setAppRefId] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const openApplicationModal = (position: FeaturedCareerPosition) => {
    setModalPosition(position);
    setAppPosition(position.title);
    setAppStatus("idle");
    setAppError("");
    setAppRefId("");
  };

  const closeApplicationModal = () => {
    if (appStatus === "submitting") return;
    setModalPosition(null);
    setAppError("");
  };

  useEffect(() => {
    if (!modalPosition) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && appStatus !== "submitting") {
        setModalPosition(null);
        setAppError("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalPosition, appStatus]);

  const handleResumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAppError("");
    const file = e.target.files?.[0];
    if (!file) {
      setAppResume(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const validExt = ACCEPTED_RESUME_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!validExt) {
      setAppResume(null);
      e.target.value = "";
      setAppError("Please upload a PDF, DOC, or DOCX resume file.");
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      setAppResume(null);
      e.target.value = "";
      setAppError("Resume file must be 5 MB or smaller.");
      return;
    }

    setAppResume(file);
  };

  const handleClearResume = () => {
    setAppResume(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFeaturedSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAppError("");

    const trimmedName = appFullName.trim();
    const trimmedEmail = appEmail.trim();
    const trimmedPhone = appPhone.trim();
    const trimmedPortfolio = appPortfolioUrl.trim();

    if (trimmedName.length < 2) {
      setAppError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setAppError("Please enter a valid email address.");
      return;
    }
    const digitCount = trimmedPhone.replace(/\D/g, "").length;
    if (digitCount < 7 || digitCount > 15) {
      setAppError("Please enter a valid phone number (7–15 digits).");
      return;
    }
    if (!appPosition) {
      setAppError("Please select the position you are applying for.");
      return;
    }
    if (!appResume) {
      setAppError("Please upload your resume (PDF, DOC, or DOCX, max 5 MB).");
      return;
    }
    if (trimmedPortfolio) {
      try {
        const parsed = new URL(trimmedPortfolio);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
          throw new Error("Invalid protocol");
        }
      } catch {
        setAppError("Portfolio / GitHub URL must start with http:// or https://.");
        return;
      }
    }

    setAppStatus("submitting");
    try {
      const formData = new FormData();
      formData.append("fullName", trimmedName);
      formData.append("email", trimmedEmail);
      formData.append("phone", trimmedPhone);
      formData.append("position", appPosition);
      formData.append("portfolioUrl", trimmedPortfolio);
      formData.append("resume", appResume);

      const res = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.ok || !data?.applicationId) {
        throw new Error(
          data?.error ||
            `Submission failed (HTTP ${res.status}). Please email your resume to ${SITE.email}.`
        );
      }

      setAppRefId(data.applicationId);
      setAppStatus("success");
      setAppFullName("");
      setAppEmail("");
      setAppPhone("");
      setAppPortfolioUrl("");
      handleClearResume();
    } catch (err) {
      setAppStatus("error");
      setAppError(
        err instanceof Error
          ? err.message
          : `Unable to reach the server. Please email your resume to ${SITE.email}.`
      );
    }
  };

  // Existing general Careers form submit (preserved)
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage("Please enter your name, email, and phone number.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "career",
          role: selectedRole,
          name,
          email,
          phone,
          portfolio,
          description: note,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to submit application.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <>
      <section className="bg-[#101114] pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
            Join Vibe Create Media
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
            Small team. Outsized impact.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A5A5AD] sm:text-lg">
            We hire builders, storytellers, strategists, and designers who care about real
            business outcomes—not busywork.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F5F2] py-20 text-[#171717]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl font-bold">Open Positions</h2>
              {CAREER_ROLES.map((role) => {
                const active = selectedRole === role.title;
                return (
                  <button
                    key={role.title}
                    type="button"
                    onClick={() => setSelectedRole(role.title)}
                    className={`w-full rounded-2xl border p-6 text-left transition ${
                      active
                        ? "border-[#FF693D] bg-white shadow-sm"
                        : "border-[#171717]/10 bg-white/80 hover:border-[#171717]/30"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#171717]">
                        {role.title}
                      </h3>
                      <span className="font-mono text-[11px] text-[#FF693D]">{role.type}</span>
                    </div>
                    <p className="mt-2 text-sm text-[#5A5A62]">{role.summary}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              {status === "success" ? (
                <div className="rounded-2xl border border-[#171717]/10 bg-white p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#FF693D]" />
                  <h3 className="mt-4 font-display text-2xl font-bold">Application Received</h3>
                  <p className="mt-2 text-sm text-[#5A5A62]">
                    Thanks for applying for <span className="font-semibold">{selectedRole}</span>.
                    Our leadership team reviews every portfolio personally.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-full bg-[#171717] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#FF693D]"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-[#171717]/10 bg-white p-7 sm:p-8 space-y-5"
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
                      Apply Now
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold">{selectedRole}</h2>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#5A5A62]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#171717]/15 bg-[#F6F5F2] px-4 py-3 text-sm focus:border-[#FF693D] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#5A5A62]">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#171717]/15 bg-[#F6F5F2] px-4 py-3 text-sm focus:border-[#FF693D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#5A5A62]">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#171717]/15 bg-[#F6F5F2] px-4 py-3 text-sm focus:border-[#FF693D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#5A5A62]">
                      Portfolio / LinkedIn / Reel Link
                    </label>
                    <input
                      type="url"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://"
                      className="mt-1.5 w-full rounded-lg border border-[#171717]/15 bg-[#F6F5F2] px-4 py-3 text-sm focus:border-[#FF693D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#5A5A62]">
                      Why Vibe Create Media?
                    </label>
                    <textarea
                      rows={4}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#171717]/15 bg-[#F6F5F2] px-4 py-3 text-sm focus:border-[#FF693D] focus:outline-none"
                    />
                  </div>

                  {errorMessage && (
                    <p role="alert" className="text-xs text-red-600">
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF693D] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#FF7E57] disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Application
                        <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Two New Job Openings: Web Developer & AI Automation Specialist */}
          <div className="mt-20 border-t border-[#171717]/12 pt-16">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
                  Open Positions · New Openings
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
                  Technology &amp; AI Automation
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#5A5A62]">
                Submit your resume and portfolio directly through the dedicated application form.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {NEW_OPEN_POSITIONS.map((position, idx) => {
                const Icon = getRoleIcon(position.id);
                return (
                  <motion.article
                    key={position.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group relative flex flex-col justify-between rounded-2xl border border-white/12 bg-[#101114] p-7 text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#FF693D]/70 hover:shadow-2xl sm:p-9"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF693D]/35 bg-[#FF693D]/12 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#FF693D]">
                            {position.department}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            {position.status}
                          </span>
                        </div>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#191A1F] text-[#FF693D] transition-colors group-hover:border-[#FF693D]/40 group-hover:bg-[#FF693D]/15">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {position.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#A5A5AD]">{position.type}</p>

                      <p className="mt-4 text-sm leading-relaxed text-[#D4D4DC]">
                        {position.description}
                      </p>

                      <div className="mt-6 border-t border-white/10 pt-5">
                        <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#FF693D]">
                          Key Responsibilities
                        </h4>
                        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A5A5AD]">
                          {position.responsibilities.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF693D]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-white/10 pt-5">
                        <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#FF693D]">
                          Required Skills
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {position.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full border border-white/12 bg-[#191A1F] px-3 py-1.5 font-mono text-[11px] font-medium text-white transition-colors group-hover:border-white/25"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 border-t border-white/10 pt-6">
                      <button
                        type="button"
                        onClick={() => openApplicationModal(position)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF693D] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#FF7E57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
                      >
                        Apply Now
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Application Form Modal */}
      <AnimatePresence>
        {modalPosition && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="career-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={closeApplicationModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#191A1F] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#FF693D]">
                    Dedicated Application · {modalPosition.department}
                  </p>
                  <h2
                    id="career-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold text-white"
                  >
                    Apply for {appPosition || modalPosition.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeApplicationModal}
                  aria-label="Close application form"
                  className="rounded-lg border border-white/12 bg-[#101114] p-2 text-[#A5A5AD] transition hover:border-white/30 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {appStatus === "success" ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#FF693D]" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Application Saved
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#A5A5AD]">
                    Your application and resume for{" "}
                    <span className="font-semibold text-white">{appPosition}</span> have been
                    stored on our server.
                  </p>
                  <p className="mt-4 inline-block rounded-full border border-white/12 bg-[#101114] px-4 py-1.5 font-mono text-xs text-[#FF693D]">
                    Reference ID: {appRefId}
                  </p>
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={closeApplicationModal}
                      className="rounded-full bg-[#FF693D] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#FF7E57]"
                    >
                      Back to Careers
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFeaturedSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="app-full-name"
                      className="block font-mono text-xs uppercase tracking-wider text-[#A5A5AD]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="app-full-name"
                      name="fullName"
                      type="text"
                      required
                      value={appFullName}
                      onChange={(e) => setAppFullName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-lg border border-white/12 bg-[#101114] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF693D] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="app-email"
                        className="block font-mono text-xs uppercase tracking-wider text-[#A5A5AD]"
                      >
                        Email *
                      </label>
                      <input
                        id="app-email"
                        name="email"
                        type="email"
                        required
                        value={appEmail}
                        onChange={(e) => setAppEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="mt-2 w-full rounded-lg border border-white/12 bg-[#101114] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF693D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="app-phone"
                        className="block font-mono text-xs uppercase tracking-wider text-[#A5A5AD]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="app-phone"
                        name="phone"
                        type="tel"
                        required
                        value={appPhone}
                        onChange={(e) => setAppPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="mt-2 w-full rounded-lg border border-white/12 bg-[#101114] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF693D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="app-position"
                      className="block font-mono text-xs uppercase tracking-wider text-[#A5A5AD]"
                    >
                      Position Applied For *
                    </label>
                    <select
                      id="app-position"
                      name="position"
                      required
                      value={appPosition}
                      onChange={(e) => {
                        const nextTitle = e.target.value;
                        setAppPosition(nextTitle);
                        const match = NEW_OPEN_POSITIONS.find((p) => p.title === nextTitle);
                        if (match) setModalPosition(match);
                      }}
                      className="mt-2 w-full rounded-lg border border-white/12 bg-[#101114] px-4 py-3 text-sm text-white focus:border-[#FF693D] focus:outline-none"
                    >
                      {NEW_OPEN_POSITIONS.map((pos) => (
                        <option key={pos.id} value={pos.title}>
                          {pos.title} ({pos.department})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="app-resume"
                      className="block font-mono text-xs uppercase tracking-wider text-[#A5A5AD]"
                    >
                      Resume Upload *
                    </label>
                    <input
                      ref={fileInputRef}
                      id="app-resume"
                      name="resume"
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleResumeChange}
                      className="sr-only"
                    />
                    {appResume ? (
                      <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-[#FF693D]/40 bg-[#101114] px-4 py-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <FileText className="h-5 w-5 shrink-0 text-[#FF693D]" />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white">
                              {appResume.name}
                            </p>
                            <p className="font-mono text-[11px] text-[#A5A5AD]">
                              {formatFileSize(appResume.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleClearResume}
                          aria-label="Remove uploaded resume"
                          className="rounded-md p-1.5 text-[#A5A5AD] hover:bg-white/10 hover:text-white"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="app-resume"
                        className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-white/20 bg-[#101114] px-4 py-6 text-center transition hover:border-[#FF693D]"
                      >
                        <Upload className="h-5 w-5 text-[#FF693D]" />
                        <span className="mt-2 text-sm font-medium text-white">
                          Click to upload resume
                        </span>
                        <span className="mt-1 font-mono text-[11px] text-[#A5A5AD]">
                          PDF, DOC, or DOCX · Max 5 MB
                        </span>
                      </label>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="app-portfolio"
                      className="block font-mono text-xs uppercase tracking-wider text-[#A5A5AD]"
                    >
                      Portfolio / GitHub URL
                    </label>
                    <input
                      id="app-portfolio"
                      name="portfolioUrl"
                      type="url"
                      value={appPortfolioUrl}
                      onChange={(e) => setAppPortfolioUrl(e.target.value)}
                      placeholder="https://github.com/username"
                      className="mt-2 w-full rounded-lg border border-white/12 bg-[#101114] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF693D] focus:outline-none"
                    />
                  </div>

                  {appError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-500/35 bg-red-500/10 px-4 py-2.5 text-xs leading-relaxed text-red-300"
                    >
                      {appError}
                    </p>
                  )}

                  <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-end">
                    <button
                      type="button"
                      onClick={closeApplicationModal}
                      disabled={appStatus === "submitting"}
                      className="rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-[#D4D4DC] transition hover:bg-white/5 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={appStatus === "submitting"}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF693D] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#FF7E57] disabled:opacity-60"
                    >
                      {appStatus === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting Application...
                        </>
                      ) : (
                        <>
                          Submit Application
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
