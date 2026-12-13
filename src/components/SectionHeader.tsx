"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  headingLeading: string;
  headingAccent?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "orange";
}

export function SectionHeader({
  index,
  eyebrow,
  headingLeading,
  headingAccent,
  description,
  align = "left",
  tone = "dark",
}: SectionHeaderProps) {
  const centered = align === "center";
  const isOrange = tone === "orange";

  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`mb-4 inline-flex items-center gap-3 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span
          className={`h-2 w-2 ${
            isOrange
              ? "bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
              : "bg-[#FF6235] shadow-[0_0_12px_rgba(255,98,53,0.9)]"
          }`}
        />
        <span
          className={`font-mono text-[11px] uppercase tracking-[0.26em] ${
            isOrange ? "text-[#F5E8DF]" : "text-[#F5E8DF]/85"
          }`}
        >
          {index} — {eyebrow}
        </span>
      </motion.div>

      <div className="overflow-hidden">
        <motion.h2
          initial={{ y: "100%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(2.5rem,5.8vw,4.75rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-white"
        >
          {headingLeading}{" "}
          {headingAccent && (
            <span
              className={
                isOrange
                  ? "text-[#260803]"
                  : "bg-gradient-to-r from-[#FF6235] via-[#F05225] to-[#F5E8DF] bg-clip-text text-transparent"
              }
            >
              {headingAccent}
            </span>
          )}
        </motion.h2>
      </div>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isOrange ? "text-white/90" : "text-[#F5E8DF]/85"
          } ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
