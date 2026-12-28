import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const ITEMS = [
  "Full-Stack Engineering",
  "AI & Data",
  "Security Tooling",
  "Real-Time Visualisation",
  "Game Development",
  "Open Source",
];

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="marquee-group"
      aria-hidden={hidden ? "true" : undefined}
    >
      {ITEMS.map((item) => (
        <span key={item} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-5 font-medium uppercase tracking-[-0.025em] sm:px-7">
            {item}
          </span>
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-3.5 shrink-0 fill-current opacity-90 sm:size-4"
          >
            <path d="M12 0c.6 6.4 5 10.8 12 12-7 1.2-11.4 5.6-12 12-.6-6.4-5-10.8-12-12C7 10.8 11.4 6.4 12 0Z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function MarqueeBand({
  className,
  reverse = false,
  slow = false,
  duration = "42s",
}: {
  className?: string;
  reverse?: boolean;
  slow?: boolean;
  duration?: string;
}) {
  return (
    <div
      className={cn(
        "marquee-viewport relative border-y border-black/15 bg-[#ff5c2b] py-3.5 text-[#160905] sm:py-4.5",
        className,
      )}
    >
      <div
        className={cn(
          "marquee text-[clamp(1.15rem,2.25vw,1.9rem)] leading-none",
          reverse && "marquee-reverse",
          slow && "marquee-slow",
        )}
        style={{ "--marquee-duration": duration } as CSSProperties}
      >
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
