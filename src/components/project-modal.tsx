"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectCover } from "@/components/project-covers";
import { BrandIcon } from "@/components/ui/brand-icons";

export function ProjectModal({
  projectId,
  onClose,
  onNavigate,
}: {
  projectId: string | null;
  onClose: () => void;
  onNavigate: (id: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const projectIndex = projectId
    ? PROJECTS.findIndex((item) => item.id === projectId)
    : -1;
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;
  const previous =
    projectIndex >= 0
      ? PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const next =
    projectIndex >= 0 ? PROJECTS[(projectIndex + 1) % PROJECTS.length] : null;

  useEffect(() => {
    if (projectId) {
      scrollRef.current?.scrollTo({ top: 0 });
    }
  }, [projectId]);

  return (
    <Dialog.Root
      open={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay fixed inset-0 z-[220] bg-black/70 backdrop-blur-md" />
        {project && (
          <Dialog.Content
            aria-describedby="project-modal-description"
            onOpenAutoFocus={() => {
              // Remember what opened the dialog (usually a project card) so we
              // can hand focus back when it closes. Radix only restores focus
              // automatically when a Dialog.Trigger is used.
              const active = document.activeElement;
              returnFocusRef.current =
                active instanceof HTMLElement && active !== document.body
                  ? active
                  : null;
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              const target = returnFocusRef.current;
              if (target && target !== document.body && target.isConnected) {
                target.focus();
                return;
              }
              // Opened from the command palette — land on the matching card.
              const card = document.querySelector<HTMLElement>(
                `[data-project-card="${project.id}"]`,
              );
              (card ?? document.querySelector<HTMLElement>("#work"))?.focus({
                preventScroll: true,
              });
            }}
            className="dialog-content fixed left-1/2 top-1/2 z-[230] flex max-h-[90svh] w-[calc(100vw-1.25rem)] max-w-[880px] flex-col overflow-hidden rounded-[24px] border border-line-strong bg-surface text-fg shadow-[0_50px_140px_-24px_rgba(0,0,0,0.8)] outline-none sm:w-[calc(100vw-2.5rem)] sm:rounded-[28px]"
          >
            <Dialog.Title className="sr-only">
              {project.title} — {project.kind}
            </Dialog.Title>
            <Dialog.Description
              id="project-modal-description"
              className="sr-only"
            >
              {project.tagline}
            </Dialog.Description>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-4 top-4 z-30 flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-colors duration-300 hover:border-white/40 hover:bg-black/85 sm:right-5 sm:top-5"
            >
              <X className="size-[18px]" strokeWidth={1.8} />
            </button>

            <div
              ref={scrollRef}
              className="no-scrollbar flex-1 overflow-y-auto overscroll-contain"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-[#06080c]">
                <ProjectCover id={project.id} />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2 sm:bottom-5 sm:left-5">
                  <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                    {project.index} / 07
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
                <span className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 sm:bottom-5 sm:right-5">
                  {project.year}
                </span>
              </div>

              <div className="p-5 sm:p-8 lg:p-10">
                <p className="label-mono text-accent">{project.kind}</p>
                <h2 className="mt-2.5 text-[clamp(2.1rem,6vw,3.5rem)] font-medium leading-[0.95] tracking-[-0.05em] text-fg">
                  {project.title}
                </h2>
                <p className="mt-4 font-serif text-[clamp(1.3rem,2.8vw,1.75rem)] italic leading-[1.25] text-fg/85">
                  {project.tagline}
                </p>
                <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.75] text-muted">
                  {project.description}
                </p>

                <div className="hairline my-7" />

                <p className="label-mono text-muted">What it does</p>
                <ul className="mt-4 grid gap-3.5">
                  {project.highlights.map((highlight, index) => (
                    <li
                      key={highlight}
                      className="flex gap-3.5 text-[14.5px] leading-[1.65] text-fg/85"
                    >
                      <span className="mt-[3px] shrink-0 font-mono text-[10px] tracking-[0.1em] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="hairline my-7" />

                <div className="grid gap-7 sm:grid-cols-12 sm:gap-6">
                  <div className="sm:col-span-7">
                    <p className="label-mono text-muted">Stack</p>
                    <ul className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-fg/85"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="label-mono text-muted">Explore</p>
                    <div className="mt-3.5 flex flex-col gap-2">
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink transition-colors duration-300 hover:bg-accent-strong"
                        >
                          Open live site
                          <ExternalLink
                            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={2}
                          />
                        </a>
                      )}
                      {project.links.repo && (
                        <a
                          href={project.links.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors duration-300 hover:border-fg/50 hover:bg-fg/[0.05]"
                        >
                          <BrandIcon name="github" className="size-4" />
                          View source
                          <ExternalLink
                            className="size-3.5 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.8}
                          />
                        </a>
                      )}
                      {project.links.marketplace && (
                        <a
                          href={project.links.marketplace}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors duration-300 hover:border-fg/50 hover:bg-fg/[0.05]"
                        >
                          View on Marketplace
                          <ExternalLink
                            className="size-3.5 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.8}
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line bg-surface-2/50 px-3 py-3 sm:px-5">
              {previous && (
                <button
                  type="button"
                  onClick={() => onNavigate(previous.id)}
                  aria-label={`Previous: ${previous.title}`}
                  className="group flex min-w-0 items-center gap-2 rounded-full px-2 py-1.5 text-left transition-colors hover:text-accent sm:gap-3 sm:px-3"
                >
                  <ChevronLeft
                    className="size-5 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.7}
                  />
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                      Previous
                    </span>{" "}
                    <span className="mt-0.5 block truncate text-[13px] font-medium text-fg">
                      {previous.title}
                    </span>
                  </span>
                </button>
              )}
              {next && (
                <button
                  type="button"
                  onClick={() => onNavigate(next.id)}
                  aria-label={`Next: ${next.title}`}
                  className="group ml-auto flex min-w-0 items-center gap-2 rounded-full px-2 py-1.5 text-right transition-colors hover:text-accent sm:gap-3 sm:px-3"
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                      Next
                    </span>{" "}
                    <span className="mt-0.5 block truncate text-[13px] font-medium text-fg">
                      {next.title}
                    </span>
                  </span>
                  <ChevronRight
                    className="size-5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.7}
                  />
                </button>
              )}
            </div>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
