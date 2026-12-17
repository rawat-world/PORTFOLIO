"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG, YOUTUBE_CHANNELS } from "@/data/portfolio";
import {
  ArchitecturalGridOverlay,
  SpotlightCard,
} from "./InteractivePrimitives";
import { SectionHeader } from "./SectionHeader";
import {
  GitHubVectorIcon,
  InstagramVectorIcon,
  YouTubeVectorIcon,
} from "./SocialIcons";

gsap.registerPlugin(ScrollTrigger);

export function SocialSection() {
  const prefersReducedMotion = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);

  const cards = [
    {
      id: "instagram",
      platform: "INSTAGRAM",
      title: SITE_CONFIG.instagram.handle,
      subtitle: "Creative updates, reels, and direct visual connection",
      href: SITE_CONFIG.instagram.url,
      external: true,
      icon: InstagramVectorIcon,
    },
    {
      id: "yt-1",
      platform: "YOUTUBE 01",
      title: YOUTUBE_CHANNELS[0].name,
      subtitle: `${YOUTUBE_CHANNELS[0].handle} — Live gaming & media`,
      href: YOUTUBE_CHANNELS[0].url,
      external: true,
      icon: YouTubeVectorIcon,
    },
    {
      id: "yt-2",
      platform: "YOUTUBE 02",
      title: YOUTUBE_CHANNELS[1].name,
      subtitle: `${YOUTUBE_CHANNELS[1].handle} — Free Fire & highlights`,
      href: YOUTUBE_CHANNELS[1].url,
      external: true,
      icon: YouTubeVectorIcon,
    },
    {
      id: "email",
      platform: "DIRECT EMAIL",
      title: SITE_CONFIG.contactEmail,
      subtitle: "Reach out directly or use the inquiry form below",
      href: `mailto:${SITE_CONFIG.contactEmail}`,
      external: false,
      icon: Mail,
    },
  ];

  if (SITE_CONFIG.githubUrl) {
    cards.push({
      id: "github",
      platform: "GITHUB",
      title: "GITHUB PROFILE",
      subtitle: "Source repositories and code experiments",
      href: SITE_CONFIG.githubUrl,
      external: true,
      icon: GitHubVectorIcon,
    });
  }

  useEffect(() => {
    if (prefersReducedMotion || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".social-platform-card",
        { y: 28, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.58,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="social"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0A0A0C] py-16 sm:py-24 lg:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-20" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[520px] -translate-x-1/2 rounded-full sm:h-[360px] sm:w-[620px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,42,42,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="DIGITAL PRESENCE"
          headingLeading="CONNECT ACROSS"
          headingAccent="platforms."
          description="Follow my creative channels, gaming content, and digital experiments across official platforms."
          tone="dark"
        />

        <div className="relative mt-10 sm:mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-[#FF2A2A]/[0.08] blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 top-6 h-56 w-56 rounded-full bg-white/[0.06] blur-[90px]"
          />
          <div
            ref={gridRef}
            className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
          >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <a
                key={card.id}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className="social-platform-card block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A]"
              >
                <SpotlightCard
                  enableTilt
                  cursorLabel="OPEN"
                  spotlightColor="rgba(255, 42, 42, 0.2)"
                  className="liquid-glass-card flex h-full flex-col justify-between rounded-[20px] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF2A2A]/60 sm:p-6"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.15] bg-white/[0.04] text-[#FF2A2A] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#FF2A2A] group-hover:bg-[#FF2A2A] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>

                      <ArrowUpRight className="h-5 w-5 text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF2A2A]" />
                    </div>

                    <p className="mt-6 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF2A2A]">
                      {card.platform}
                    </p>
                    <h3 className="mt-1.5 break-words font-sans text-lg font-bold text-white transition-colors group-hover:text-[#FF2A2A]">
                      {card.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-white/50">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/[0.08] pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 transition-colors group-hover:text-white">
                      {card.external ? "OPEN EXTERNAL LINK" : "SEND DIRECT EMAIL"}
                    </span>
                    <span className="liquid-glass-pill-btn rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white/75 group-hover:border-[#FF2A2A]/60 group-hover:text-[#FF2A2A]">
                      {card.external ? "VISIT" : "MAIL"}
                    </span>
                  </div>
                </SpotlightCard>
              </a>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
