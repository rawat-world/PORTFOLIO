"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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

export function ContactSection() {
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
      className="relative border-t border-white/15 bg-[#1B0502] py-24 sm:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#D94318]/20 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="07"
          eyebrow="DIRECT COLLABORATION"
          headingLeading="HAVE AN IDEA?"
          headingAccent="LET'S BUILD IT."
          description="Have a project, collaboration idea, or something interesting to discuss? Let's connect."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            <SpotlightCard className="border border-white/15 bg-[#260803] p-6">
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF6235]">
                  <Mail className="h-3.5 w-3.5" />
                  DIRECT EMAIL
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 border border-white/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5E8DF] transition-colors hover:border-[#FF6235] hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-[#FF6235]" />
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
                className="relative z-10 mt-3 block break-all font-heading text-lg font-semibold text-white transition-colors hover:text-[#FF6235]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </SpotlightCard>

            <a
              href={SITE_CONFIG.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border border-white/15 bg-[#260803] p-6 transition-all duration-300 hover:border-[#FF6235] hover:bg-[#310B05]"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5E8DF]/65">
                  INSTAGRAM
                </p>
                <p className="mt-1 font-heading text-lg font-semibold text-white group-hover:text-[#FF6235]">
                  {SITE_CONFIG.instagram.handle}
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#F5E8DF]/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>

            {YOUTUBE_CHANNELS.map((ch, idx) => (
              <a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-white/15 bg-[#260803] p-6 transition-all duration-300 hover:border-[#FF6235] hover:bg-[#310B05]"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5E8DF]/65">
                    YOUTUBE CHANNEL 0{idx + 1}
                  </p>
                  <p className="mt-1 font-heading text-lg font-semibold text-white group-hover:text-[#FF6235]">
                    {ch.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#F5E8DF]/70">
                    {ch.handle}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#F5E8DF]/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            ))}
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="border border-white/15 bg-[#260803] p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5E8DF]/85"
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
                    className="w-full border border-white/20 bg-[#170402] px-4 py-3 text-sm text-white placeholder:text-[#F5E8DF]/35 transition-colors focus:border-[#FF6235] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#FF6235]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5E8DF]/85"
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
                    className="w-full border border-white/20 bg-[#170402] px-4 py-3 text-sm text-white placeholder:text-[#F5E8DF]/35 transition-colors focus:border-[#FF6235] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#FF6235]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5E8DF]/85"
                >
                  SUBJECT
                </label>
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
                  className="w-full border border-white/20 bg-[#170402] px-4 py-3 text-sm text-white placeholder:text-[#F5E8DF]/35 transition-colors focus:border-[#FF6235] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#FF6235]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5E8DF]/85"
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
                  className="w-full resize-y border border-white/20 bg-[#170402] px-4 py-3 text-sm text-white placeholder:text-[#F5E8DF]/35 transition-colors focus:border-[#FF6235] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#FF6235]">
                    {errors.message}
                  </p>
                )}
              </div>

              {outcome.kind === "sent" && (
                <div
                  role="status"
                  className="flex items-start gap-3 border border-emerald-400/45 bg-emerald-500/15 p-4 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                  <p>{outcome.message}</p>
                </div>
              )}

              {outcome.kind === "unconfigured" && (
                <div
                  role="alert"
                  className="space-y-3 border border-[#FF6235]/55 bg-[#D94318]/18 p-4 text-sm text-[#F5E8DF]"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6235]" />
                    <div className="space-y-1">
                      <p className="font-semibold text-white">
                        Mail Delivery Service Not Configured
                      </p>
                      <p className="text-xs leading-relaxed text-[#F5E8DF]/90">
                        {outcome.message}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pl-8">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 border border-white/30 bg-[#D94318] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white hover:bg-white hover:text-[#260803]"
                    >
                      <span>OPEN IN EMAIL APP</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={SITE_CONFIG.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-white/25 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white hover:border-white"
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
                  className="flex items-start gap-3 border border-rose-400/50 bg-rose-500/15 p-4 text-sm text-rose-100"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
                  <p>{outcome.message}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5E8DF]/60">
                  VALIDATED CLIENT + SERVER SUBMISSION
                </span>

                <MagneticWrapper strength={0.2}>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex items-center gap-3 bg-[#D94318] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-white transition-all duration-300 hover:bg-white hover:text-[#260803] hover:shadow-[0_0_32px_rgba(255,98,53,0.45)] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>{submitting ? "SENDING..." : "SEND MESSAGE"}</span>
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </MagneticWrapper>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
