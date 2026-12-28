"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  depth: number;
};

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isLight = resolvedTheme === "light";
    const rgb = isLight ? "21, 21, 23" : "243, 239, 231";
    const accent = isLight ? "198, 59, 18" : "255, 92, 43";

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const density = Math.min(112, Math.max(38, Math.round((width * height) / 15500)));
      particles = Array.from({ length: density }, (_, index) => {
        const depth = 0.45 + ((index * 37) % 100) / 160;
        return {
          x: ((index * 197.3 + 53) % 1000) / 1000 * width,
          y: ((index * 311.7 + 17) % 1000) / 1000 * height,
          vx: (((index * 73) % 100) / 100 - 0.5) * 0.24 * depth,
          vy: (((index * 41) % 100) / 100 - 0.5) * 0.24 * depth,
          r: (0.7 + ((index * 13) % 10) / 9) * depth,
          depth,
        };
      });
    };

    const lineRgb = (alpha: number, color = rgb) => `rgba(${color}, ${alpha})`;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft accent nebula near the portrait side.
      const glowX = width * (width > 900 ? 0.74 : 0.68);
      const glowY = height * 0.46;
      const glowRadius = Math.min(width, height) * 0.55;
      const gradient = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowRadius);
      gradient.addColorStop(
        0,
        `rgba(${accent}, ${isLight ? 0.075 : 0.11})`,
      );
      gradient.addColorStop(1, `rgba(${accent}, 0)`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      const maxDist = width > 900 ? 138 : 104;

      // Links between particles.
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDist * maxDist) {
            const dist = Math.sqrt(distSq);
            const alpha =
              (1 - dist / maxDist) * (isLight ? 0.16 : 0.17) * Math.min(a.depth, b.depth);
            ctx.strokeStyle = lineRgb(alpha);
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Pointer links + highlight.
      if (pointer.active) {
        const pointerRadius = width > 900 ? 185 : 130;
        for (const particle of particles) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < pointerRadius) {
            const alpha = (1 - dist / pointerRadius) * 0.55;
            ctx.strokeStyle = lineRgb(alpha, accent);
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(particle.x, particle.y);
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = lineRgb(0.9, accent);
        ctx.fill();
      }

      // Nodes.
      for (const particle of particles) {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fillStyle = lineRgb((isLight ? 0.4 : 0.46) * particle.depth);
        ctx.fill();
      }
    };

    const step = () => {
      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;
        if (particle.y < -10) particle.y = height + 10;
        if (particle.y > height + 10) particle.y = -10;
      }
      draw();
      if (visible) raf = requestAnimationFrame(step);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce) {
        draw();
        return;
      }
      if (visible) raf = requestAnimationFrame(step);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= -100 &&
        pointer.x <= rect.width + 100 &&
        pointer.y >= -100 &&
        pointer.y <= rect.height + 100;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onResize = () => {
      setup();
      if (reduce) draw();
    };

    setup();
    start();

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          start();
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else if (visible) {
        start();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, [reduce, resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
