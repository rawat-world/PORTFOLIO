"use client";

import { useSyncExternalStore } from "react";

const HOVER_CAPABLE_QUERY = "(hover: hover) and (pointer: fine)";
const emptySubscribe = () => () => {};

/**
 * Reports whether the active pointer supports true hover (`hover: hover` +
 * `pointer: fine`). Pass `enabled = false` to skip listening when hover
 * motion is disabled by props.
 */
export const useHoverCapable = (enabled = true): boolean => {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (!enabled || typeof window === "undefined" || !window.matchMedia) {
        return emptySubscribe();
      }
      const mediaQuery = window.matchMedia(HOVER_CAPABLE_QUERY);
      mediaQuery.addEventListener("change", onStoreChange);
      return () => mediaQuery.removeEventListener("change", onStoreChange);
    },
    () =>
      enabled &&
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.(HOVER_CAPABLE_QUERY).matches),
    () => false
  );
};
