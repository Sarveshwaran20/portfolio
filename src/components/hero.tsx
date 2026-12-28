"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  Clock,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { usePortfolioUI } from "@/components/ui-context";
import { HeroCanvas } from "@/components/hero-canvas";
import { BrandIcon, type BrandName } from "@/components/ui/brand-icons";
import { Magnetic } from "@/components/ui/magnetic";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SOCIALS: Array<{ name: BrandName; label: string; href: string }> = [
  { name: "github", label: "GitHub", href: PROFILE.github },
  { name: "linkedin", label: "LinkedIn", href: PROFILE.linkedin },
  { name: "x", label: "X", href: PROFILE.x },
  { name: "threads", label: "Threads", href: PROFILE.threads },
];

function getIstTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function Hero() {
  const reduce = useReducedMotion();
  const { introDone } = usePortfolioUI();
  const ready = Boolean(reduce) || introDone;
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const update = () => setTime(getIstTime());
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  // NOTE: `useReducedMotion()` only resolves to `true` after hydration on the
  // client, so the animate target must always be explicit. Dropping the props
  // for reduced motion would leave elements stuck at their hidden `initial`
  // values (e.g. opacity 0 / translateY(116%)).
  const fade = (delay: number, y = 20) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: {
      opacity: reduce ? 1 : ready ? 1 : 0,
      y: reduce ? 0 : ready ? 0 : y,
    },
    transition: reduce ? { duration: 0 } : { duration: 0.85, delay, ease: EASE },
  });

  const line = (delay: number) => ({
    initial: reduce ? false : { y: "116%" },
    animate: { y: reduce ? "0%" : ready ? "0%" : "116%" },
    transition: reduce ? { duration: 0 } : { duration: 1, delay, ease: EASE },
  });

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[68px] md:pt-[78px]"
    >
      <HeroCanvas />
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(85%_75%_at_50%_40%,black_15%,transparent_100%)]"
      />

      <div className="container-x relative z-10 flex flex-1 flex-col">
        <div className="grid flex-1 items-center gap-10 pb-10 pt-10 sm:pt-14 xl:grid-cols-12 xl:gap-6 xl:pb-12 xl:pt-10">
          {/* Copy */}
          <div className="xl:col-span-7">
            <motion.div
              {...fade(0.05, 14)}
              className="flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 py-1.5 pl-2.5 pr-3.5 backdrop-blur-md">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg/85">
                  Software &amp; Game Developer
                </span>
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-subtle sm:inline">
                / Full-Stack · AI · Security
              </span>
            </motion.div>

            <h1 className="mt-7 text-[clamp(2.2rem,11vw,4.4rem)] font-medium leading-[0.94] tracking-[-0.055em] text-fg sm:mt-8 sm:text-[clamp(2.8rem,10.6vw,5.2rem)] xl:text-[clamp(3.5rem,6.3vw,5.9rem)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span {...line(0.12)} className="block will-change-transform">
                  I build systems
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span {...line(0.22)} className="block will-change-transform">
                  that turn noise
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span
                  {...line(0.32)}
                  className="block whitespace-nowrap will-change-transform"
                >
                  into{" "}
                  <em className="pr-[0.06em] font-serif text-[1.14em] font-normal italic leading-[0.8] tracking-[-0.025em] text-accent">
                    signal.
                  </em>
                </motion.span>
              </span>
            </h1>

            <motion.p
              {...fade(0.46)}
              className="mt-7 max-w-[55ch] text-[15.5px] leading-[1.75] text-muted sm:text-[17px]"
            >
              I&apos;m{" "}
              <span className="font-medium text-fg">Sarveshwaran Krishnan</span>{" "}
              — a developer from Coimbatore who builds across the stack. From
              real-time data platforms and AI tooling to security systems and
              playable worlds, I turn complex problems into clear, fast
              interfaces.
            </motion.p>

            <motion.div
              {...fade(0.56)}
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9"
            >
              <Magnetic className="inline-flex" strength={0.18}>
                <a
                  href="#work"
                  className="group inline-flex h-[52px] items-center gap-3 rounded-full bg-accent pl-6 pr-2 text-sm font-semibold text-accent-ink transition-colors duration-300 hover:bg-accent-strong"
                >
                  Explore selected work
                  <span className="flex size-9 items-center justify-center rounded-full bg-accent-ink/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5">
                    <ArrowDown className="size-4" strokeWidth={2.2} />
                  </span>
                </a>
              </Magnetic>
              <Magnetic className="inline-flex" strength={0.14}>
                <a
                  href={PROFILE.resume}
                  download="Sarveshwaran-Krishnan-Resume.pdf"
                  className="group inline-flex h-[52px] items-center gap-2.5 rounded-full border border-line-strong bg-surface/40 px-6 text-sm font-medium text-fg backdrop-blur-md transition-colors duration-300 hover:border-fg/40 hover:bg-surface"
                >
                  <Download
                    className="size-4 text-muted transition-colors group-hover:text-accent"
                    strokeWidth={1.8}
                  />
                  Download résumé
                </a>
              </Magnetic>
            </motion.div>

            <motion.div
              {...fade(0.66)}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <span className="label-mono text-subtle">Find me on</span>
              <div className="flex items-center gap-1.5">
                {SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="flex size-9 items-center justify-center rounded-full border border-line bg-surface/40 text-muted backdrop-blur-md transition-all duration-300 hover:border-line-strong hover:text-fg"
                  >
                    <BrandIcon name={social.name} className="size-[15px]" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Portrait centerpiece */}
          <motion.div
            {...fade(0.42, 30)}
            className="relative xl:col-span-5"
          >
            <div className="relative mx-auto aspect-square w-full max-w-[310px] sm:max-w-[380px] xl:max-w-[450px]">
              <div
                aria-hidden="true"
                className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_50%_50%,color-mix(in_srgb,var(--accent)_38%,transparent),transparent_68%)] opacity-70 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-[3%] rounded-full border border-line"
              />
              <div
                aria-hidden="true"
                className="absolute inset-[11%] rounded-full border border-dashed border-line-strong"
                style={{ animation: "cover-spin 70s linear infinite" }}
              />

              {/* Orbit ring with satellite */}
              <svg
                aria-hidden="true"
                viewBox="0 0 500 500"
                className="absolute inset-0 h-full w-full"
                style={{ animation: "cover-spin 26s linear infinite" }}
              >
                <circle
                  cx="250"
                  cy="250"
                  r="238"
                  fill="none"
                  stroke="var(--line-strong)"
                  strokeWidth="0.8"
                  strokeDasharray="1 9"
                />
                <circle cx="250" cy="12" r="13" fill="var(--accent)" opacity="0.18" />
                <circle cx="250" cy="12" r="5.5" fill="var(--accent)" />
              </svg>

              {/* Tilted orbit */}
              <svg
                aria-hidden="true"
                viewBox="0 0 500 500"
                className="absolute inset-0 h-full w-full"
              >
                <ellipse
                  cx="250"
                  cy="250"
                  rx="238"
                  ry="118"
                  fill="none"
                  stroke="var(--line)"
                  strokeWidth="1"
                  transform="rotate(-28 250 250)"
                />
                <circle cx="401" cy="54" r="3.4" fill="var(--cool)" />
              </svg>

              {/* Portrait */}
              <div className="absolute inset-[14%] overflow-hidden rounded-full border border-line-strong bg-surface-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
                <Image
                  src={PROFILE.avatar}
                  alt="Portrait of Sarveshwaran Krishnan"
                  fill
                  priority
                  sizes="(min-width: 1280px) 450px, (min-width: 640px) 380px, 80vw"
                  className="object-cover object-center contrast-[1.03] saturate-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16),inset_0_-40px_70px_rgba(0,0,0,0.35)]"
                />
              </div>

              {/* Accent arc */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
                style={{ animation: "cover-spin 18s linear infinite reverse" }}
              >
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="0.65"
                  strokeLinecap="round"
                  strokeDasharray="46 218"
                  transform="rotate(-72 50 50)"
                />
              </svg>

              {/* Floating badge — top right */}
              <motion.div
                animate={reduce ? { y: 0 } : ready ? { y: [0, -7, 0] } : { y: 0 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : {
                        duration: 5.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1.6,
                      }
                }
                className="absolute right-[-4px] top-[5%] z-20 flex items-center gap-2.5 rounded-2xl border border-line-strong bg-surface/85 px-3 py-2.5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:right-[-10px] sm:gap-3 sm:px-3.5"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Sparkles className="size-4" strokeWidth={1.8} />
                </span>
                <span className="leading-tight">
                  <span className="block font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">
                    Published on
                  </span>
                  <span className="mt-0.5 block text-[12px] font-semibold text-fg sm:text-[13px]">
                    VS Code Marketplace
                  </span>
                </span>
              </motion.div>

              {/* Floating badge — bottom left clock */}
              <div className="absolute bottom-[5%] left-[-6px] z-20 flex items-center gap-3 rounded-2xl border border-line-strong bg-surface/85 px-3.5 py-2.5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:left-[-14px] sm:px-4 sm:py-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-muted">
                  <Clock className="size-4" strokeWidth={1.7} />
                </span>
                <span className="leading-tight">
                  <span className="block font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">
                    Coimbatore · IST
                  </span>
                  <span className="mt-0.5 block font-mono text-[13px] font-medium tabular-nums tracking-[0.06em] text-fg sm:text-sm">
                    {time}
                  </span>
                </span>
              </div>

              {/* Rotating seal */}
              <div className="absolute bottom-[1%] right-[2%] z-20 hidden size-[86px] items-center justify-center rounded-full border border-line-strong bg-bg/90 shadow-xl backdrop-blur-md sm:flex xl:size-[96px]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  className="absolute inset-0 h-full w-full"
                  style={{ animation: "cover-spin 24s linear infinite" }}
                >
                  <defs>
                    <path
                      id="hero-seal-path"
                      d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                    />
                  </defs>
                  <text
                    fill="var(--muted)"
                    fontSize="9.2"
                    fontFamily="var(--font-mono)"
                    letterSpacing="1.7"
                  >
                    <textPath href="#hero-seal-path">
                      SOFTWARE · AI · SECURITY · GAMES ·
                    </textPath>
                  </text>
                </svg>
                <span className="size-2.5 rotate-45 bg-accent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Meta strip */}
      <motion.div
        {...fade(0.78, 0)}
        className="relative z-10 border-t border-line/80 bg-bg/30 backdrop-blur-[2px]"
      >
        <div className="container-x flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4 font-mono text-[10px] uppercase tracking-[0.15em] text-muted sm:text-[10.5px]">
          <span className="flex items-center gap-2">
            <MapPin className="size-3.5 text-accent" strokeWidth={1.8} />
            Coimbatore, India · 11.01° N
          </span>
          <span className="hidden items-center gap-2 md:flex">
            <span className="animate-pulse-dot size-1.5 rounded-full bg-accent" />
            Building since 2020
          </span>
          <span className="flex items-center gap-2">
            Local time
            <span className="tabular-nums text-fg">{time}</span>
          </span>
          <a
            href="#work"
            className="group hidden items-center gap-2.5 text-fg transition-colors duration-300 hover:text-accent xl:flex"
          >
            <span className="relative block h-5 w-px overflow-hidden bg-line-strong">
              <span className="animate-scroll-line absolute inset-0 block bg-accent" />
            </span>
            Scroll to explore
            <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
