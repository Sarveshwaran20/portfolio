"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { usePortfolioUI } from "@/components/ui-context";
import { ThemeToggle } from "@/components/theme-toggle";
import { BrandLogo } from "@/components/ui/brand-logo";
import { BrandIcon, type BrandName } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";

const MOBILE_SOCIALS: Array<{ name: BrandName; label: string; href: string }> = [
  { name: "github", label: "GitHub", href: PROFILE.github },
  { name: "linkedin", label: "LinkedIn", href: PROFILE.linkedin },
  { name: "x", label: "X", href: PROFILE.x },
  { name: "threads", label: "Threads", href: PROFILE.threads },
];

export function SiteHeader() {
  const { openCommand, setCommandOpen } = usePortfolioUI();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const id = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = ["top", ...NAV_ITEMS.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id === "top" ? "" : entry.target.id);
          }
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document
      .querySelectorAll<HTMLElement>("[data-page-content]")
      .forEach((el) => el.setAttribute("inert", ""));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document
        .querySelectorAll<HTMLElement>("[data-page-content]")
        .forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-[background,border-color,backdrop-filter] duration-500",
          scrolled || menuOpen
            ? "header-scrolled"
            : "border-b border-transparent",
        )}
      >
      <div className="container-x relative z-20 flex h-[68px] items-center justify-between gap-3 md:h-[78px]">
        <a
          href="#top"
          onClick={closeMenu}
          aria-label="Sarveshwaran Software & Game Dev — back to top"
          className="group flex items-center gap-2.5 rounded-full"
        >
          <BrandLogo />
          <span className="hidden flex-col leading-none min-[400px]:flex">
            <span className="text-[15px] font-medium tracking-[-0.02em]">
              Sarveshwaran
            </span>{" "}
            <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
              Software &amp; Game Dev
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-line bg-surface/55 p-1 backdrop-blur-md lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-300",
                  isActive
                    ? "bg-fg/[0.07] text-fg"
                    : "text-muted hover:text-fg",
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full bg-accent transition-all duration-300",
                    isActive ? "scale-100 opacity-100" : "scale-0 opacity-0",
                  )}
                />
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openCommand();
            }}
            aria-label="Search ⌘K — open command palette"
            aria-keyshortcuts="Meta+K Control+K"
            className="group hidden h-10 items-center gap-2 rounded-full border border-line bg-surface/50 px-3.5 text-muted transition-colors duration-300 hover:border-line-strong hover:text-fg sm:flex"
          >
            <Search className="size-4" strokeWidth={1.8} />
            <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.14em] xl:inline">
              Search
            </span>
            <kbd className="kbd ml-1 hidden md:inline-flex">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setCommandOpen(true);
            }}
            aria-label="Open command palette"
            className="flex size-10 items-center justify-center rounded-full border border-line bg-surface/50 text-muted transition-colors hover:text-fg sm:hidden"
          >
            <Search className="size-4" strokeWidth={1.8} />
          </button>

          <ThemeToggle />

          <a
            href="#contact"
            onClick={closeMenu}
            className="group ml-1 hidden h-10 items-center gap-1.5 rounded-full bg-accent px-5 text-[13.5px] font-semibold text-accent-ink transition-colors duration-300 hover:bg-accent-strong md:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="relative flex size-10 items-center justify-center rounded-full border border-line bg-surface/50 text-fg transition-colors hover:border-line-strong lg:hidden"
          >
            {menuOpen ? (
              <X className="size-[18px]" strokeWidth={1.8} />
            ) : (
              <Menu className="size-[18px]" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise become
          the containing block for this fixed overlay and collapse it. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[95] overflow-y-auto bg-bg lg:hidden"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-24 size-80 rounded-full bg-accent opacity-50 blur-[90px]"
            />

            <nav
              aria-label="Mobile"
              className="relative flex min-h-svh flex-col px-6 pb-8 pt-28 sm:px-10 sm:pt-32"
            >
              <div className="flex flex-col">
                {NAV_ITEMS.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.16 + index * 0.06,
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-baseline justify-between border-b border-line py-5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] text-accent">
                        {item.index}
                      </span>
                      <span className="text-[clamp(2.4rem,10vw,3.6rem)] font-medium leading-none tracking-[-0.045em] text-fg transition-colors group-hover:text-accent">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-6 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                      strokeWidth={1.5}
                    />
                  </motion.a>
                ))}
              </div>

              <motion.div
                className="mt-auto pt-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.6 }}
              >
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="link-underline inline-block font-mono text-xs tracking-[0.04em] text-fg sm:text-sm"
                >
                  {PROFILE.email}
                </a>
                <div className="mt-5 flex flex-wrap gap-2">
                  {MOBILE_SOCIALS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-fg"
                    >
                      <BrandIcon name={social.name} className="size-3.5" />
                      {social.label}
                    </a>
                  ))}
                </div>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {PROFILE.location} · {PROFILE.coords}
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
