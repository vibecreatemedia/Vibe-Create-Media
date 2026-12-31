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
      <section className="bg-[#000000] pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#EEDEC5]">
            Join Vibe Create Media
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
            Small team. Outsized impact.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBBBA6] sm:text-lg">
            We hire builders, storytellers, strategists, and designers who care about real
            business outcomes—not busywork.
          </p>
        </div>
      </section>

      <section className="bg-[#EEDEC5] py-20 text-[#000000]">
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
                        ? "border-[#490404] bg-white shadow-sm"
                        : "border-[#000000]/10 bg-white/80 hover:border-[#000000]/30"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#000000]">
                        {role.title}
                      </h3>
                      <span className="font-mono text-[11px] text-[#490404]">{role.type}</span>
                    </div>
                    <p className="mt-2 text-sm text-[#492826]">{role.summary}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              {status === "success" ? (
                <div className="rounded-2xl border border-[#000000]/10 bg-white p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#490404]" />
                  <h3 className="mt-4 font-display text-2xl font-bold">Application Received</h3>
                  <p className="mt-2 text-sm text-[#492826]">
                    Thanks for applying for <span className="font-semibold">{selectedRole}</span>.
                    Our leadership team reviews every portfolio personally.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-full bg-[#000000] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#490404]"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-[#000000]/10 bg-white p-7 sm:p-8 space-y-5"
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
                      Apply Now
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold">{selectedRole}</h2>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#492826]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#000000]/15 bg-[#EEDEC5] px-4 py-3 text-sm focus:border-[#490404] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#492826]">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#000000]/15 bg-[#EEDEC5] px-4 py-3 text-sm focus:border-[#490404] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#492826]">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#000000]/15 bg-[#EEDEC5] px-4 py-3 text-sm focus:border-[#490404] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#492826]">
                      Portfolio / LinkedIn / Reel Link
                    </label>
                    <input
                      type="url"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://"
                      className="mt-1.5 w-full rounded-lg border border-[#000000]/15 bg-[#EEDEC5] px-4 py-3 text-sm focus:border-[#490404] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#492826]">
                      Why Vibe Create Media?
                    </label>
                    <textarea
                      rows={4}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#000000]/15 bg-[#EEDEC5] px-4 py-3 text-sm focus:border-[#490404] focus:outline-none"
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
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#490404] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#660909] disabled:opacity-60"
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
          <div className="mt-20 border-t border-[#000000]/12 pt-16">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#490404]">
                  Open Positions · New Openings
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#000000] sm:text-4xl">
                  Technology &amp; AI Automation
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#492826]">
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
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#EEDEC5]/14 bg-[#000000] p-7 text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#EEDEC5]/55 hover:shadow-2xl sm:p-9"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EEDEC5]/25 bg-[#490404] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#EEDEC5]">
                            {position.department}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            {position.status}
                          </span>
                        </div>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EEDEC5]/15 bg-[#160505] text-[#EEDEC5] transition-colors group-hover:border-[#EEDEC5]/40 group-hover:bg-[#490404]">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {position.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#CBBBA6]">{position.type}</p>

                      <p className="mt-4 text-sm leading-relaxed text-[#EEDEC5]">
                        {position.description}
                      </p>

                      <div className="mt-6 border-t border-white/10 pt-5">
                        <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#EEDEC5]">
                          Key Responsibilities
                        </h4>
                        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#CBBBA6]">
                          {position.responsibilities.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EEDEC5]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-white/10 pt-5">
                        <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#EEDEC5]">
                          Required Skills
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {position.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full border border-white/12 bg-[#160505] px-3 py-1.5 font-mono text-[11px] font-medium text-white transition-colors group-hover:border-white/25"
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
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#490404] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#660909] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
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
              className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#160505] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#EEDEC5]">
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
                  className="rounded-lg border border-white/12 bg-[#000000] p-2 text-[#CBBBA6] transition hover:border-white/30 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {appStatus === "success" ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#EEDEC5]" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Application Saved
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#CBBBA6]">
                    Your application and resume for{" "}
                    <span className="font-semibold text-white">{appPosition}</span> have been
                    stored on our server.
                  </p>
                  <p className="mt-4 inline-block rounded-full border border-[#EEDEC5]/25 bg-[#000000] px-4 py-1.5 font-mono text-xs text-[#EEDEC5]">
                    Reference ID: {appRefId}
                  </p>
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={closeApplicationModal}
                      className="rounded-full bg-[#490404] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#660909]"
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
                      className="block font-mono text-xs uppercase tracking-wider text-[#CBBBA6]"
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
                      className="mt-2 w-full rounded-lg border border-white/12 bg-[#000000] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EEDEC5] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="app-email"
                        className="block font-mono text-xs uppercase tracking-wider text-[#CBBBA6]"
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
                        className="mt-2 w-full rounded-lg border border-white/12 bg-[#000000] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EEDEC5] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="app-phone"
                        className="block font-mono text-xs uppercase tracking-wider text-[#CBBBA6]"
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
                        className="mt-2 w-full rounded-lg border border-white/12 bg-[#000000] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EEDEC5] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="app-position"
                      className="block font-mono text-xs uppercase tracking-wider text-[#CBBBA6]"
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
                      className="mt-2 w-full rounded-lg border border-white/12 bg-[#000000] px-4 py-3 text-sm text-white focus:border-[#EEDEC5] focus:outline-none"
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
                      className="block font-mono text-xs uppercase tracking-wider text-[#CBBBA6]"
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
                      <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-[#EEDEC5]/35 bg-[#000000] px-4 py-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <FileText className="h-5 w-5 shrink-0 text-[#EEDEC5]" />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white">
                              {appResume.name}
                            </p>
                            <p className="font-mono text-[11px] text-[#CBBBA6]">
                              {formatFileSize(appResume.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleClearResume}
                          aria-label="Remove uploaded resume"
                          className="rounded-md p-1.5 text-[#CBBBA6] hover:bg-white/10 hover:text-white"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="app-resume"
                        className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-white/20 bg-[#000000] px-4 py-6 text-center transition hover:border-[#EEDEC5]"
                      >
                        <Upload className="h-5 w-5 text-[#EEDEC5]" />
                        <span className="mt-2 text-sm font-medium text-white">
                          Click to upload resume
                        </span>
                        <span className="mt-1 font-mono text-[11px] text-[#CBBBA6]">
                          PDF, DOC, or DOCX · Max 5 MB
                        </span>
                      </label>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="app-portfolio"
                      className="block font-mono text-xs uppercase tracking-wider text-[#CBBBA6]"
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
                      className="mt-2 w-full rounded-lg border border-white/12 bg-[#000000] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#EEDEC5] focus:outline-none"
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
                      className="rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-[#EEDEC5] transition hover:bg-white/5 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={appStatus === "submitting"}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#490404] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#660909] disabled:opacity-60"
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
