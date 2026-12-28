import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface/60 transition-colors duration-300 group-hover:border-accent/60",
        className,
      )}
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        fill="none"
        className="size-6"
      >
        <path
          d="M14 10H8.5a2 2 0 0 0-2 2v1.8a2 2 0 0 0 2 2h4a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2H6.5"
          stroke="currentColor"
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 10v12"
          stroke="currentColor"
          strokeWidth="2.35"
          strokeLinecap="round"
        />
        <path
          d="M25.5 10 19.8 16l5.7 6"
          stroke="var(--accent)"
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
        />
      </svg>
    </span>
  );
}
