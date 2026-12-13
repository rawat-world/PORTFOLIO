"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  warm: boolean;
}

/**
 * Lightweight 60fps canvas ambient ember & dust particle overlay.
 * Automatically disabled when prefers-reduced-motion is enabled.
 */
export function EmberParticles({ density = 28 }: { density?: number }) {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const isTablet = width >= 768 && width < 1024;
    const count = isMobile
      ? Math.max(8, Math.round(density * 0.35))
      : isTablet
        ? Math.max(14, Math.round(density * 0.6))
        : density;

    const frameInterval = isMobile || isTablet ? 33 : 16;
    let lastDraw = 0;

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.45 + 0.15),
      alpha: Math.random() * 0.45 + 0.15,
      warm: Math.random() > 0.35,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const render = (now: number) => {
      if (document.visibilityState === "hidden") {
        animId = 0;
        return;
      }

      if (now - lastDraw >= frameInterval) {
        lastDraw = now;
        ctx.clearRect(0, 0, width, height);

        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.warm
            ? `rgba(255, 130, 75, ${p.alpha})`
            : `rgba(255, 255, 255, ${p.alpha * 0.85})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible" && animId === 0) {
        animId = requestAnimationFrame(render);
      }
    };

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] opacity-70"
    />
  );
}
