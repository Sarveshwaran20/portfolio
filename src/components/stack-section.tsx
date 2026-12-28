"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { ArrowUpRight } from "lucide-react";
import { EXTRA_TOOLS, STACK_CATEGORIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TechIcon } from "@/components/ui/tech-icon";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function StackSection() {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState(STACK_CATEGORIES[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const active =
    STACK_CATEGORIES.find((category) => category.id === activeId) ??
    STACK_CATEGORIES[0];

  const selectTab = (index: number) => {
    const next = STACK_CATEGORIES[(index + STACK_CATEGORIES.length) % STACK_CATEGORIES.length];
    setActiveId(next.id);
    tabRefs.current[(index + STACK_CATEGORIES.length) % STACK_CATEGORIES.length]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      selectTab(index + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      selectTab(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab(STACK_CATEGORIES.length - 1);
    }
  };

  return (
    <section id="stack" className="section-pad relative border-t border-line">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Toolkit"
          title={
            <>
              The tools I reach for when{" "}
              <em className="font-serif font-normal italic tracking-[-0.025em] text-accent">
                building.
              </em>
            </>
          }
          description="A working toolkit rather than a trophy shelf — chosen for the job, tested in real projects and always growing."
        />

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Tabs */}
          <Reveal className="min-w-0 lg:col-span-4">
            <div
              role="tablist"
              aria-label="Toolkit categories"
              aria-orientation="vertical"
              className="no-scrollbar -mx-1 flex w-[calc(100%+0.5rem)] max-w-[calc(100%+0.5rem)] gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:w-full lg:max-w-none lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:px-0 lg:pb-0"
            >
              {STACK_CATEGORIES.map((category, index) => {
                const isActive = category.id === active.id;
                return (
                  <button
                    key={category.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    id={`stack-tab-${category.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="stack-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveId(category.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={cn(
                      "group flex shrink-0 items-center gap-3 rounded-full border px-4 py-2.5 text-left text-sm transition-all duration-300 lg:w-full lg:justify-between lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-1 lg:py-[1.15rem]",
                      isActive
                        ? "border-accent bg-accent text-accent-ink lg:bg-transparent lg:text-fg"
                        : "border-line bg-surface/40 text-muted hover:border-line-strong hover:text-fg lg:border-transparent lg:bg-transparent",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={cn(
                          "font-mono text-[10px] tracking-[0.08em] transition-colors",
                          isActive
                            ? "text-accent-ink/70 lg:text-accent"
                            : "text-subtle",
                        )}
                      >
                        {category.index}
                      </span>
                      <span className="whitespace-nowrap font-medium lg:text-[clamp(1.2rem,1.9vw,1.55rem)] lg:leading-none lg:tracking-[-0.035em]">
                        {category.name}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[10px] tabular-nums lg:hidden",
                          isActive ? "text-accent-ink/65" : "text-subtle",
                        )}
                      >
                        {String(category.items.length).padStart(2, "0")}
                      </span>
                    </span>
                    <span className="hidden items-center gap-2.5 lg:flex">
                      <span className="font-mono text-[10px] tabular-nums text-subtle">
                        {String(category.items.length).padStart(2, "0")}
                      </span>
                      <ArrowUpRight
                        className={cn(
                          "size-4 transition-all duration-300",
                          isActive
                            ? "translate-x-0 text-accent opacity-100"
                            : "-translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                        )}
                        strokeWidth={1.9}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 hidden rounded-2xl border border-line bg-surface/60 p-5 lg:block xl:p-6">
              <p className="label-mono text-subtle">How I choose</p>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-muted">
                I pick tools for the problem, not the other way round. Most of
                my work lives where front-end craft meets data, AI and systems
                engineering — with Unity and Godot close by for interactive
                ideas.
              </p>
            </div>
          </Reveal>

          {/* Panel */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-8">
            <div
              id="stack-panel"
              role="tabpanel"
              aria-labelledby={`stack-tab-${active.id}`}
              className="relative min-h-[430px] overflow-hidden rounded-[26px] border border-line bg-surface p-5 sm:p-8 lg:min-h-[500px] lg:p-10"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-8 select-none font-medium leading-none tracking-[-0.08em] text-fg/[0.035] text-[10rem] sm:text-[13rem]"
              >
                {active.index}
              </span>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 bottom-0 size-72 rounded-full bg-accent opacity-[0.08] blur-[90px]"
              />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: reduce ? 0.01 : 0.32, ease: EASE }}
                  className="relative"
                >
                  <div className="flex items-center gap-3">
                    <span className="label-mono text-accent">
                      {active.index} / 06
                    </span>
                    <span className="h-px flex-1 bg-line" aria-hidden="true" />
                    <span className="label-mono text-subtle">
                      {active.items.length} tools
                    </span>
                  </div>

                  <h3 className="mt-5 text-[clamp(2rem,4.2vw,3.15rem)] font-medium leading-none tracking-[-0.05em] text-fg">
                    {active.name}
                  </h3>
                  <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.7] text-muted">
                    {active.description}
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {active.items.map((item) => (
                      <div
                        key={item.name}
                        className="group flex min-w-0 items-center gap-3 rounded-2xl border border-line bg-bg/45 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-bg/80 sm:p-3.5"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 transition-colors duration-300 group-hover:border-line-strong">
                          <TechIcon
                            name={item.name}
                            fallbackColor={item.color}
                          />
                        </span>
                        <span className="min-w-0 text-[13px] font-medium leading-tight text-fg/90 sm:text-[13.5px]">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="relative mt-7 flex flex-wrap items-center gap-2 border-t border-line pt-6">
                <span className="label-mono mr-1 w-full text-subtle sm:w-auto">
                  Also in the toolbox
                </span>
                {EXTRA_TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-line bg-bg/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
