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
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#140301]/85 p-4 backdrop-blur-xl sm:p-6"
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
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/25 bg-[#260803] shadow-[0_25px_90px_rgba(0,0,0,0.85)]"
          >
            <div className="relative h-56 w-full border-b border-white/15 sm:h-64">
              <ProjectPreviewArt variant={project.previewVariant} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-white/25 bg-[#1B0502]/90 text-white backdrop-blur-md transition-colors hover:border-white hover:bg-[#D94318] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#FF6235]">
                    PROJECT {project.number}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5E8DF]/75">
                    {project.category}
                  </span>
                </div>

                <span
                  className={`border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] ${
                    project.status === "LIVE EXPERIENCE"
                      ? "border-[#FF6235] bg-[#D94318] text-white"
                      : "border-white/20 bg-white/[0.06] text-[#F5E8DF]"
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
                <p className="mt-3 text-base leading-relaxed text-[#F5E8DF]/90">
                  {project.fullVision}
                </p>
              </div>

              <div className="space-y-3 border-t border-white/15 pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5E8DF]/75">
                  KEY ARCHITECTURAL HIGHLIGHTS
                </p>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-white/95"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6235]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/15 bg-[#1B0502] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5E8DF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5E8DF]/65">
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
                      className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:border-white hover:bg-white/10"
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
                      className="inline-flex items-center gap-2 bg-white px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#260803] transition-colors hover:bg-[#D94318] hover:text-white"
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
                      className="inline-flex items-center gap-2 bg-[#D94318] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#F05225]"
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
