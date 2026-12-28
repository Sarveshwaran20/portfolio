import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { BrandLogo } from "@/components/ui/brand-logo";
import { BrandIcon, type BrandName } from "@/components/ui/brand-icons";

const FOOTER_SOCIALS: Array<{
  name?: BrandName;
  mail?: boolean;
  label: string;
  href: string;
  external: boolean;
}> = [
  { name: "github", label: "GitHub", href: PROFILE.github, external: true },
  { name: "linkedin", label: "LinkedIn", href: PROFILE.linkedin, external: true },
  { name: "x", label: "X", href: PROFILE.x, external: true },
  { name: "threads", label: "Threads", href: PROFILE.threads, external: true },
  { mail: true, label: PROFILE.email, href: `mailto:${PROFILE.email}`, external: false },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg pb-6 pt-16 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-accent opacity-[0.08] blur-[130px]"
      />
      <div className="container-x relative">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a
              href="#top"
              aria-label="Sarveshwaran Krishnan Software & Game Developer — back to top"
              className="group inline-flex items-center gap-3"
            >
              <BrandLogo />
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-medium tracking-[-0.02em] text-fg">
                  Sarveshwaran Krishnan
                </span>{" "}
                <span className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.18em] text-muted">
                  Software &amp; Game Developer
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-[38ch] text-[14.5px] leading-[1.7] text-muted">
              Building across full-stack engineering, AI, security and
              interactive experiences — from Coimbatore to wherever the next
              problem is.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <span className="animate-pulse-dot size-1.5 rounded-full bg-accent" />
              Coimbatore, India · IST (UTC+5:30)
            </div>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <p className="label-mono text-subtle">Sections</p>
            <nav aria-label="Footer" className="mt-4 flex flex-col items-start gap-2.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="link-underline inline-flex items-baseline gap-2.5 text-sm text-muted transition-colors duration-300 hover:text-fg"
                >
                  <span className="font-mono text-[9px] text-subtle">
                    {item.index}
                  </span>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-3">
            <p className="label-mono text-subtle">Connect</p>
            <div className="mt-4 flex flex-col items-start gap-2.5">
              {FOOTER_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  {...(social.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group inline-flex items-center gap-2.5 text-sm text-muted transition-colors duration-300 hover:text-fg"
                >
                  {social.mail || !social.name ? (
                    <Mail
                      className="size-3.5 text-subtle transition-colors group-hover:text-accent"
                      strokeWidth={1.8}
                    />
                  ) : (
                    <BrandIcon
                      name={social.name}
                      className="size-3.5 text-subtle transition-colors group-hover:text-accent"
                    />
                  )}
                  <span className="link-underline break-all">{social.label}</span>
                  {social.external && (
                    <ArrowUpRight
                      className="size-3 text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.8}
                    />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="relative -mx-5 select-none overflow-hidden border-t border-line pt-8 sm:-mx-8 lg:-mx-[3.25rem]"
          aria-hidden="true"
        >
          <p className="whitespace-nowrap text-center text-[clamp(1.65rem,8vw,7rem)] font-medium uppercase leading-[0.8] tracking-[-0.06em] text-fg">
            Sarveshwaran<span className="text-accent">.</span>
          </p>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[0.13em] text-subtle sm:flex-row sm:items-center">
          <p>© 2026 Sarveshwaran Krishnan. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="hidden md:block">
              Built with Next.js · Tailwind CSS · Motion
            </p>
            <a
              href="#top"
              className="group inline-flex items-center gap-2.5 text-fg transition-colors duration-300 hover:text-accent"
            >
              Back to top
              <span className="flex size-7 items-center justify-center rounded-full border border-line bg-surface transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                <ArrowUp className="size-3.5" strokeWidth={2} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
