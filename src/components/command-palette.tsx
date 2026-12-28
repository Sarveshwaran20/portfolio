"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useTheme } from "next-themes";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  ArrowDown,
  ArrowUp,
  Code2,
  Copy,
  CornerDownLeft,
  Download,
  Layers,
  Mail,
  Moon,
  Radio,
  Search,
  Sun,
  User,
} from "lucide-react";
import {
  EXTRA_TOOLS,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  STACK_CATEGORIES,
} from "@/data/portfolio";
import { usePortfolioUI } from "@/components/ui-context";
import { BrandIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";

type GroupName = "Navigate" | "Projects" | "Actions";

type CommandItem = {
  id: string;
  group: GroupName;
  label: string;
  hint: string;
  keywords: string;
  icon: ReactNode;
  run: () => void;
};

const GROUP_ORDER: GroupName[] = ["Navigate", "Projects", "Actions"];

const NAV_ICONS: Record<string, ReactNode> = {
  top: <ArrowUp className="size-4" strokeWidth={1.8} />,
  work: <Layers className="size-4" strokeWidth={1.8} />,
  about: <User className="size-4" strokeWidth={1.8} />,
  stack: <Code2 className="size-4" strokeWidth={1.8} />,
  signal: <Radio className="size-4" strokeWidth={1.8} />,
  contact: <Mail className="size-4" strokeWidth={1.8} />,
};

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { copyEmail, openProject, showToast } = usePortfolioUI();
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const isDark = resolvedTheme !== "light";

  const goToSection = useCallback(
    (id: string) => {
      onOpenChange(false);
      window.setTimeout(() => {
        const el = document.getElementById(id);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (id === "top" || !el) {
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
          if (id === "top") {
            history.replaceState(null, "", window.location.pathname);
          }
        } else {
          el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
          history.replaceState(null, "", `#${id}`);
        }
      }, 180);
    },
    [onOpenChange],
  );

  const openExternal = useCallback(
    (href: string) => {
      onOpenChange(false);
      window.open(href, "_blank", "noopener,noreferrer");
    },
    [onOpenChange],
  );

  const items = useMemo<CommandItem[]>(() => {
    const navigate: CommandItem[] = [
      {
        id: "nav-top",
        group: "Navigate",
        label: "Back to top",
        hint: "Home",
        keywords: "home hero start beginning",
        icon: NAV_ICONS.top,
        run: () => goToSection("top"),
      },
      ...NAV_ITEMS.map((nav) => {
        const stackKeywords =
          nav.id === "stack"
            ? [
                ...STACK_CATEGORIES.flatMap((category) => [
                  category.name,
                  ...category.items.map((item) => item.name),
                ]),
                ...EXTRA_TOOLS,
              ].join(" ")
            : nav.id === "signal"
              ? "daily signal dispatch github pulse automated commit cron"
              : "";

        return {
          id: `nav-${nav.id}`,
          group: "Navigate" as const,
          label:
            nav.id === "stack"
              ? "Toolkit"
              : nav.id === "signal"
                ? "Daily Signal"
                : nav.label,
          hint: `Section ${nav.index}`,
          keywords: `go to section ${nav.id} ${nav.label} ${stackKeywords}`,
          icon: NAV_ICONS[nav.id],
          run: () => goToSection(nav.id),
        };
      }),
    ];

    const projects: CommandItem[] = PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      group: "Projects",
      label: project.title,
      hint: `${project.category} · ${project.year}`,
      keywords: `${project.kind} ${project.category} ${project.stack.join(" ")} ${project.tagline}`,
      icon: <Code2 className="size-4" strokeWidth={1.8} />,
      run: () => openProject(project.id),
    }));

    const actions: CommandItem[] = [
      {
        id: "action-copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: PROFILE.email,
        keywords: "mail contact clipboard copy",
        icon: <Copy className="size-4" strokeWidth={1.8} />,
        run: () => {
          onOpenChange(false);
          void copyEmail();
        },
      },
      {
        id: "action-resume",
        group: "Actions",
        label: "Download résumé",
        hint: "PDF",
        keywords: "cv curriculum vitae pdf download resume",
        icon: <Download className="size-4" strokeWidth={1.8} />,
        run: () => {
          onOpenChange(false);
          const link = document.createElement("a");
          link.href = PROFILE.resume;
          link.download = "Sarveshwaran-Krishnan-Resume.pdf";
          document.body.appendChild(link);
          link.click();
          link.remove();
          showToast("Résumé download started");
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label: isDark ? "Switch to light theme" : "Switch to dark theme",
        hint: isDark ? "Paper" : "Dark",
        keywords: "appearance color mode theme toggle light dark",
        icon: isDark ? (
          <Sun className="size-4" strokeWidth={1.8} />
        ) : (
          <Moon className="size-4" strokeWidth={1.8} />
        ),
        run: () => {
          setTheme(isDark ? "light" : "dark");
          onOpenChange(false);
          showToast(isDark ? "Switched to light theme" : "Switched to dark theme");
        },
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub profile",
        hint: `@${PROFILE.githubHandle}`,
        keywords: "github code repositories source open",
        icon: <BrandIcon name="github" />,
        run: () => openExternal(PROFILE.github),
      },
      {
        id: "action-linkedin",
        group: "Actions",
        label: "Open LinkedIn profile",
        hint: "Connect",
        keywords: "linkedin work experience professional social",
        icon: <BrandIcon name="linkedin" />,
        run: () => openExternal(PROFILE.linkedin),
      },
      {
        id: "action-x",
        group: "Actions",
        label: "Open X profile",
        hint: "@SarveshwaranK20",
        keywords: "twitter x social posts",
        icon: <BrandIcon name="x" />,
        run: () => openExternal(PROFILE.x),
      },
    ];

    return [...navigate, ...projects, ...actions];
  }, [copyEmail, goToSection, isDark, onOpenChange, openExternal, openProject, setTheme, showToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint} ${item.keywords} ${item.group}`
        .toLowerCase()
        .includes(q),
    );
  }, [items, query]);

  const grouped = useMemo(
    () =>
      GROUP_ORDER.map((group) => ({
        name: group,
        entries: filtered
          .map((item, index) => ({ item, index }))
          .filter(({ item }) => item.group === group),
      })).filter((group) => group.entries.length > 0),
    [filtered],
  );

  // Reset the palette every time it opens.
  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => {
      setQuery("");
      setActiveIndex(0);
    });
    return () => cancelAnimationFrame(id);
  }, [open]);

  // Keep the selected row in view while moving through the list.
  useEffect(() => {
    if (!open || filtered.length === 0) return;
    const active = listRef.current?.querySelector<HTMLElement>(
      `[data-command-index="${activeIndex}"]`,
    );
    active?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, filtered.length, open]);

  // Global ⌘K / Ctrl+K shortcut.
  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenChange, open]);

  const runItem = useCallback(
    (item: CommandItem | undefined) => {
      if (!item) return;
      item.run();
    },
    [],
  );

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!filtered.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(filtered.length - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      runItem(filtered[activeIndex]);
    }
  };

  const activeItem = filtered[activeIndex];

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay fixed inset-0 z-[200] bg-black/65 backdrop-blur-md" />
        <Dialog.Content
          aria-describedby="command-description"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            inputRef.current?.focus();
          }}
          className="palette-content fixed left-1/2 top-[10vh] z-[210] flex max-h-[min(640px,78svh)] w-[calc(100vw-1.5rem)] max-w-[640px] flex-col overflow-hidden rounded-[22px] border border-line-strong bg-surface text-fg shadow-[0_40px_120px_-20px_rgba(0,0,0,0.75)] outline-none sm:top-[13vh]"
        >
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <Dialog.Description id="command-description" className="sr-only">
            Search sections, projects and actions. Use the arrow keys to move
            through results and Enter to select.
          </Dialog.Description>

          <div className="flex items-center gap-3 border-b border-line px-4 sm:px-5">
            <Search className="size-[18px] shrink-0 text-muted" strokeWidth={1.8} />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls="command-list"
              aria-autocomplete="list"
              aria-activedescendant={
                activeItem ? `command-${activeItem.id}` : undefined
              }
              aria-label="Search commands"
              placeholder="Search projects, sections, actions…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="h-14 w-full flex-1 bg-transparent text-[15px] text-fg outline-none placeholder:text-subtle sm:h-16 sm:text-base"
            />
            <kbd className="kbd hidden shrink-0 sm:inline-flex">ESC</kbd>
          </div>

          <div
            ref={listRef}
            id="command-list"
            role="listbox"
            aria-label="Commands"
            className="no-scrollbar flex-1 overflow-y-auto overscroll-contain p-2"
          >
            {grouped.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                <span className="flex size-12 items-center justify-center rounded-full border border-line bg-surface-2 text-muted">
                  <Search className="size-5" strokeWidth={1.6} />
                </span>
                <p className="mt-4 text-sm font-medium text-fg">
                  No results for “{query.trim()}”
                </p>
                <p className="mt-1 text-[13px] text-muted">
                  Try a project name, a technology, or an action like “email”.
                </p>
              </div>
            ) : (
              grouped.map((group) => (
                <div
                  key={group.name}
                  role="group"
                  aria-labelledby={`command-group-${group.name}`}
                  className="mb-1 last:mb-0"
                >
                  <div
                    id={`command-group-${group.name}`}
                    className="px-3 pb-1.5 pt-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle"
                  >
                    {group.name}
                  </div>
                  {group.entries.map(({ item, index }) => {
                    const selected = index === activeIndex;
                    return (
                      <button
                        key={item.id}
                        id={`command-${item.id}`}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        data-command-index={index}
                        tabIndex={-1}
                        onMouseMove={() => {
                          if (activeIndex !== index) setActiveIndex(index);
                        }}
                        onClick={() => runItem(item)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-100",
                          selected
                            ? "bg-accent-soft text-fg"
                            : "text-muted hover:text-fg",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-100",
                            selected
                              ? "border-accent/40 bg-accent text-accent-ink"
                              : "border-line bg-surface-2 text-muted",
                          )}
                        >
                          {item.icon}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-fg">
                            {item.label}
                          </span>
                        </span>
                        <span
                          className={cn(
                            "hidden max-w-[45%] shrink-0 truncate font-mono text-[10px] uppercase tracking-[0.08em] sm:block",
                            selected ? "text-muted" : "text-subtle",
                          )}
                        >
                          {item.hint}
                        </span>
                        {selected && (
                          <CornerDownLeft
                            className="size-3.5 shrink-0 text-accent"
                            strokeWidth={2}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-line bg-surface-2/60 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle sm:px-5">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <kbd className="kbd inline-flex">
                  <ArrowUp className="size-3" />
                </kbd>
                <kbd className="kbd inline-flex">
                  <ArrowDown className="size-3" />
                </kbd>
                <span className="hidden sm:inline">Navigate</span>
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="kbd inline-flex">
                  <CornerDownLeft className="size-3" />
                </kbd>
                <span className="hidden sm:inline">Select</span>
              </span>
            </div>
            <span className="tabular-nums">
              {filtered.length} {filtered.length === 1 ? "result" : "results"}
            </span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
