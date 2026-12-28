import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("", className)}>
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.2em] text-accent">
            {index}
          </span>
          <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
          <span className="label-mono text-muted">{eyebrow}</span>
        </div>
      </Reveal>
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <Reveal delay={0.06} className="lg:col-span-8">
          <h2 className="max-w-[16ch] text-balance text-[clamp(2.35rem,5.4vw,4.85rem)] font-medium leading-[0.96] tracking-[-0.052em] text-fg">
            {title}
          </h2>
        </Reveal>
        {description && (
          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-1.5">
            <p className="max-w-[38ch] text-[15px] leading-[1.7] text-muted">
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
