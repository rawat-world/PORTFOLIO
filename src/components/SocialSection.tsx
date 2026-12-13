"use client";

import { motion } from "framer-motion";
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

export function SocialSection() {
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

  return (
    <section
      id="social"
      className="relative border-t border-white/20 bg-gradient-to-br from-[#F05225] via-[#D94318] to-[#B7310D] py-24 sm:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-55" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="DIGITAL PRESENCE"
          headingLeading="CONNECT ACROSS"
          headingAccent="PLATFORMS."
          description="Follow my creative channels, gaming content, and digital experiments across official platforms."
          tone="orange"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.a
                key={card.id}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5 }}
                className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <SpotlightCard
                  enableTilt
                  cursorLabel="OPEN"
                  spotlightColor="rgba(255, 255, 255, 0.14)"
                  className="flex h-full flex-col justify-between border border-white/20 bg-[#260803] p-6 shadow-[0_18px_50px_rgba(38,8,3,0.4)] transition-all duration-300 hover:border-white hover:bg-[#1B0502]"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center border border-white/20 bg-[#D94318]/25 text-white transition-all duration-300 group-hover:scale-110 group-hover:border-white group-hover:bg-[#D94318]">
                        <Icon className="h-5 w-5" />
                      </span>

                      <ArrowUpRight className="h-5 w-5 text-[#F5E8DF]/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </div>

                    <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF6235]">
                      {card.platform}
                    </p>
                    <h3 className="mt-1.5 break-words font-heading text-lg font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#F5E8DF]/80">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 border-t border-white/15 pt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5E8DF]/70 transition-colors group-hover:text-white">
                    {card.external ? "OPEN EXTERNAL LINK" : "SEND DIRECT EMAIL"}
                  </div>
                </SpotlightCard>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
