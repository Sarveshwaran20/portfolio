import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent_100%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent opacity-[0.13] blur-[120px]"
      />
      <div className="relative">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
          Error 404 / Signal lost
        </p>
        <p className="mt-6 font-medium leading-[0.85] tracking-[-0.07em] text-fg text-[clamp(6rem,22vw,13rem)]">
          4<span className="font-serif font-normal italic text-accent">0</span>4
        </p>
        <h1 className="mt-6 text-[clamp(1.7rem,4vw,2.5rem)] font-medium tracking-[-0.04em] text-fg">
          This page drifted off the map.
        </h1>
        <p className="mx-auto mt-3 max-w-[42ch] text-[15px] leading-relaxed text-muted">
          The address may have changed, or the page never existed. Let&apos;s
          get you back to familiar territory.
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex h-12 items-center gap-2.5 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-colors duration-300 hover:bg-accent-strong"
        >
          Back to the portfolio
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </Link>
      </div>
    </main>
  );
}
