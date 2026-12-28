import { TECH_ICONS } from "@/data/tech-icons";
import { cn } from "@/lib/utils";

function readableBrandColor(hex: string) {
  const value = hex.replace("#", "");
  if (value.length !== 6) return "currentColor";
  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;
  // Near-black brand marks disappear on the dark theme — inherit text color.
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.14 ? "currentColor" : hex;
}

export function TechIcon({
  name,
  fallbackColor,
  className,
}: {
  name: string;
  fallbackColor?: string;
  className?: string;
}) {
  const icon = TECH_ICONS[name];

  if (!icon) {
    const parts = name.trim().split(/\s+/);
    const initials = (
      parts.length === 1
        ? parts[0].slice(0, 2)
        : parts.map((part) => part[0]).join("").slice(0, 2)
    ).toUpperCase();

    return (
      <span
        aria-hidden="true"
        suppressHydrationWarning
        className={cn(
          "font-mono text-[11px] font-bold leading-none tracking-[-0.04em]",
          className,
        )}
        style={{ color: fallbackColor ?? "currentColor" }}
      >
        {initials}
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label={`${name} logo`}
      suppressHydrationWarning
      className={cn("size-[18px] shrink-0", className)}
      style={{ color: readableBrandColor(icon.hex) }}
    >
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}
