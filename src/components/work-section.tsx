"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  PROJECT_FILTERS,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { usePortfolioUI } from "@/components/ui-context";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { OpenSourceCover, ProjectCover } from "@/components/project-covers";
import { BrandIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (id: string) => void;
}) {
  const extra = project.stack.length - 4;

  return (
    <button
      type="button"
      onClick={() => onOpen(project.id)}
      data-cursor="view"
      data-project-card={project.id}
      aria-label={`Open case study: ${project.title}, ${project.kind}`}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface text-left transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_36px_80px_-42px_rgba(0,0,0,0.85)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-[#06080c]">
        <div className="absolute inset-0 transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
          <ProjectCover id={project.id} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[9.5px] uppercase tracking-[0.16em]">
          <span className="text-subtle">{project.index} / 07</span>
          <span className="flex items-center gap-1.5 text-accent">
            <span className="size-1 rounded-full bg-accent" aria-hidden="true" />
            {project.category}
          </span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-[1.4rem] font-medium leading-tight tracking-[-0.035em] text-fg sm:text-[1.55rem]">
              {project.title}
            </h3>
            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              {project.kind}
            </p>
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2 text-muted transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
            <ArrowUpRight
              className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.9}
            />
          </span>
        </div>

        <p className="mt-4 font-serif text-[1.2rem] italic leading-[1.32] text-fg/85 sm:text-[1.28rem]">
          {project.tagline}
        </p>
        <p className="mt-3 line-clamp-3 text-[14px] leading-[1.65] text-muted">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-line bg-bg/50 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted"
            >
              {tech}
            </span>
          ))}
          {extra > 0 && (
            <span className="rounded-md border border-accent/25 bg-accent-soft px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-accent">
              +{extra}
            </span>
          )}
        </div>

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.16em]">
            <span className="text-fg transition-colors group-hover:text-accent">
              View case study
            </span>
            <span className="text-subtle">{project.year}</span>
          </div>
        </div>
      </div>
    </button>
  );
}

function GitHubTile() {
  return (
    <a
      href={PROFILE.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`More experiments on GitHub — @${PROFILE.githubHandle} (opens in a new tab)`}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface text-left transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_36px_80px_-42px_rgba(0,0,0,0.85)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
        <div className="absolute inset-0 transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
          <OpenSourceCover />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[9.5px] uppercase tracking-[0.16em]">
          <span className="text-subtle">08 / 08</span>
          <span className="flex items-center gap-1.5 text-accent">
            <span className="size-1 rounded-full bg-accent" aria-hidden="true" />
            Open source
          </span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-[1.4rem] font-medium leading-tight tracking-[-0.035em] text-fg sm:text-[1.55rem]">
              More experiments on GitHub
            </h3>
            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              @{PROFILE.githubHandle}
            </p>
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2 text-muted transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
            <BrandIcon
              name="github"
              className="size-[17px] transition-transform duration-500 group-hover:rotate-[12deg]"
            />
          </span>
        </div>

        <p className="mt-4 font-serif text-[1.2rem] italic leading-[1.32] text-fg/85 sm:text-[1.28rem]">
          Half-built ideas, prototypes and tools that didn&apos;t fit on this
          page.
        </p>
        <p className="mt-3 text-[14px] leading-[1.65] text-muted">
          Browse every public repository, experiment and work-in-progress —
          across web, AI, security, systems and games.
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {["65+ repos", "Open source", "Always building"].map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-line bg-bg/50 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.16em]">
            <span className="text-fg transition-colors group-hover:text-accent">
              github.com/Sarveshwaran20
            </span>
            <span className="text-subtle">Follow along</span>
          </div>
        </div>
      </div>
    </a>
  );
}

export function WorkSection() {
  const { openProject } = usePortfolioUI();
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");

  const counts = useMemo(() => {
    const result: Record<string, number> = { All: PROJECTS.length };
    for (const category of PROJECT_FILTERS) {
      if (category === "All") continue;
      result[category] = PROJECTS.filter((p) => p.category === category).length;
    }
    return result;
  }, []);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === filter),
    [filter],
  );

  const cardMotion = {
    layout: true,
    initial: reduce ? false : { opacity: 0, y: 18, scale: 0.985 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.97, y: 8 },
    transition: { duration: reduce ? 0 : 0.45, ease: EASE },
  } as const;

  return (
    <section
      id="work"
      tabIndex={-1}
      className="section-pad relative border-t border-line focus:outline-none"
    >
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Selected work"
          title={
            <>
              Things I&apos;ve shipped,{" "}
              <em className="font-serif font-normal italic tracking-[-0.025em] text-accent">
                end to end.
              </em>
            </>
          }
          description="Seven builds where I owned the full picture — the data pipeline, the interface, the motion and the details that make a product feel finished."
        />

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-col gap-4 border-b border-line pb-5 sm:mt-12 sm:flex-row sm:items-end sm:justify-between">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1"
            >
              {PROJECT_FILTERS.map((category) => {
                const active = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(category)}
                    className={cn(
                      "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-medium transition-all duration-300",
                      active
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-line bg-surface/60 text-muted hover:border-line-strong hover:text-fg",
                    )}
                  >
                    {category}
                    <span
                      className={cn(
                        "font-mono text-[9.5px] tabular-nums tracking-normal",
                        active ? "text-accent-ink/70" : "text-subtle",
                      )}
                    >
                      {String(counts[category]).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
            <p
              aria-live="polite"
              className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle"
            >
              Showing{" "}
              <span className="text-fg">
                {String(filtered.length).padStart(2, "0")}
              </span>{" "}
              / 07 builds
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:gap-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((project) => (
                <motion.article
                  key={project.id}
                  {...cardMotion}
                  className="h-full"
                >
                  <ProjectCard project={project} onOpen={openProject} />
                </motion.article>
              ))}
              {filter === "All" && (
                <motion.article
                  key="github-tile"
                  {...cardMotion}
                  className="h-full"
                >
                  <GitHubTile />
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
