"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  GitCommitHorizontal,
  Radio,
  Sparkles,
} from "lucide-react";
import dailySignalData from "@/data/daily-signal.json";
import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { BrandIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";

type SignalEntry = {
  id: string;
  sequence: number;
  date: string;
  category: string;
  title: string;
  note: string;
  metricLabel: string;
  metricValue: string;
  repoSpotlight: string;
};

type DailySignalPayload = {
  username: string;
  updatedAt: string;
  streakDays: number;
  github: {
    publicRepos: number;
    followers: number;
    totalStars: number;
    latestRepo: {
      name: string;
      description: string;
      language: string;
      url: string;
      pushedAt: string;
    };
    topLanguages: string[];
  };
  entries: SignalEntry[];
};

const DATA = dailySignalData as DailySignalPayload;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function formatShortDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function DailySignalSection() {
  const reduce = useReducedMotion();
  const entries = DATA.entries.slice(0, 5);
  const [selectedId, setSelectedId] = useState(entries[0]?.id ?? "");

  const active =
    entries.find((entry) => entry.id === selectedId) ?? entries[0];

  if (!active) return null;

  return (
    <section
      id="signal"
      className="section-pad relative overflow-hidden border-t border-line bg-bg-elev"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 size-[32rem] rounded-full bg-accent opacity-[0.06] blur-[120px]"
      />
      <div className="container-x relative">
        <SectionHeading
          index="04"
          eyebrow="Daily signal"
          title={
            <>
              Something new,{" "}
              <em className="font-serif font-normal italic tracking-[-0.025em] text-accent">
                committed
              </em>{" "}
              every day.
            </>
          }
          description="An automated daily engineering dispatch and GitHub telemetry snapshot — refreshed once a day by GitHub Actions at 08:00 IST."
        />

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Left: Daily Dispatch Card */}
          <Reveal className="lg:col-span-7">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-surface p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Radio className="size-4" strokeWidth={1.9} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      Signal #{String(active.sequence).padStart(3, "0")}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {active.category} · {active.date}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/50 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                  <span className="animate-pulse-dot size-1.5 rounded-full bg-accent" />
                  Daily cron · 08:00 IST
                </span>
              </div>

              <div className="relative my-auto py-7 sm:py-8">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: reduce ? 0.01 : 0.28, ease: EASE }}
                  >
                    <h3 className="text-[clamp(1.75rem,3.4vw,2.6rem)] font-medium leading-[1.06] tracking-[-0.04em] text-fg">
                      {active.title}
                    </h3>
                    <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.78] text-muted">
                      {active.note}
                    </p>

                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-line bg-bg/45 p-4">
                        <p className="label-mono text-subtle">
                          {active.metricLabel}
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-fg">
                          {active.metricValue}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-line bg-bg/45 p-4">
                        <p className="label-mono text-subtle">
                          Related build
                        </p>
                        <a
                          href={`${PROFILE.github}/${active.repoSpotlight}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
                        >
                          {active.repoSpotlight}
                          <ArrowUpRight
                            className="size-3.5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                            strokeWidth={1.8}
                          />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Recent Daily Switcher */}
              <div className="border-t border-line pt-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="label-mono text-subtle">
                    Recent dispatches
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                    {DATA.streakDays} {DATA.streakDays === 1 ? "day" : "days"} logged
                  </span>
                </div>
                <div
                  role="tablist"
                  aria-label="Recent daily signals"
                  className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1"
                >
                  {entries.map((entry, idx) => {
                    const selected = entry.id === active.id;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setSelectedId(entry.id)}
                        className={cn(
                          "flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-all duration-300",
                          selected
                            ? "border-accent bg-accent text-accent-ink"
                            : "border-line bg-bg/45 text-muted hover:border-line-strong hover:text-fg",
                        )}
                      >
                        <Calendar className="size-3" strokeWidth={1.8} />
                        <span>{idx === 0 ? `Today · ${formatShortDate(entry.date)}` : formatShortDate(entry.date)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: GitHub Telemetry & Daily Commit Info */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col gap-4">
              <div className="flex-1 rounded-[26px] border border-line bg-surface p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <BrandIcon name="github" className="size-4 text-accent" />
                    <span className="label-mono text-muted">
                      GitHub pulse · @{DATA.username}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                    Synced {formatShortDate(entries[0].date)}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl border border-line bg-bg/45 p-3.5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
                      Repos
                    </p>
                    <p className="mt-1.5 text-2xl font-medium tracking-[-0.04em] text-fg tabular-nums">
                      {DATA.github.publicRepos}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line bg-bg/45 p-3.5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
                      Stars
                    </p>
                    <p className="mt-1.5 text-2xl font-medium tracking-[-0.04em] text-fg tabular-nums">
                      {DATA.github.totalStars}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line bg-bg/45 p-3.5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
                      Dispatches
                    </p>
                    <p className="mt-1.5 text-2xl font-medium tracking-[-0.04em] text-fg tabular-nums">
                      {String(DATA.entries.length).padStart(2, "0")}
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-line bg-bg/45 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="label-mono text-subtle">
                      Latest repository
                    </span>
                    <span className="rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
                      {DATA.github.latestRepo.language}
                    </span>
                  </div>
                  <a
                    href={DATA.github.latestRepo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-2.5 inline-flex items-center gap-1.5 text-base font-medium tracking-[-0.02em] text-fg transition-colors hover:text-accent"
                  >
                    {DATA.github.latestRepo.name}
                    <ArrowUpRight
                      className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      strokeWidth={1.8}
                    />
                  </a>
                  <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-muted">
                    {DATA.github.latestRepo.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-1.5">
                  <span className="label-mono mr-1 text-subtle">Active stack</span>
                  {DATA.github.topLanguages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[22px] border border-line bg-surface p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-accent">
                    <GitCommitHorizontal className="size-4" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-fg">
                        Automated daily commit
                      </p>
                      <Sparkles className="size-3.5 text-accent" strokeWidth={1.8} />
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">
                      Every morning at 08:00 IST, a GitHub Action refreshes
                      repository telemetry, appends a new dispatch to{" "}
                      <code className="font-mono text-[11px] text-fg">
                        daily-signal.json
                      </code>
                      , and commits to <code className="font-mono text-[11px] text-fg">main</code>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
