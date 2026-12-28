"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { usePortfolioUI } from "@/components/ui-context";

const STORAGE_KEY = "sk-intro-seen";

export function Preloader() {
  const reduce = useReducedMotion();
  const { completeIntro } = usePortfolioUI();
  const [show, setShow] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }

    if (seen || reduce) {
      const id = requestAnimationFrame(() => {
        setDismissed(true);
        setShow(false);
        completeIntro();
      });
      return () => cancelAnimationFrame(id);
    }

    const start = performance.now();
    const duration = 1250;
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const timer = window.setTimeout(() => {
      setShow(false);
      completeIntro();
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* storage can be blocked — the intro still plays once */
      }
    }, 1650);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [reduce, completeIntro]);

  useEffect(() => {
    if (!show) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [show]);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="preloader fixed inset-0 z-[400] flex flex-col justify-between overflow-hidden bg-[#07080a] px-5 py-6 text-[#f3efe7] sm:px-8 sm:py-8"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div
            className="pointer-events-none absolute -right-32 top-1/2 size-[34rem] -translate-y-1/2 rounded-full border border-white/[0.06] bg-[radial-gradient(circle_at_50%_50%,rgba(255,92,43,0.13),transparent_62%)] sm:size-[46rem]"
          />
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />

          <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-white/45 sm:text-[11px]">
            <span>Portfolio — 2026</span>
            <span className="hidden sm:inline">Coimbatore, India</span>
            <span>11.01° N</span>
          </div>

          <div className="relative">
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#ff5c2b] sm:mb-7 sm:text-xs">
              Software &amp; Game Developer
            </p>
            <div className="overflow-hidden pb-1">
              <motion.h2
                className="text-[clamp(2.35rem,9.2vw,8.5rem)] font-medium uppercase leading-[0.88] tracking-[-0.055em]"
                initial={{ y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              >
                Sarveshwaran
              </motion.h2>
            </div>
            <div className="overflow-hidden pb-2">
              <motion.p
                className="pl-[10vw] font-serif text-[clamp(2.9rem,11vw,10.5rem)] italic leading-[0.85] tracking-[-0.03em] text-[#ff5c2b]"
                initial={{ y: "112%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.95,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                Krishnan
              </motion.p>
            </div>
          </div>

          <div className="relative flex items-center gap-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/55">
              Loading signal
            </span>
            <div className="h-px flex-1 overflow-hidden bg-white/15">
              <div
                className="h-full bg-[#ff5c2b] transition-[width] duration-100 ease-linear"
                style={{ width: `${count}%` }}
              />
            </div>
            <span className="w-10 text-right font-mono text-xs tabular-nums text-white/80">
              {String(count).padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
