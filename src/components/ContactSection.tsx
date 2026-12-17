"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { SITE_CONFIG, YOUTUBE_CHANNELS } from "@/data/portfolio";
import {
  ArchitecturalGridOverlay,
  MagneticWrapper,
  SpotlightCard,
} from "./InteractivePrimitives";
import { SectionHeader } from "./SectionHeader";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitOutcome =
  | { kind: "idle" }
  | { kind: "sent"; message: string }
  | { kind: "unconfigured"; message: string }
  | { kind: "error"; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUBJECT_PRESETS = [
  "AI & Automation",
  "Web Experience",
  "Collaboration",
  "Video & Media",
] as const;

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitting, setSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmitOutcome>({ kind: "idle" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-stagger-item",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-grid-wrap",
            start: "top 84%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const validateClient = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOutcome({ kind: "idle" });

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok && data.ok) {
        setOutcome({
          kind: "sent",
          message: data.message || "Your message has been delivered.",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
        setErrors({});
        return;
      }

      if (data.fieldErrors && typeof data.fieldErrors === "object") {
        setErrors(data.fieldErrors);
      }

      if (response.status === 503 || data.status === "unconfigured") {
        setOutcome({
          kind: "unconfigured",
          message:
            data.error ||
            "Direct form delivery is not configured in this environment yet.",
        });
      } else {
        setOutcome({
          kind: "error",
          message: data.error || "Unable to send your message right now.",
        });
      }
    } catch {
      setOutcome({
        kind: "error",
        message: "Network error while sending the form. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API may be blocked in insecure contexts
    }
  };

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    form.subject || "Collaboration / Inquiry via RAWAT Portfolio"
  )}&body=${encodeURIComponent(
    form.message
      ? `From: ${form.name} (${form.email})\n\n${form.message}`
      : ""
  )}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#000000] py-16 sm:py-24 lg:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-20" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[340px] w-[340px] -translate-x-1/2 rounded-full sm:h-[420px] sm:w-[420px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,42,42,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="DIRECT COLLABORATION"
          headingLeading="HAVE AN IDEA?"
          headingAccent="let's build it."
          description="Have a project, collaboration idea, or something interesting to discuss? Let's connect."
        />

        <div className="contact-grid-wrap relative mt-10 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-12 lg:gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 bottom-10 h-60 w-60 rounded-full bg-[#FF2A2A]/[0.08] blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-10 h-60 w-60 rounded-full bg-white/[0.05] blur-[95px]"
          />
          <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="contact-stagger-item sm:col-span-2 lg:col-span-1">
              <SpotlightCard
                spotlightColor="rgba(255, 42, 42, 0.2)"
                className="liquid-glass-card rounded-[20px] p-5 sm:p-6"
              >
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF2A2A]">
                    <Mail className="h-3.5 w-3.5" />
                    DIRECT EMAIL
                  </span>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="liquid-glass-pill-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75 transition-all hover:border-[#FF2A2A] hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[#FF2A2A]" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="relative z-10 mt-3 block break-all font-sans text-base font-semibold text-white transition-colors hover:text-[#FF2A2A] sm:text-lg"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </SpotlightCard>
            </div>

            <a
              href={SITE_CONFIG.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-stagger-item liquid-glass-card group flex items-center justify-between rounded-[20px] p-5 transition-all duration-300 hover:border-[#FF2A2A]/60 sm:p-6"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                  INSTAGRAM
                </p>
                <p className="mt-1 font-sans text-base font-semibold text-white transition-colors group-hover:text-[#FF2A2A] sm:text-lg">
                  {SITE_CONFIG.instagram.handle}
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF2A2A]" />
            </a>

            {YOUTUBE_CHANNELS.map((ch, idx) => (
              <a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-stagger-item liquid-glass-card group flex items-center justify-between rounded-[20px] p-5 transition-all duration-300 hover:border-[#FF2A2A]/60 sm:p-6"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                    YOUTUBE CHANNEL 0{idx + 1}
                  </p>
                  <p className="mt-1 font-sans text-base font-semibold text-white transition-colors group-hover:text-[#FF2A2A] sm:text-lg">
                    {ch.name}
                  </p>
                  <p className="font-mono text-[11px] text-white/50">
                    {ch.handle}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF2A2A]" />
              </a>
            ))}
          </div>

          <div className="contact-stagger-item liquid-glass-rack relative z-10 rounded-[24px] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.75)] sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-white/45"
                  >
                    NAME
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Your name"
                    className="min-h-[46px] w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-base text-white placeholder:text-white/25 transition-all focus:border-[#FF2A2A] focus:bg-[#FF2A2A]/[0.02] focus:outline-none sm:text-sm"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#FF2A2A]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-white/45"
                  >
                    EMAIL
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="min-h-[46px] w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-base text-white placeholder:text-white/25 transition-all focus:border-[#FF2A2A] focus:bg-[#FF2A2A]/[0.02] focus:outline-none sm:text-sm"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#FF2A2A]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-[0.2em] text-white/45"
                  >
                    SUBJECT
                  </label>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                    QUICK PRESETS
                  </span>
                </div>
                <div className="mb-3 flex flex-wrap gap-2">
                  {SUBJECT_PRESETS.map((preset) => {
                    const isSelected = form.subject === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, subject: preset }));
                          if (errors.subject) {
                            setErrors((p) => ({ ...p, subject: undefined }));
                          }
                        }}
                        className={`liquid-glass-pill-btn rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-all ${
                          isSelected
                            ? "border-[#FF2A2A] bg-[#FF2A2A]/20 text-white"
                            : "text-white/65 hover:border-white/35 hover:text-white"
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
                  }}
                  placeholder="Project idea, collaboration, or inquiry"
                  className="min-h-[46px] w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-base text-white placeholder:text-white/25 transition-all focus:border-[#FF2A2A] focus:bg-[#FF2A2A]/[0.02] focus:outline-none sm:text-sm"
                />
                {errors.subject && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#FF2A2A]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-white/45"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="Tell me about what you'd like to build or discuss..."
                  className="w-full resize-y rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-base text-white placeholder:text-white/25 transition-all focus:border-[#FF2A2A] focus:bg-[#FF2A2A]/[0.02] focus:outline-none sm:text-sm"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#FF2A2A]">
                    {errors.message}
                  </p>
                )}
              </div>

              {outcome.kind === "sent" && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-400/45 bg-emerald-500/15 p-4 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                  <p>{outcome.message}</p>
                </div>
              )}

              {outcome.kind === "unconfigured" && (
                <div
                  role="alert"
                  className="space-y-3 rounded-2xl border border-[#FF2A2A]/45 bg-[#FF2A2A]/[0.08] p-4 text-sm text-white/90"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF2A2A]" />
                    <div className="space-y-1">
                      <p className="font-semibold text-white">
                        Mail Delivery Service Not Configured
                      </p>
                      <p className="text-xs leading-relaxed text-white/65">
                        {outcome.message}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pl-8">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FF2A2A] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black"
                    >
                      <span>OPEN IN EMAIL APP</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={SITE_CONFIG.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white hover:border-[#FF2A2A]"
                    >
                      <span>DM ON INSTAGRAM</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {outcome.kind === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-rose-400/50 bg-rose-500/15 p-4 text-sm text-rose-100"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
                  <p>{outcome.message}</p>
                </div>
              )}

              <div className="flex flex-col items-stretch justify-between gap-4 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                  VALIDATED CLIENT + SERVER SUBMISSION
                </span>

                <MagneticWrapper strength={0.2} className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full bg-white px-7 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-black transition-all duration-300 hover:bg-[#FF2A2A] hover:text-white hover:shadow-[0_0_28px_rgba(255,42,42,0.45)] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A] sm:w-auto"
                  >
                    <span>{submitting ? "SENDING..." : "SEND MESSAGE"}</span>
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </MagneticWrapper>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
