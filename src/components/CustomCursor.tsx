"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const emptySubscribe = () => () => {};

function useFinePointer(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => window.matchMedia("(pointer: fine)").matches,
    () => false
  );
}

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const enabled = finePointer && !prefersReducedMotion;

  const [cursorState, setCursorState] = useState<{
    visible: boolean;
    hovering: boolean;
    label: string | null;
  }>({ visible: false, hovering: false, label: null });

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 300, damping: 28, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 300, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);

      const target = event.target as HTMLElement | null;
      const labeledEl = target?.closest<HTMLElement>("[data-cursor-label]");
      const label = labeledEl?.getAttribute("data-cursor-label") || null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="hover"]'
      );
      const hovering = Boolean(interactive || label);

      setCursorState((prev) => {
        if (prev.visible && prev.hovering === hovering && prev.label === label) {
          return prev;
        }
        return { visible: true, hovering, label };
      });
    };

    const handleLeave = () => {
      cursorX.set(-100);
      cursorY.set(-100);
      setCursorState((prev) =>
        !prev.visible && !prev.hovering && prev.label === null
          ? prev
          : { visible: false, hovering: false, label: null }
      );
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorX, cursorY, enabled]);

  if (!enabled || !cursorState.visible) return null;

  const hasLabel = Boolean(cursorState.label);

  return (
    <>
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hasLabel ? 92 : cursorState.hovering ? 48 : 34,
          height: hasLabel ? 32 : cursorState.hovering ? 48 : 34,
          borderColor:
            hasLabel || cursorState.hovering
              ? "rgba(255, 42, 42, 0.9)"
              : "rgba(255, 255, 255, 0.36)",
          backgroundColor: hasLabel
            ? "rgba(10, 10, 14, 0.88)"
            : cursorState.hovering
              ? "rgba(255, 42, 42, 0.14)"
              : "rgba(255, 255, 255, 0.03)",
          boxShadow: hasLabel
            ? "inset 0 1px 0 rgba(255, 255, 255, 0.4), 0 8px 24px rgba(0, 0, 0, 0.55)"
            : cursorState.hovering
              ? "inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 0 18px rgba(255, 42, 42, 0.28)"
              : "inset 0 1px 0 rgba(255, 255, 255, 0.25)",
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed left-0 top-0 z-[95] hidden items-center justify-center rounded-full border backdrop-blur-md md:flex"
        aria-hidden="true"
      >
        {hasLabel ? (
          <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-white">
            <span className="h-1 w-1 rounded-full bg-[#FF2A2A]" />
            <span>{cursorState.label}</span>
          </span>
        ) : (
          <span className="h-[1px] w-2 bg-white/30 transition-opacity" />
        )}
      </motion.div>

      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hasLabel ? 0 : cursorState.hovering ? 0.55 : 1,
          opacity: hasLabel ? 0 : 1,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[96] hidden h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,42,42,0.9)] md:block"
        aria-hidden="true"
      />
    </>
  );
}
