"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePortfolioUI } from "@/components/ui-context";

type CursorMode = "default" | "hover" | "view";

export function CustomCursor() {
  const reduce = useReducedMotion();
  const { overlayOpen } = usePortfolioUI();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);
  const modeRef = useRef<CursorMode>("default");
  const visibleRef = useRef(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 30, mass: 0.45 });
  const ringY = useSpring(y, { stiffness: 320, damping: 30, mass: 0.45 });

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const hover = window.matchMedia("(hover: hover)").matches;
    if (!fine || !hover) return;

    const frame = requestAnimationFrame(() => setEnabled(true));
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const setModeOnce = (next: CursorMode) => {
      if (modeRef.current !== next) {
        modeRef.current = next;
        setMode(next);
      }
    };
    const setVisibleOnce = (next: boolean) => {
      if (visibleRef.current !== next) {
        visibleRef.current = next;
        setVisible(next);
      }
    };

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisibleOnce(true);

      const target = event.target;
      if (!(target instanceof Element)) {
        setModeOnce("default");
        return;
      }

      if (target.closest('[data-cursor="view"]')) {
        setModeOnce("view");
      } else if (
        target.closest(
          'a, button, [role="button"], input, textarea, select, label, [data-cursor="hover"]',
        )
      ) {
        setModeOnce("hover");
      } else {
        setModeOnce("default");
      }
    };

    const handleLeave = () => setVisibleOnce(false);
    const handleEnter = () => setVisibleOnce(true);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [enabled, x, y]);

  // Dialogs get the native cursor back: the custom ring/label would otherwise
  // float above the overlay (e.g. a stale "View" pill after clicking a card).
  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.toggle("has-custom-cursor", !overlayOpen);
  }, [enabled, overlayOpen]);

  if (!enabled || overlayOpen) return null;

  const ringScale = mode === "view" ? 2.2 : mode === "hover" ? 1.55 : 1;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[500]">
      <motion.div
        className="fixed left-0 top-0 -ml-1 -mt-1 size-2 rounded-full bg-accent"
        style={{ x, y }}
        animate={{
          opacity: visible && mode !== "view" ? 1 : 0,
          scale: mode === "hover" ? 1.5 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="fixed left-0 top-0 -ml-[18px] -mt-[18px] flex size-9 items-center justify-center rounded-full border transition-colors duration-300"
        style={{
          x: ringX,
          y: ringY,
          borderColor: mode === "view" ? "transparent" : "var(--accent)",
          backgroundColor:
            mode === "view"
              ? "var(--accent)"
              : mode === "hover"
                ? "color-mix(in srgb, var(--accent) 14%, transparent)"
                : "transparent",
        }}
        animate={{
          scale: ringScale,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          scale: { type: "spring", stiffness: 300, damping: 24 },
          opacity: { duration: 0.2 },
        }}
      >
        <AnimatePresence>
          {mode === "view" && (
            <motion.span
              className="font-mono text-[8px] font-semibold uppercase leading-none tracking-[0.18em] text-accent-ink"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18 }}
            >
              View
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
