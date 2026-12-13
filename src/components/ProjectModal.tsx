"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import { ProjectPreviewArt } from "./ProjectPreviewArt";
import { GitHubVectorIcon } from "./SocialIcons";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#050404]/85 p-3 backdrop-blur-xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#121010] shadow-[0_25px_90px_rgba(0,0,0,0.9)]"
          >
            <div className="relative h-48 w-full border-b border-white/10 sm:h-64">
              <ProjectPreviewArt variant={project.previewVariant} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#0A0909]/90 text-white backdrop-blur-md transition-colors hover:border-[#FF6B3D] hover:bg-[#E84E24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B3D] sm:right-4 sm:top-4"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:space-y-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#FF6B3D]">
                    PROJECT {project.number}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B2A8A1]">
                    {project.category}
                  </span>
                </div>

                <span
                  className={`border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] ${
                    project.status === "LIVE EXPERIENCE"
                      ? "border-[#E84E24] bg-[#E84E24] text-white"
                      : "border-white/15 bg-white/[0.05] text-[#F8F6F4]"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
                >
                  {project.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#B2A8A1]">
                  {project.fullVision}
                </p>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B2A8A1]">
                  KEY ARCHITECTURAL HIGHLIGHTS
                </p>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#F8F6F4]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B3D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/10 bg-[#0A0909] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F8F6F4]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B2A8A1]/80">
                  {project.status === "CONCEPT ARCHITECTURE"
                    ? "CONCEPT SHOWCASE — NOT CLAIMED AS PUBLICLY DEPLOYED"
                    : "CURRENT EXPERIENCE — EXPLORABLE RIGHT HERE"}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:border-[#FF6B3D] hover:bg-white/5"
                    >
                      <GitHubVectorIcon className="h-4 w-4" />
                      <span>GITHUB</span>
                    </a>
                  )}

                  {project.liveAnchor ? (
                    <a
                      href={project.liveAnchor}
                      onClick={(e) => {
                        e.preventDefault();
                        onClose();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-2 bg-white px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A0909] transition-colors hover:bg-[#E84E24] hover:text-white"
                    >
                      <span>RETURN TO HERO</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        const contact = document.getElementById("contact");
                        if (contact) {
                          const top =
                            contact.getBoundingClientRect().top + window.scrollY;
                          window.scrollTo({ top, behavior: "smooth" });
                        }
                      }}
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C93B14] to-[#E84E24] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-all hover:from-[#E84E24] hover:to-[#FF6B3D]"
                    >
                      <span>DISCUSS THIS CONCEPT</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
