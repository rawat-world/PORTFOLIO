"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { MagneticWrapper } from "./InteractivePrimitives";
import { NAV_ITEMS, SITE_CONFIG, YOUTUBE_CHANNELS } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    if (id === "home") {
      scrollToTop();
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-[#120301] pt-20 pb-8">
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 border-b border-white/15 pb-14 md:grid-cols-12"
        >
          <div className="space-y-4 md:col-span-5">
            <BrandMark />
            <p className="max-w-sm text-sm leading-relaxed text-[#F5E8DF]/80">
              {SITE_CONFIG.tagline} A personal digital studio exploring web
              development, artificial intelligence, and creative visual media.
            </p>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="inline-block font-mono text-xs tracking-[0.14em] text-[#FF6235] transition-colors hover:text-white"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FF6235]">
              NAVIGATION
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5E8DF]/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 md:col-span-3 md:items-end">
            <div className="space-y-2 md:text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FF6235]">
                OFFICIAL LINKS
              </p>
              <div className="flex flex-col gap-1.5 font-mono text-xs text-[#F5E8DF]/80">
                <a
                  href={SITE_CONFIG.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Instagram ({SITE_CONFIG.instagram.handle})
                </a>
                {YOUTUBE_CHANNELS.map((ch) => (
                  <a
                    key={ch.id}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {ch.name}
                  </a>
                ))}
              </div>
            </div>

            <MagneticWrapper strength={0.22}>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex w-fit items-center gap-2 border border-white/25 bg-[#D94318] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-[#260803]"
              >
                <span>BACK TO TOP</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </MagneticWrapper>
          </div>
        </motion.div>

        <div className="relative mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5E8DF]/60">
            ©2026 RAWAT — CREATIVE DEVELOPER &amp; DIGITAL CREATOR
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5E8DF]/60">
            BUILT WITH NEXT.JS &amp; MOTION
          </p>
        </div>

        <div
          aria-hidden="true"
          className="mt-10 overflow-hidden text-center select-none"
        >
          <motion.p
            initial={{ y: "60%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(4.8rem,22vw,16.5rem)] font-bold uppercase leading-[0.78] tracking-[-0.04em] text-[#D94318]/25"
          >
            RAWAT
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
