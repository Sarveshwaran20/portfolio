"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

type CounterProps = {
  value: number;
  suffix?: string;
  pad?: boolean;
  plain?: boolean;
  duration?: number;
};

function format(value: number, pad?: boolean, plain?: boolean) {
  if (plain) return String(Math.round(value));
  return `${pad ? String(Math.round(value)).padStart(2, "0") : Math.round(value).toLocaleString("en-US")}`;
}

export function Counter({ value, suffix = "", pad, plain, duration = 1700 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;

    let frame = 0;
    const start = performance.now();
    const from = plain ? value - 20 : 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(from + (value - from) * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value, duration, plain]);

  return (
    <span ref={ref} className="tabular-nums">
      {format(display, pad, plain)}
      {suffix}
    </span>
  );
}
