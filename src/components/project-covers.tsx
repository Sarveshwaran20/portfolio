"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

function useSvgIds() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return {
    id: (name: string) => `${uid}-${name}`,
    url: (name: string) => `url(#${uid}-${name})`,
  };
}

function CoverFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative h-full w-full overflow-hidden", className)}
    >
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {children}
      </svg>
      <div className="cover-vignette" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 01 — BLACKWIRE                                                      */
/* ------------------------------------------------------------------ */

const BW_NODES = [
  { x: 478, y: 201, r: 3.6, c: "#FF5C2B" },
  { x: 655, y: 185, r: 3.6, c: "#FF5C2B" },
  { x: 502, y: 330, r: 3, c: "#9DBEFF" },
  { x: 668, y: 289, r: 3, c: "#9DBEFF" },
  { x: 598, y: 242, r: 2.6, c: "#F3EFE7" },
  { x: 541, y: 300, r: 2.6, c: "#F3EFE7" },
];

const BW_BARS = [
  8, 14, 10, 22, 16, 26, 12, 30, 18, 24, 14, 28, 20, 34, 16, 26, 22, 30, 15,
  24, 18, 12,
];

function BlackwireCover() {
  const { id, url } = useSvgIds();
  return (
    <CoverFrame className="bg-[#05080D]">
      <defs>
        <radialGradient id={id("bw-globe")} cx="36%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#23446F" />
          <stop offset="55%" stopColor="#0B1A2E" />
          <stop offset="100%" stopColor="#050A12" />
        </radialGradient>
        <radialGradient id={id("bw-halo")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF5C2B" stopOpacity=".3" />
          <stop offset="52%" stopColor="#3F7BFF" stopOpacity=".1" />
          <stop offset="100%" stopColor="#05080D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("bw-scan")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF5C2B" stopOpacity="0" />
          <stop offset="50%" stopColor="#FF5C2B" stopOpacity=".18" />
          <stop offset="100%" stopColor="#FF5C2B" stopOpacity="0" />
        </linearGradient>
        <pattern id={id("bw-grid")} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#8FB4FF" strokeOpacity=".07" />
        </pattern>
        <clipPath id={id("bw-clip")}>
          <circle cx="565" cy="260" r="150" />
        </clipPath>
      </defs>

      <rect width="800" height="500" fill="#05080D" />
      <rect width="800" height="500" fill={url("bw-grid")} />
      <circle cx="565" cy="260" r="255" fill={url("bw-halo")} />

      {/* orbits */}
      <ellipse
        cx="565"
        cy="260"
        rx="225"
        ry="72"
        fill="none"
        stroke="#FF5C2B"
        strokeOpacity=".55"
        strokeWidth="1.2"
        strokeDasharray="3 7"
        transform="rotate(-22 565 260)"
        className="cover-dash-slow"
      />
      <circle
        cx="565"
        cy="260"
        r="192"
        fill="none"
        stroke="#8FB4FF"
        strokeOpacity=".16"
        strokeDasharray="1 6"
      />
      <circle cx="365" cy="309" r="4" fill="#FF5C2B" />
      <circle
        cx="365"
        cy="309"
        r="4"
        fill="none"
        stroke="#FF5C2B"
        strokeWidth="1.4"
        className="cover-ping"
      />

      {/* globe */}
      <g className="cover-float">
        <circle
          cx="565"
          cy="260"
          r="152"
          fill={url("bw-globe")}
          stroke="#8FB4FF"
          strokeOpacity=".42"
        />
        <g
          clipPath={url("bw-clip")}
          fill="none"
          stroke="#9DBEFF"
          strokeOpacity=".22"
          strokeWidth="1"
        >
          <ellipse cx="565" cy="260" rx="150" ry="45" />
          <ellipse cx="565" cy="260" rx="150" ry="92" />
          <ellipse cx="565" cy="260" rx="150" ry="128" />
          <line x1="415" y1="260" x2="715" y2="260" />
          <ellipse cx="565" cy="260" rx="40" ry="150" />
          <ellipse cx="565" cy="260" rx="85" ry="150" />
          <ellipse cx="565" cy="260" rx="125" ry="150" />
        </g>

        {/* radar sweep */}
        <g
          className="cover-spin-slow"
          style={{ transformOrigin: "565px 260px" }}
        >
          <path
            d="M565 260 L565 110 A150 150 0 0 1 671 186 Z"
            fill="#FF5C2B"
            opacity=".16"
          />
          <line
            x1="565"
            y1="260"
            x2="565"
            y2="110"
            stroke="#FF5C2B"
            strokeOpacity=".7"
            strokeWidth="1"
          />
        </g>

        {/* routes */}
        <path
          d="M480 200 Q560 92 655 185"
          fill="none"
          stroke="#FF5C2B"
          strokeWidth="1.6"
          strokeOpacity=".85"
        />
        <path
          d="M502 330 Q590 392 668 289"
          fill="none"
          stroke="#9DBEFF"
          strokeWidth="1.2"
          strokeOpacity=".65"
          strokeDasharray="4 5"
          className="cover-dash-slow"
        />
        <path
          d="M598 242 Q622 240 650 196"
          fill="none"
          stroke="#F3EFE7"
          strokeOpacity=".28"
          strokeWidth="1"
          strokeDasharray="2 4"
        />

        {BW_NODES.map((node) => (
          <g key={`${node.x}-${node.y}`}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r + 5}
              fill={node.c}
              opacity=".14"
            />
            <circle cx={node.x} cy={node.y} r={node.r} fill={node.c} />
          </g>
        ))}

        {/* target reticle */}
        <g fill="none" stroke="#FF5C2B">
          <circle cx="655" cy="185" r="17" strokeOpacity=".85" />
          <circle
            cx="655"
            cy="185"
            r="30"
            strokeOpacity=".32"
            strokeDasharray="2 4"
            className="cover-spin-rev"
            style={{ transformOrigin: "655px 185px" }}
          />
          <path
            d="M655 162v-9M655 208v9M632 185h-9M678 185h9"
            strokeOpacity=".85"
          />
        </g>
        <circle cx="655" cy="185" r="2.8" fill="#FF5C2B" />
      </g>

      {/* target label */}
      <g className="font-mono">
        <rect
          x="676"
          y="145"
          width="86"
          height="21"
          rx="4"
          fill="#0B1320"
          stroke="#FF5C2B"
          strokeOpacity=".4"
        />
        <text
          x="719"
          y="159"
          textAnchor="middle"
          fontSize="9.5"
          letterSpacing="1.2"
          fill="#FFB199"
        >
          TRK-042
        </text>
      </g>

      {/* header */}
      <text
        x="48"
        y="62"
        className="font-sans"
        fill="#F3EFE7"
        fontSize="33"
        fontWeight="600"
        letterSpacing="2.5"
      >
        BLACKWIRE
      </text>
      <text
        x="50"
        y="86"
        className="font-mono"
        fill="#9DBEFF"
        fillOpacity=".78"
        fontSize="10.5"
        letterSpacing="2.2"
      >
        GLOBAL OSINT // TELEMETRY CONSOLE
      </text>
      <g className="font-mono">
        <circle cx="686" cy="56" r="3" fill="#FF5C2B" className="cover-pulse" />
        <text
          x="752"
          y="60"
          textAnchor="end"
          fontSize="10"
          letterSpacing="1.6"
          fill="#C9D6EE"
        >
          SIG // 98%
        </text>
      </g>

      {/* live feed panel */}
      <g transform="translate(50 136)">
        <rect
          width="252"
          height="54"
          rx="9"
          fill="#0B1320"
          fillOpacity=".82"
          stroke="#8FB4FF"
          strokeOpacity=".2"
        />
        <circle cx="18" cy="20" r="3.5" fill="#FF5C2B" className="cover-pulse" />
        <text
          x="30"
          y="23.5"
          className="font-mono"
          fontSize="10"
          letterSpacing="1.6"
          fill="#FF9B7A"
        >
          LIVE FEED — GLOBAL
        </text>
        <text
          x="18"
          y="42"
          className="font-mono"
          fontSize="10"
          letterSpacing="1.2"
          fill="#B7C7E2"
          fillOpacity=".82"
        >
          ADS-B · AIS · SGP4 · HLS
        </text>
      </g>

      {/* feed rows */}
      {[
        { t: "TRK-118  UAV / 34,000 FT", c: "#FF5C2B", pulse: true },
        { t: "AIS-208  CARGO / 12.4 KN", c: "#9DBEFF", pulse: false },
        { t: "SAT-019  LEO / 418 KM", c: "#F3EFE7", pulse: false },
      ].map((row, i) => (
        <g key={row.t} transform={`translate(54 ${226 + i * 27})`}>
          <circle
            cx="3"
            cy="-3.5"
            r="2.4"
            fill={row.c}
            className={row.pulse ? "cover-pulse" : undefined}
          />
          <text
            x="15"
            className="font-mono"
            fontSize="10"
            letterSpacing="1.1"
            fill="#B7C7E2"
            fillOpacity=".86"
          >
            {row.t}
          </text>
        </g>
      ))}

      {/* bottom stats */}
      <g transform="translate(50 352)">
        <text
          className="font-mono"
          fontSize="9.5"
          letterSpacing="2"
          fill="#7F92B3"
        >
          ACTIVE TRACKS // LIVE
        </text>
        <text
          y="39"
          className="font-sans"
          fontSize="35"
          fontWeight="600"
          letterSpacing="-1.2"
          fill="#F3EFE7"
        >
          5,000+
        </text>
        <rect y="52" width="252" height="1" fill="#8FB4FF" fillOpacity=".2" />
        {BW_BARS.map((h, i) => (
          <rect
            key={i}
            x={i * 11.6}
            y={88 - h}
            width="6"
            height={h}
            rx="1.5"
            fill={i % 5 === 3 ? "#FF5C2B" : "#6F93CC"}
            fillOpacity={i % 5 === 3 ? 0.85 : 0.55}
            className="cover-pulse"
            style={{ animationDelay: `${i * 0.12}s` }}
          />
        ))}
        <text
          y="108"
          className="font-mono"
          fontSize="9"
          letterSpacing="1.5"
          fill="#8FA6C9"
          fillOpacity=".8"
        >
          ADS-B · AIS · SGP4 · HLS · ONNX
        </text>
      </g>

      <rect
        width="800"
        height="90"
        fill={url("bw-scan")}
        className="cover-scan"
        style={{ transformBox: "view-box" }}
      />
    </CoverFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — ATHENA                                                         */
/* ------------------------------------------------------------------ */

const ATHENA_HEXES = (() => {
  const cells: Array<{ key: string; pts: string; level: number; cx: number; cy: number }> = [];
  const r = 30;
  const w = Math.sqrt(3) * r;
  const h = 1.5 * r;
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 8; col++) {
      const cx = 438 + col * w + (row % 2 ? w / 2 : 0);
      const cy = 118 + row * h;
      if (cx > 762 || cy > 438) continue;
      const dist = Math.hypot(cx - 632, cy - 253);
      let level = 0;
      if (dist < 22) level = 3;
      else if (dist < 92) level = 2;
      else if ((row * 5 + col * 3) % 7 === 0) level = 1;
      const pts = Array.from({ length: 6 }, (_, i) => {
        const angle = (Math.PI / 180) * (60 * i - 30);
        return `${(cx + (r - 3) * Math.cos(angle)).toFixed(1)},${(cy + (r - 3) * Math.sin(angle)).toFixed(1)}`;
      }).join(" ");
      cells.push({ key: `${row}-${col}`, pts, level, cx, cy });
    }
  }
  return cells.sort((a, b) => a.level - b.level);
})();

const ATHENA_LINES = [
  { p: "$", t: "ssh root@10.0.4.7", c: "#E7D9C8" },
  { p: ">", t: "[TRAP: SSH-01] session captured", c: "#FFB547" },
  { p: "$", t: "POST /admin/login HTTP/1.1", c: "#E7D9C8" },
  { p: ">", t: "[TRAP: HTTP-02] canary served", c: "#FFB547" },
  { p: "$", t: "MAIL FROM:<root@internal>", c: "#E7D9C8" },
  { p: ">", t: "[TRAP: SMTP-03] relay tarpitted", c: "#FFB547" },
  { p: "$", t: "PUT /backup/config.zip", c: "#E7D9C8" },
  { p: ">", t: "[TRAP: FILE-04] payload isolated", c: "#7BE0A3" },
];

const ATHENA_HEX_FILL = ["#FFB547", "#FFB547", "#FFB547", "#FFD166"];
const ATHENA_HEX_STROKE = [0.24, 0.38, 0.6, 0.95];

function AthenaCover() {
  const { id, url } = useSvgIds();
  return (
    <CoverFrame className="bg-[#0B0708]">
      <defs>
        <radialGradient id={id("ath-bg")} cx="78%" cy="52%" r="65%">
          <stop offset="0%" stopColor="#5A2A0E" stopOpacity=".55" />
          <stop offset="55%" stopColor="#1E0F0B" stopOpacity=".35" />
          <stop offset="100%" stopColor="#0B0708" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("ath-canary")} cx="35%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#FFE9A8" />
          <stop offset="45%" stopColor="#FFC24D" />
          <stop offset="100%" stopColor="#E07B0E" />
        </radialGradient>
        <radialGradient id={id("ath-glow")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFB547" stopOpacity=".42" />
          <stop offset="100%" stopColor="#FFB547" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id("ath-term")}>
          <rect x="48" y="104" width="300" height="316" rx="14" />
        </clipPath>
      </defs>

      <rect width="800" height="500" fill="#0B0708" />
      <rect width="800" height="500" fill={url("ath-bg")} />

      {/* honeycomb */}
      <g className="cover-grid-fade">
        {ATHENA_HEXES.map((cell) => (
          <polygon
            key={cell.key}
            points={cell.pts}
            fill={ATHENA_HEX_FILL[cell.level]}
            fillOpacity={[0.035, 0.14, 0.2, 0.92][cell.level]}
            stroke={ATHENA_HEX_FILL[cell.level]}
            strokeOpacity={ATHENA_HEX_STROKE[cell.level]}
            strokeWidth={cell.level === 3 ? 1.8 : 1}
            className={cell.level >= 2 ? "cover-pulse" : undefined}
            style={
              cell.level >= 2
                ? { animationDelay: `${(cell.cx + cell.cy) * 0.004}s` }
                : undefined
            }
          />
        ))}
      </g>

      {/* canary glow */}
      <circle cx="632" cy="253" r="112" fill={url("ath-glow")} />

      {/* packet routes */}
      <g fill="none" stroke="#FFB547" strokeWidth="1.5" strokeOpacity=".72">
        <path
          d="M348 172 C450 172 484 250 604 250"
          strokeDasharray="5 7"
          className="cover-dash"
        />
        <path
          d="M348 239 C452 239 500 251 604 252"
          strokeDasharray="5 7"
          className="cover-dash"
          style={{ animationDelay: "-0.9s" }}
        />
        <path
          d="M348 306 C452 306 502 258 604 255"
          strokeDasharray="5 7"
          className="cover-dash"
          style={{ animationDelay: "-1.7s" }}
        />
      </g>
      {[172, 239, 306].map((cy) => (
        <g key={cy}>
          <circle cx="348" cy={cy} r="5" fill="#1A100D" stroke="#FFB547" strokeOpacity=".7" />
          <circle cx="348" cy={cy} r="2" fill="#FFB547" />
        </g>
      ))}

      {/* canary hex */}
      <g className="cover-float">
        <polygon
          points="632,216 664,234 664,270 632,288 600,270 600,234"
          fill="#0F0907"
          stroke="#FFD166"
          strokeOpacity=".65"
          strokeWidth="1.4"
        />
        <polygon
          points="632,222 659,237 659,267 632,282 605,267 605,237"
          fill={url("ath-canary")}
        />
        <circle cx="632" cy="247" r="7" fill="#1A0E08" />
        <path d="M626 252 L629.5 265 H634.5 L638 252 Z" fill="#1A0E08" />
        <rect
          x="578"
          y="297"
          width="108"
          height="23"
          rx="6"
          fill="#120C0A"
          stroke="#FFB547"
          strokeOpacity=".4"
        />
        <text
          x="632"
          y="312"
          textAnchor="middle"
          className="font-mono"
          fontSize="9.5"
          letterSpacing="1.4"
          fill="#FFD28A"
        >
          CANARY // 7F3A
        </text>
      </g>

      {/* terminal */}
      <g>
        <rect
          x="48"
          y="104"
          width="300"
          height="316"
          rx="14"
          fill="#100B0B"
          fillOpacity=".94"
          stroke="#5A3222"
          strokeOpacity=".7"
        />
        <g clipPath={url("ath-term")}>
          <rect x="48" y="104" width="300" height="30" fill="#1A1110" />
          <line x1="48" y1="134" x2="348" y2="134" stroke="#5A3222" strokeOpacity=".55" />
        </g>
        <circle cx="66" cy="119" r="3.4" fill="#FF5A4E" />
        <circle cx="78" cy="119" r="3.4" fill="#FFB547" />
        <circle cx="90" cy="119" r="3.4" fill="#7BE0A3" />
        <text
          x="110"
          y="122.5"
          className="font-mono"
          fontSize="9.5"
          letterSpacing="1.2"
          fill="#B8967F"
        >
          athena — live_capture
        </text>
        {ATHENA_LINES.map((line, i) => (
          <text
            key={line.t}
            x="64"
            y={160 + i * 26.5}
            className="font-mono"
            fontSize="10.4"
            fill={line.c}
          >
            <tspan fill={line.p === "$" ? "#FF8A5B" : "#6F5A4E"}>{line.p} </tspan>
            {line.t}
          </text>
        ))}
        <rect x="64" y="370" width="7" height="12" fill="#FFB547" className="cover-blink" />
        <line x1="64" y1="392" x2="332" y2="392" stroke="#5A3222" strokeOpacity=".5" />
        <text
          x="64"
          y="407"
          className="font-mono"
          fontSize="9"
          letterSpacing="1.2"
          fill="#8C7262"
        >
          RATE-LIMITED · SANITISED · TELEMETRY ON
        </text>
      </g>

      {/* header */}
      <text
        x="48"
        y="62"
        className="font-sans"
        fill="#FFE9D6"
        fontSize="32"
        fontWeight="600"
        letterSpacing="4"
      >
        ATHENA
      </text>
      <text
        x="50"
        y="85"
        className="font-mono"
        fill="#E2A96B"
        fillOpacity=".8"
        fontSize="10.5"
        letterSpacing="2.2"
      >
        HONEYPOT // DECEPTION GRID
      </text>

      <g className="font-mono">
        <rect
          x="592"
          y="38"
          width="160"
          height="27"
          rx="13.5"
          fill="#1A0F0C"
          stroke="#FFB547"
          strokeOpacity=".45"
        />
        <circle cx="608" cy="51.5" r="3" fill="#7BE0A3" className="cover-pulse" />
        <text x="620" y="55.5" fontSize="9.5" letterSpacing="1.4" fill="#FFCF87">
          4 DECOYS ARMED
        </text>
      </g>

      <text
        x="752"
        y="458"
        textAnchor="end"
        className="font-mono"
        fontSize="9.5"
        letterSpacing="1.6"
        fill="#FFCF87"
        fillOpacity=".8"
      >
        SSH · HTTP · SMTP · FILE-DROP
      </text>
    </CoverFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — SynapSYS                                                       */
/* ------------------------------------------------------------------ */

const SYN_BARS = [
  { label: "STOP", h: 46, c: "#35E0C2" },
  { label: "SETUP", h: 30, c: "#2A9E96" },
  { label: "MICRO", h: 22, c: "#35E0C2" },
  { label: "SPEED", h: 38, c: "#FFB547" },
  { label: "DEFECT", h: 18, c: "#2A9E96" },
  { label: "START", h: 26, c: "#35E0C2" },
];

function SynapSysCover() {
  const { id, url } = useSvgIds();
  return (
    <CoverFrame className="bg-[#061014]">
      <defs>
        <linearGradient id={id("syn-gauge")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#35E0C2" />
          <stop offset="100%" stopColor="#6EA8FF" />
        </linearGradient>
        <linearGradient id={id("syn-bg")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A2026" />
          <stop offset="100%" stopColor="#061014" />
        </linearGradient>
        <radialGradient id={id("syn-glow")} cx="18%" cy="58%" r="48%">
          <stop offset="0%" stopColor="#35E0C2" stopOpacity=".16" />
          <stop offset="100%" stopColor="#35E0C2" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="800" height="500" fill={url("syn-bg")} />
      <rect width="800" height="500" fill={url("syn-glow")} />

      {/* blueprint grid */}
      {Array.from({ length: 20 }, (_, i) => (
        <line
          key={`v-${i}`}
          x1={i * 42}
          y1="0"
          x2={i * 42}
          y2="500"
          stroke="#35E0C2"
          strokeOpacity=".045"
        />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={`h-${i}`}
          x1="0"
          y1={i * 42}
          x2="800"
          y2={i * 42}
          stroke="#35E0C2"
          strokeOpacity=".045"
        />
      ))}

      {/* header */}
      <text
        x="48"
        y="62"
        className="font-sans"
        fill="#ECFBF8"
        fontSize="32"
        fontWeight="600"
        letterSpacing="-0.5"
      >
        SynapSYS
      </text>
      <text
        x="50"
        y="85"
        className="font-mono"
        fill="#7CC9C0"
        fontSize="10"
        letterSpacing="2"
      >
        MANUFACTURING DATA ENGINE
      </text>
      <g className="font-mono">
        <rect
          x="572"
          y="38"
          width="180"
          height="27"
          rx="13.5"
          fill="#081A1E"
          stroke="#35E0C2"
          strokeOpacity=".45"
        />
        <circle cx="588" cy="51.5" r="3" fill="#35E0C2" className="cover-pulse" />
        <text x="600" y="55.5" fontSize="9.5" letterSpacing="1.3" fill="#A9EFE5">
          SHIFT A // LIVE TWIN
        </text>
      </g>

      {/* gauge block */}
      <text
        x="50"
        y="130"
        className="font-mono"
        fontSize="9.5"
        letterSpacing="1.8"
        fill="#7CC9C0"
      >
        OVERALL EQUIPMENT EFFECTIVENESS
      </text>
      <circle
        cx="174"
        cy="286"
        r="84"
        fill="none"
        stroke="#12343C"
        strokeWidth="10"
      />
      <circle
        cx="174"
        cy="286"
        r="84"
        fill="none"
        stroke={url("syn-gauge")}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray="456 527.8"
        transform="rotate(-90 174 286)"
      />
      <circle
        cx="174"
        cy="286"
        r="104"
        fill="none"
        stroke="#35E0C2"
        strokeOpacity=".18"
        strokeDasharray="2 7"
        className="cover-spin-rev"
        style={{ transformOrigin: "174px 286px" }}
      />
      <text
        x="174"
        y="274"
        textAnchor="middle"
        className="font-mono"
        fontSize="10"
        letterSpacing="2.2"
        fill="#7CC9C0"
      >
        OEE
      </text>
      <text
        x="174"
        y="307"
        textAnchor="middle"
        className="font-sans"
        fontSize="36"
        fontWeight="600"
        letterSpacing="-1.5"
        fill="#ECFBF8"
      >
        86.4%
      </text>
      <text
        x="174"
        y="326"
        textAnchor="middle"
        className="font-mono"
        fontSize="8.5"
        letterSpacing="1.6"
        fill="#6CA39E"
      >
        ISO 22400
      </text>

      {[
        { label: "AVAIL", value: "91.2%", x: 50 },
        { label: "PERF", value: "96.1%", x: 132 },
        { label: "QUALITY", value: "98.5%", x: 214 },
      ].map((item) => (
        <g key={item.label}>
          <text
            x={item.x}
            y="410"
            className="font-mono"
            fontSize="8.5"
            letterSpacing="1.4"
            fill="#6CA39E"
          >
            {item.label}
          </text>
          <text
            x={item.x}
            y="430"
            className="font-sans"
            fontSize="16"
            fontWeight="500"
            fill="#DDF6F1"
          >
            {item.value}
          </text>
        </g>
      ))}
      <text
        x="50"
        y="462"
        className="font-mono"
        fontSize="8.5"
        letterSpacing="1.4"
        fill="#6CA39E"
      >
        ENERGY 79.3 kW · 44.5% RENEWABLE
      </text>

      {/* digital twin panel */}
      <rect
        x="318"
        y="98"
        width="434"
        height="178"
        rx="14"
        fill="#07161A"
        fillOpacity=".88"
        stroke="#1C4A55"
      />
      <text
        x="336"
        y="124"
        className="font-mono"
        fontSize="9.5"
        letterSpacing="1.6"
        fill="#8AD4CB"
      >
        {"// DIGITAL TWIN — BAY 04"}
      </text>

      {/* conveyor flow */}
      <g fill="none" stroke="#35E0C2" strokeWidth="2">
        <path d="M442 190 C460 190 466 166 478 162" strokeOpacity=".3" />
        <path
          d="M442 190 C460 190 466 166 478 162"
          strokeDasharray="4 9"
          className="cover-dash"
        />
        <path d="M582 160 C606 160 616 188 638 192" strokeOpacity=".3" />
        <path
          d="M582 160 C606 160 616 188 638 192"
          strokeDasharray="4 9"
          className="cover-dash"
          style={{ animationDelay: "-1.1s" }}
        />
      </g>

      {[
        { x: 336, y: 164, name: "MILL-02", state: "RUNNING", load: 78, c: "#35E0C2" },
        { x: 478, y: 132, name: "INJECT-04", state: "RUNNING", load: 64, c: "#FFB547" },
        { x: 638, y: 166, name: "WELD-01", state: "IDLE", load: 22, c: "#6EA8FF" },
      ].map((m, index) => (
        <g
          key={m.name}
          className="cover-float"
          style={{ transitionDelay: `${index * 50}ms` }}
        >
          <rect
            x={m.x}
            y={m.y + 28}
            width="98"
            height="62"
            rx="9"
            fill="#0B1F24"
            stroke="#23525C"
          />
          <circle cx={m.x + 13} cy={m.y + 44} r="3" fill={m.c} className="cover-pulse" />
          <text
            x={m.x + 22}
            y={m.y + 47.5}
            className="font-mono"
            fontSize="9.5"
            fontWeight="600"
            fill="#E6F8F5"
          >
            {m.name}
          </text>
          <text
            x={m.x + 13}
            y={m.y + 63}
            className="font-mono"
            fontSize="7.5"
            letterSpacing="1.1"
            fill={m.c}
          >
            {m.state}
          </text>
          <rect
            x={m.x + 13}
            y={m.y + 72}
            width="72"
            height="4"
            rx="2"
            fill="#14353C"
          />
          <rect
            x={m.x + 13}
            y={m.y + 72}
            width={72 * (m.load / 100)}
            height="4"
            rx="2"
            fill={m.c}
            className="cover-bar"
            style={{ transformOrigin: `${m.x + 13}px ${m.y + 76}px` }}
          />
        </g>
      ))}
      <text
        x="336"
        y="264"
        className="font-mono"
        fontSize="8.5"
        letterSpacing="1.5"
        fill="#6CA39E"
      >
        CONVEYOR FLOW // 98 UNITS / MIN · DEMO TELEMETRY
      </text>

      {/* six losses panel */}
      <rect
        x="318"
        y="290"
        width="434"
        height="150"
        rx="14"
        fill="#07161A"
        fillOpacity=".88"
        stroke="#1C4A55"
      />
      <text
        x="336"
        y="316"
        className="font-mono"
        fontSize="9.5"
        letterSpacing="1.6"
        fill="#8AD4CB"
      >
        {"// SIX BIG LOSSES"}
      </text>
      <text
        x="734"
        y="316"
        textAnchor="end"
        className="font-mono"
        fontSize="8.5"
        letterSpacing="1.3"
        fill="#FFB547"
      >
        22.1H LOST / SHIFT
      </text>
      <line x1="340" y1="408" x2="730" y2="408" stroke="#1C4A55" />
      {SYN_BARS.map((bar, i) => {
        const x = 352 + i * 62;
        const y = 408 - bar.h;
        return (
          <g key={bar.label}>
            <rect
              x={x}
              y={y}
              width="28"
              height={bar.h}
              rx="4"
              fill={bar.c}
              fillOpacity=".88"
              className="cover-bar"
              style={{ transitionDelay: `${i * 45}ms` }}
            />
            <rect
              x={x}
              y={y - 4}
              width="28"
              height="4"
              rx="2"
              fill={bar.c}
              fillOpacity=".3"
            />
            <text
              x={x + 14}
              y="425"
              textAnchor="middle"
              className="font-mono"
              fontSize="7.5"
              letterSpacing="1"
              fill="#79ABA7"
            >
              {bar.label}
            </text>
          </g>
        );
      })}
    </CoverFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 04 — Orbit Matrix                                                   */
/* ------------------------------------------------------------------ */

function OrbitDoc({
  x,
  y,
  width,
  height,
  rotate,
  color,
  title,
  className,
  children,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  rotate: number;
  color: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <g transform={`rotate(${rotate} ${x + width / 2} ${y + height / 2})`}>
      <g className={cn("orbit-card", className)}>
        <rect
          x={x}
          y={y + 5}
          width={width}
          height={height}
          rx="11"
          fill="#020308"
          opacity=".45"
        />
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx="11"
          fill="#11141C"
          stroke="#2D3242"
        />
        <path
          d={`M${x + 11} ${y + 0.5} H${x + width - 11} Q${x + width - 0.5} ${y + 0.5} ${x + width - 0.5} ${y + 11} V${y + 27} H${x + 0.5} V${y + 11} Q${x + 0.5} ${y + 0.5} ${x + 11} ${y + 0.5} Z`}
          fill="#F3EFE7"
        />
        <circle cx={x + 15} cy={y + 14} r="4" fill={color} />
        <text
          x={x + 25}
          y={y + 17.5}
          className="font-sans"
          fontSize="10.5"
          fontWeight="600"
          fill="#15171E"
        >
          {title}
        </text>
        <rect x={x + 0.5} y={y + 28} width={width - 1} height="1" fill="#2D3242" />
        {children}
      </g>
    </g>
  );
}

function OrbitMatrixCover() {
  const { id, url } = useSvgIds();
  return (
    <CoverFrame className="bg-[#090A10]">
      <defs>
        <pattern id={id("orb-dots")} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="1.1" fill="#9BA5C4" fillOpacity=".32" />
        </pattern>
        <radialGradient id={id("orb-glow")} cx="42%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#5B8CFF" stopOpacity=".14" />
          <stop offset="100%" stopColor="#5B8CFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("orb-ai")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6EA8FF" />
          <stop offset="100%" stopColor="#55E6A5" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="#090A10" />
      <rect width="800" height="500" fill={url("orb-dots")} />
      <circle cx="400" cy="270" r="300" fill={url("orb-glow")} />

      {/* connections behind the cards */}
      <g fill="none" strokeWidth="2.2" strokeLinecap="round">
        <path d="M258 208 C300 194 296 150 330 142" stroke="#6EA8FF" strokeOpacity=".25" />
        <path
          d="M258 208 C300 194 296 150 330 142"
          stroke="#6EA8FF"
          strokeDasharray="5 8"
          className="cover-dash"
        />
        <path d="M528 150 C560 152 552 216 578 224" stroke="#55E6A5" strokeOpacity=".25" />
        <path
          d="M528 150 C560 152 552 216 578 224"
          stroke="#55E6A5"
          strokeDasharray="5 8"
          className="cover-dash"
          style={{ animationDelay: "-0.9s" }}
        />
        <path d="M424 214 C424 252 380 264 372 298" stroke="#FFC857" strokeOpacity=".25" />
        <path
          d="M424 214 C424 252 380 264 372 298"
          stroke="#FFC857"
          strokeDasharray="5 8"
          className="cover-dash"
          style={{ animationDelay: "-1.5s" }}
        />
        <path d="M164 274 C214 286 226 322 268 340" stroke="#FF6B6B" strokeOpacity=".25" />
        <path
          d="M164 274 C214 286 226 322 268 340"
          stroke="#FF6B6B"
          strokeDasharray="5 8"
          className="cover-dash"
          style={{ animationDelay: "-2.1s" }}
        />
      </g>

      {/* anchor nodes */}
      {[
        { x: 258, y: 208, c: "#6EA8FF" },
        { x: 330, y: 142, c: "#6EA8FF" },
        { x: 528, y: 150, c: "#55E6A5" },
        { x: 578, y: 224, c: "#55E6A5" },
        { x: 424, y: 214, c: "#FFC857" },
        { x: 372, y: 298, c: "#FFC857" },
        { x: 164, y: 274, c: "#FF6B6B" },
        { x: 268, y: 340, c: "#FF6B6B" },
      ].map((node) => (
        <g key={`${node.x}-${node.y}`}>
          <circle cx={node.x} cy={node.y} r="8" fill={node.c} opacity=".18" />
          <circle cx={node.x} cy={node.y} r="4" fill={node.c} />
        </g>
      ))}

      <OrbitDoc
        x={70}
        y={150}
        width={190}
        height={124}
        rotate={-6}
        color="#6EA8FF"
        title="Q4 Strategy.doc"
      >
        <rect x="84" y="192" width="118" height="8" rx="4" fill="#6EA8FF" fillOpacity=".75" />
        <rect x="84" y="210" width="150" height="5" rx="2.5" fill="#9BA5C4" fillOpacity=".42" />
        <rect x="84" y="224" width="132" height="5" rx="2.5" fill="#9BA5C4" fillOpacity=".28" />
        <rect x="84" y="238" width="92" height="5" rx="2.5" fill="#9BA5C4" fillOpacity=".28" />
        <rect x="84" y="252" width="46" height="10" rx="5" fill="#FF5C2B" fillOpacity=".85" />
      </OrbitDoc>

      <OrbitDoc
        x={330}
        y={82}
        width={200}
        height={132}
        rotate={3}
        color="#55E6A5"
        title="Metrics.sheet"
      >
        <line x1="346" y1="188" x2="516" y2="188" stroke="#2D3242" />
        {[18, 30, 22, 40, 34, 48].map((h, i) => (
          <rect
            key={i}
            x={348 + i * 27}
            y={186 - h}
            width="14"
            height={h}
            rx="3"
            fill={i === 5 ? "#55E6A5" : "#55E6A5"}
            fillOpacity={i === 5 ? 0.95 : 0.4}
          />
        ))}
        <text x="346" y="204" className="font-mono" fontSize="8" letterSpacing="1.2" fill="#7E88A6">
          B12:F12 // AUTOSUM
        </text>
      </OrbitDoc>

      <OrbitDoc
        x={572}
        y={174}
        width={178}
        height={126}
        rotate={6}
        color="#FFC857"
        title="Launch.deck"
      >
        <rect x="586" y="216" width="150" height="70" rx="7" fill="#171B26" stroke="#2D3242" />
        <text x="598" y="252" className="font-sans" fontSize="26" fontWeight="600" fill="#FFC857">
          07
        </text>
        <text x="636" y="245" className="font-mono" fontSize="8" letterSpacing="1.1" fill="#C9D1E6">
          SLIDES
        </text>
        <text x="636" y="258" className="font-mono" fontSize="7.5" letterSpacing="1" fill="#7E88A6">
          3 MIN READ
        </text>
      </OrbitDoc>

      <OrbitDoc
        x={270}
        y={300}
        width={206}
        height={112}
        rotate={-2}
        color="#FF6B6B"
        title="Research Brief"
      >
        <rect x="284" y="343" width="168" height="5" rx="2.5" fill="#9BA5C4" fillOpacity=".42" />
        <rect x="284" y="356" width="144" height="5" rx="2.5" fill="#9BA5C4" fillOpacity=".28" />
        <rect x="284" y="369" width="112" height="5" rx="2.5" fill="#9BA5C4" fillOpacity=".28" />
        <circle cx="454" cy="388" r="7" fill="#FF6B6B" fillOpacity=".85" />
      </OrbitDoc>

      {/* top bar */}
      <rect width="800" height="50" fill="#0C0D14" />
      <line x1="0" y1="50" x2="800" y2="50" stroke="#222636" />
      <circle cx="42" cy="25" r="13" fill="#10131C" stroke="#6EA8FF" strokeOpacity=".7" />
      <circle cx="42" cy="25" r="6" fill="none" stroke="#FF5C2B" strokeWidth="1.6" />
      <circle cx="50" cy="20" r="2.2" fill="#6EA8FF" />
      <text x="64" y="23" className="font-sans" fontSize="12" fontWeight="600" fill="#F3EFE7">
        Untitled Workspace
      </text>
      <text x="64" y="37" className="font-mono" fontSize="7.5" letterSpacing="1.4" fill="#7E88A6">
        FILE  EDIT  VIEW  PRESENT
      </text>

      <rect x="596" y="11" width="70" height="28" rx="14" fill="#141826" stroke={url("orb-ai")} />
      <text x="631" y="29" textAnchor="middle" className="font-sans" fontSize="10" fontWeight="600" fill="#A8C8FF">
        ✦ Orbit AI
      </text>
      <rect x="674" y="11" width="102" height="28" rx="14" fill="#5B8CFF" />
      <text x="725" y="29" textAnchor="middle" className="font-sans" fontSize="10" fontWeight="600" fill="#07101F">
        Share  ↗
      </text>

      {/* minimap */}
      <g className="cover-float">
        <circle cx="732" cy="100" r="32" fill="#0C0E16" fillOpacity=".92" stroke="#2D3242" />
        <circle cx="732" cy="100" r="20" fill="none" stroke="#6EA8FF" strokeOpacity=".25" strokeDasharray="2 4" />
        <circle cx="724" cy="92" r="3" fill="#FF6B6B" />
        <circle cx="742" cy="96" r="2.4" fill="#6EA8FF" />
        <circle cx="730" cy="110" r="2.4" fill="#55E6A5" />
        <circle cx="744" cy="112" r="2" fill="#FFC857" />
        <circle cx="732" cy="100" r="1.6" fill="#F3EFE7" />
      </g>

      {/* bottom HUD */}
      <g className="font-mono">
        <rect x="28" y="438" width="212" height="36" rx="11" fill="#0C0E16" stroke="#2D3242" />
        <circle cx="44" cy="456" r="3" fill="#55E6A5" className="cover-pulse" />
        <text x="54" y="459.5" fontSize="8.8" letterSpacing="0.4" fill="#C9D1E6">
          Workspace Dist: 0px | Scale: 85%
        </text>
        <rect x="284" y="438" width="252" height="36" rx="18" fill="#0C0E16" stroke="#2D3242" />
        <text x="302" y="459.5" fontSize="8.8" letterSpacing="0.6" fill="#C9D1E6">
          Timeline History
        </text>
        <line x1="396" y1="456" x2="486" y2="456" stroke="#5B8CFF" strokeWidth="3" strokeLinecap="round" />
        <circle cx="446" cy="456" r="5" fill="#6EA8FF" />
        <text x="496" y="459.5" fontSize="8.4" letterSpacing="0.5" fill="#55E6A5">
          Saved
        </text>
      </g>
    </CoverFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 05 — PulsePilot                                                     */
/* ------------------------------------------------------------------ */

function buildEcgPath(y: number, startX = 24, endX = 776, step = 124) {
  let d = `M ${startX} ${y}`;
  const beats = Math.floor((endX - startX) / step);
  for (let i = 0; i < beats; i++) {
    const x = startX + i * step;
    d += ` L ${x + 22} ${y} Q ${x + 31} ${y - 9} ${x + 40} ${y} L ${x + 52} ${y} L ${x + 57} ${y + 11} L ${x + 64} ${y - 48} L ${x + 72} ${y + 30} L ${x + 78} ${y} L ${x + 92} ${y} Q ${x + 102} ${y - 15} ${x + 113} ${y} L ${x + step} ${y}`;
  }
  d += ` L ${endX} ${y}`;
  return d;
}

const PULSE_ECG = buildEcgPath(374);

function PulsePilotCover() {
  const { id, url } = useSvgIds();
  return (
    <CoverFrame className="bg-[#05110F]">
      <defs>
        <radialGradient id={id("pp-bg")} cx="28%" cy="46%" r="62%">
          <stop offset="0%" stopColor="#0E3B35" stopOpacity=".85" />
          <stop offset="55%" stopColor="#071A17" stopOpacity=".5" />
          <stop offset="100%" stopColor="#05110F" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("pp-orb")} cx="36%" cy="30%" r="74%">
          <stop offset="0%" stopColor="#E5FFF6" />
          <stop offset="18%" stopColor="#63EFC5" />
          <stop offset="46%" stopColor="#19A58C" />
          <stop offset="78%" stopColor="#083B35" />
          <stop offset="100%" stopColor="#041614" />
        </radialGradient>
        <linearGradient id={id("pp-ecg")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2EE6A8" stopOpacity=".15" />
          <stop offset="25%" stopColor="#2EE6A8" />
          <stop offset="100%" stopColor="#5FE3F2" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="#05110F" />
      <rect width="800" height="500" fill={url("pp-bg")} />

      {/* header */}
      <text
        x="48"
        y="62"
        className="font-sans"
        fill="#ECFFF9"
        fontSize="32"
        fontWeight="600"
        letterSpacing="-0.5"
      >
        PulsePilot
      </text>
      <text
        x="50"
        y="85"
        className="font-mono"
        fill="#73C7B6"
        fontSize="10"
        letterSpacing="2"
      >
        CIRCADIAN COCKPIT // LOCAL-FIRST
      </text>
      <g className="font-mono">
        <rect
          x="564"
          y="38"
          width="188"
          height="27"
          rx="13.5"
          fill="#08201C"
          stroke="#2EE6A8"
          strokeOpacity=".45"
        />
        <circle cx="580" cy="51.5" r="3" fill="#2EE6A8" className="cover-pulse" />
        <text x="592" y="55.5" fontSize="9.5" letterSpacing="1.3" fill="#A5F2DF">
          STATE // DEEP_FOCUS
        </text>
      </g>

      {/* orb rings */}
      <g
        className="cover-spin-slow"
        style={{ transformOrigin: "246px 252px" }}
      >
        <circle
          cx="246"
          cy="252"
          r="146"
          fill="none"
          stroke="#2EE6A8"
          strokeOpacity=".32"
          strokeDasharray="2 9"
        />
      </g>
      <circle
        cx="246"
        cy="252"
        r="130"
        fill="none"
        stroke="#2EE6A8"
        strokeOpacity=".28"
        strokeWidth="1.5"
      />
      <circle
        cx="246"
        cy="252"
        r="130"
        fill="none"
        stroke="#2EE6A8"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="150 667"
        transform="rotate(-58 246 252)"
      />
      <circle
        cx="246"
        cy="252"
        r="130"
        fill="none"
        stroke="#5FE3F2"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="64 753"
        transform="rotate(108 246 252)"
      />

      {/* orb */}
      <circle
        cx="246"
        cy="252"
        r="106"
        fill="none"
        stroke="#2EE6A8"
        strokeOpacity=".28"
        className="cover-pulse"
      />
      <circle cx="246" cy="252" r="98" fill={url("pp-orb")} />
      <ellipse
        cx="214"
        cy="204"
        rx="42"
        ry="20"
        fill="#FFFFFF"
        fillOpacity=".16"
        transform="rotate(-28 214 204)"
      />
      <circle
        cx="246"
        cy="252"
        r="98"
        fill="none"
        stroke="#B8FFE9"
        strokeOpacity=".35"
      />

      {/* side micro labels */}
      <g className="font-mono" fontSize="8" letterSpacing="1.6" fill="#67B9A8">
        <text x="48" y="234">LOCAL VAULT</text>
        <text x="48" y="247" fill="#D7FFF4">ON-DEVICE</text>
        <line x1="48" y1="256" x2="112" y2="256" stroke="#2A5A51" />
        <text x="48" y="276">MCP ACTIONS</text>
        <text x="48" y="289" fill="#FFC857">APPROVAL GATED</text>
      </g>

      {/* metrics panel */}
      <rect
        x="432"
        y="104"
        width="320"
        height="104"
        rx="14"
        fill="#081B18"
        fillOpacity=".9"
        stroke="#1B4740"
      />
      <text
        x="450"
        y="130"
        className="font-mono"
        fontSize="9"
        letterSpacing="1.6"
        fill="#8AD9C8"
      >
        {"// LIVE BIOMETRICS"}
      </text>
      {[
        { label: "RHR", value: "74", unit: "BPM", x: 450, c: "#ECFFF9" },
        { label: "FATIGUE", value: "84", unit: "%", x: 562, c: "#FFC857" },
        { label: "STATE", value: "FOCUS", unit: "", x: 676, c: "#2EE6A8" },
      ].map((metric) => (
        <g key={metric.label}>
          <text
            x={metric.x}
            y="160"
            className="font-mono"
            fontSize="8.5"
            letterSpacing="1.6"
            fill="#6FAF9F"
          >
            {metric.label}
          </text>
          <text
            x={metric.x}
            y="188"
            className="font-sans"
            fontSize={metric.value.length > 3 ? 20 : 27}
            fontWeight="600"
            letterSpacing="-0.6"
            fill={metric.c}
          >
            {metric.value}
          </text>
          {metric.unit && (
            <text
              x={metric.x + (metric.value.length > 2 ? 36 : 32)}
              y="188"
              className="font-mono"
              fontSize="8.5"
              letterSpacing="1"
              fill="#6FAF9F"
            >
              {metric.unit}
            </text>
          )}
        </g>
      ))}
      <line x1="546" y1="148" x2="546" y2="190" stroke="#1B4740" />
      <line x1="660" y1="148" x2="660" y2="190" stroke="#1B4740" />

      {/* approval card */}
      <g className="cover-float">
        <rect
          x="432"
          y="224"
          width="320"
          height="96"
          rx="14"
          fill="#081B18"
          fillOpacity=".9"
          stroke="#1B4740"
        />
        <circle cx="451" cy="246" r="3" fill="#FFC857" className="cover-pulse" />
        <text
          x="460"
          y="249.5"
          className="font-mono"
          fontSize="8.5"
          letterSpacing="1.6"
          fill="#FFC857"
        >
          MCP ACTION // AWAITING APPROVAL
        </text>
        <text
          x="450"
          y="275"
          className="font-sans"
          fontSize="13.5"
          fontWeight="500"
          fill="#ECFFF9"
        >
          Reschedule deep-work block?
        </text>
        <rect x="450" y="288" width="88" height="24" rx="7" fill="#2EE6A8" />
        <text
          x="494"
          y="304"
          textAnchor="middle"
          className="font-sans"
          fontSize="10.5"
          fontWeight="600"
          fill="#041713"
        >
          Approve
        </text>
        <rect x="546" y="288" width="82" height="24" rx="7" fill="none" stroke="#2C6157" />
        <text
          x="587"
          y="304"
          textAnchor="middle"
          className="font-sans"
          fontSize="10.5"
          fontWeight="500"
          fill="#9ED9CC"
        >
          Dismiss
        </text>
        <text
          x="734"
          y="304"
          textAnchor="end"
          className="font-mono"
          fontSize="8.5"
          letterSpacing="1.2"
          fill="#6FAF9F"
        >
          1 / 2
        </text>
      </g>

      {/* ECG baseline */}
      <g fill="none">
        <path d={PULSE_ECG} stroke="#2EE6A8" strokeOpacity=".14" strokeWidth="10" />
        <path d={PULSE_ECG} stroke={url("pp-ecg")} strokeWidth="2.2" strokeLinejoin="round" />
        <path
          d={PULSE_ECG}
          pathLength={1000}
          stroke="#EAFFFA"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="70 930"
          className="cover-trace"
        />
      </g>

      <text
        x="50"
        y="434"
        className="font-mono"
        fontSize="9"
        letterSpacing="1.6"
        fill="#7FCAB9"
      >
        LEAD-II // REAL-TIME ECG TELEMETRY
      </text>
      <text
        x="750"
        y="434"
        textAnchor="end"
        className="font-mono"
        fontSize="9"
        letterSpacing="1.6"
        fill="#7FCAB9"
      >
        ZERO CLOUD · ZERO TELEMETRY LEAVES DEVICE
      </text>
      <text
        x="50"
        y="462"
        className="font-mono"
        fontSize="8.5"
        letterSpacing="1.5"
        fill="#4F8A7E"
      >
        PULSE ORB · ARC TACHOMETERS · BROWSER AGENT
      </text>
    </CoverFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 06 — AI README Generator                                            */
/* ------------------------------------------------------------------ */

const README_LINES: Array<{
  n: string;
  parts: Array<{ t: string; c?: string; b?: boolean }>;
}> = [
  { n: "01", parts: [{ t: "# Orbit Matrix", c: "#7AB8FF", b: true }] },
  { n: "02", parts: [] },
  {
    n: "03",
    parts: [
      { t: "> ", c: "#4E678C" },
      { t: "A spatial workspace for Google Workspace files.", c: "#C9D8EE" },
    ],
  },
  { n: "04", parts: [] },
  { n: "05", parts: [{ t: "## Features", c: "#7AB8FF", b: true }] },
  {
    n: "06",
    parts: [
      { t: "- ", c: "#4E678C" },
      { t: "Infinite canvas with visual logic threads", c: "#C9D8EE" },
    ],
  },
  {
    n: "07",
    parts: [
      { t: "- ", c: "#4E678C" },
      { t: "Google Drive, Calendar & Picker APIs", c: "#C9D8EE" },
    ],
  },
  {
    n: "08",
    parts: [
      { t: "- ", c: "#4E678C" },
      { t: "Share layouts with an encoded link", c: "#C9D8EE" },
    ],
  },
  { n: "09", parts: [] },
  { n: "10", parts: [{ t: "## Quick start", c: "#7AB8FF", b: true }] },
  {
    n: "11",
    parts: [
      { t: "npm install && npm run dev", c: "#9BE7B0" },
    ],
  },
];

function ReadmeGeneratorCover() {
  const { id, url } = useSvgIds();
  return (
    <CoverFrame className="bg-[#070D18]">
      <defs>
        <radialGradient id={id("rd-bg")} cx="88%" cy="12%" r="72%">
          <stop offset="0%" stopColor="#1E5BFF" stopOpacity=".42" />
          <stop offset="55%" stopColor="#0F2E6B" stopOpacity=".18" />
          <stop offset="100%" stopColor="#070D18" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("rd-btn")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#46AEFF" />
          <stop offset="100%" stopColor="#2D8CFF" />
        </linearGradient>
        <clipPath id={id("rd-window")}>
          <rect x="44" y="92" width="712" height="372" rx="16" />
        </clipPath>
      </defs>

      <rect width="800" height="500" fill="#070D18" />
      <rect width="800" height="500" fill={url("rd-bg")} />
      <g fill="#9CC4FF" opacity=".55">
        <circle cx="528" cy="44" r="1.4" />
        <circle cx="552" cy="28" r="1" />
        <circle cx="700" cy="76" r="1.2" />
        <circle cx="774" cy="106" r="1.5" />
        <circle cx="500" cy="76" r="1" />
        <circle cx="742" cy="34" r="1" />
      </g>

      {/* top labels */}
      <text
        x="44"
        y="46"
        className="font-sans"
        fill="#F3F7FF"
        fontSize="23"
        fontWeight="600"
        letterSpacing="-0.4"
      >
        AI README Generator
      </text>
      <text
        x="46"
        y="68"
        className="font-mono"
        fill="#7FB8FF"
        fontSize="9.5"
        letterSpacing="2"
      >
        PUBLISHED VS CODE EXTENSION
      </text>
      <g className="font-mono">
        <rect
          x="556"
          y="26"
          width="200"
          height="26"
          rx="13"
          fill="#0B1830"
          stroke="#3EA6FF"
          strokeOpacity=".45"
        />
        <circle cx="573" cy="39" r="3" fill="#3EA6FF" className="cover-pulse" />
        <text x="585" y="42.5" fontSize="8.6" letterSpacing="1.2" fill="#A8D1FF">
          VISUAL STUDIO MARKETPLACE
        </text>
      </g>

      {/* editor window */}
      <g className="cover-float">
        <rect
          x="44"
          y="92"
          width="712"
          height="372"
          rx="16"
          fill="#0B1322"
          stroke="#28406A"
        />
        <g clipPath={url("rd-window")}>
          <rect x="44" y="92" width="712" height="36" fill="#111D32" />
          <line x1="44" y1="128" x2="756" y2="128" stroke="#22385C" />
          <rect x="44" y="128" width="712" height="32" fill="#0A1120" />
          <rect x="44" y="128" width="152" height="32" fill="#0B1322" />
          <rect x="44" y="128" width="152" height="2" fill="#3EA6FF" />
          <rect x="44" y="160" width="38" height="304" fill="#0A1120" />
          <line x1="82" y1="160" x2="82" y2="464" stroke="#1C2F4D" />
        </g>
        <circle cx="66" cy="110" r="4" fill="#FF6B6B" />
        <circle cx="80" cy="110" r="4" fill="#FFC857" />
        <circle cx="94" cy="110" r="4" fill="#55E6A5" />
        <text
          x="386"
          y="114"
          textAnchor="middle"
          className="font-mono"
          fontSize="9.5"
          letterSpacing="0.8"
          fill="#8CA5C8"
        >
          Orbit-Matrix — README.md
        </text>
        <text x="98" y="149" className="font-mono" fontSize="9.5" fill="#7FB8FF">
          # README.md
        </text>
        <text x="214" y="149" className="font-mono" fontSize="9.5" fill="#4E678C">
          extension.ts
        </text>

        {/* activity bar icons */}
        <g stroke="#52739F" strokeWidth="1.4" fill="none">
          <rect x="57" y="176" width="12" height="15" rx="2" stroke="#7FB8FF" />
          <line x1="60" y1="181" x2="66" y2="181" />
          <line x1="60" y1="185" x2="66" y2="185" />
          <circle cx="63" cy="214" r="6" />
          <line x1="67" y1="218" x2="72" y2="223" />
          <circle cx="63" cy="254" r="2.2" />
          <circle cx="63" cy="264" r="2.2" />
          <circle cx="63" cy="274" r="2.2" />
          <rect x="57" y="300" width="12" height="12" rx="2" />
        </g>

        {/* code */}
        <line x1="96" y1="160" x2="96" y2="464" stroke="#162842" />
        {README_LINES.map((line, i) => {
          const y = 186 + i * 21.5;
          return (
            <g key={line.n}>
              <text
                x="90"
                y={y}
                textAnchor="end"
                className="font-mono"
                fontSize="9.5"
                fill="#3F587F"
              >
                {line.n}
              </text>
              <text x="110" y={y} className="font-mono" fontSize="11" fill="#C9D8EE">
                {line.parts.map((part, j) => (
                  <tspan
                    key={j}
                    fill={part.c}
                    fontWeight={part.b ? 600 : 400}
                  >
                    {part.t}
                  </tspan>
                ))}
                {i === 0 && (
                  <tspan fill="#7FB8FF" className="cover-blink">
                    ▍
                  </tspan>
                )}
              </text>
            </g>
          );
        })}

        {/* prompt pill */}
        <rect
          x="100"
          y="414"
          width="338"
          height="32"
          rx="10"
          fill="#0F1C31"
          stroke="#2F4E7E"
        />
        <text x="116" y="434" className="font-mono" fontSize="9.8" fill="#9FC7FF">
          <tspan fill="#5E82B5">Ctrl+Shift+P</tspan>
          <tspan fill="#4E678C">  →  </tspan>
          <tspan fill="#E6F1FF" fontWeight={600}>
            AI: Generate README.md
          </tspan>
        </text>
      </g>

      {/* AI draft card */}
      <g className="cover-card" style={{ transformOrigin: "660px 250px" }}>
        <rect x="580" y="162" width="172" height="196" rx="14" fill="#02060C" opacity=".5" />
        <rect x="574" y="156" width="172" height="196" rx="14" fill="#F3EFE7" />
        <text
          x="590"
          y="180"
          className="font-mono"
          fontSize="8"
          letterSpacing="1.8"
          fill="#8A4B32"
        >
          AI DRAFT // READY
        </text>
        <g
          className="cover-pulse"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <path
            d="M724 170 L727 178 L735 181 L727 184 L724 192 L721 184 L713 181 L721 178 Z"
            fill="#FF5C2B"
          />
        </g>
        <text
          x="590"
          y="205"
          className="font-sans"
          fontSize="16"
          fontWeight="600"
          letterSpacing="-0.3"
          fill="#15171E"
        >
          README ready.
        </text>
        {["Workspace scanned", "package.json parsed", "Markdown drafted"].map(
          (item, i) => (
            <g key={item}>
              <circle cx="596" cy={228 + i * 21} r="6" fill="#178A5B" />
              <path
                d={`M593 ${228 + i * 21} l2.2 2.4 l4 -4.6`}
                fill="none"
                stroke="#F3EFE7"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="609"
                y={231.5 + i * 21}
                className="font-sans"
                fontSize="10.2"
                fontWeight="500"
                fill="#2A2C33"
              >
                {item}
              </text>
            </g>
          ),
        )}
        <line x1="590" y1="286" x2="730" y2="286" stroke="#D6D0C4" />
        <rect x="590" y="299" width="140" height="30" rx="8" fill={url("rd-btn")} />
        <text
          x="660"
          y="317.5"
          textAnchor="middle"
          className="font-sans"
          fontSize="10.2"
          fontWeight="600"
          fill="#04101F"
        >
          Insert into editor
        </text>
      </g>
    </CoverFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 07 — Stellar HUD                                                    */
/* ------------------------------------------------------------------ */

const STELLAR_STARS = Array.from({ length: 48 }, (_, i) => ({
  x: Number(((i * 173.3 + 37) % 800).toFixed(1)),
  y: Number(((i * 97.7 + 61) % 470).toFixed(1)),
  r: Number((0.55 + ((i * 7) % 10) / 11).toFixed(2)),
  o: Number((0.16 + ((i * 3) % 10) / 15).toFixed(2)),
}));

function StellarHudCover() {
  const { id, url } = useSvgIds();
  return (
    <CoverFrame className="bg-[#060503]">
      <defs>
        <radialGradient id={id("st-earth")} cx="50%" cy="0%" r="80%">
          <stop offset="0%" stopColor="#3B2404" stopOpacity=".8" />
          <stop offset="45%" stopColor="#150E03" stopOpacity=".55" />
          <stop offset="100%" stopColor="#060503" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("st-glow")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFB000" stopOpacity=".28" />
          <stop offset="100%" stopColor="#FFB000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("st-scan")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFB000" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFB000" stopOpacity=".1" />
          <stop offset="100%" stopColor="#FFB000" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="#060503" />
      {STELLAR_STARS.map((star, i) => (
        <circle
          key={i}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill="#FFE9B8"
          opacity={star.o}
        />
      ))}

      {/* earth limb */}
      <circle cx="400" cy="622" r="324" fill={url("st-earth")} />
      <circle cx="400" cy="622" r="324" fill="none" stroke="#FFB000" strokeOpacity=".5" strokeWidth="1.2" />
      {[
        { rx: 324, ry: 70 },
        { rx: 324, ry: 160 },
        { rx: 240, ry: 324 },
        { rx: 120, ry: 324 },
      ].map((lat, i) => (
        <ellipse
          key={i}
          cx="400"
          cy="622"
          rx={lat.rx}
          ry={lat.ry}
          fill="none"
          stroke="#FFB000"
          strokeOpacity=".12"
        />
      ))}

      {/* orbit */}
      <g transform="rotate(-16 400 372)">
        <ellipse
          cx="400"
          cy="372"
          rx="168"
          ry="44"
          fill="none"
          stroke="#FFB000"
          strokeOpacity=".55"
          strokeDasharray="4 7"
          className="cover-dash-slow"
        />
      </g>
      <circle cx="238" cy="418" r="12" fill={url("st-glow")} />
      <circle cx="238" cy="418" r="4" fill="#FFB000" />
      <circle
        cx="238"
        cy="418"
        r="4"
        fill="none"
        stroke="#FFB000"
        strokeWidth="1.2"
        className="cover-ping"
      />
      <text x="254" y="428" className="font-mono" fontSize="8.5" letterSpacing="1.4" fill="#FFD27A">
        ISS · 418 KM
      </text>

      {/* top command boxes */}
      <g className="font-mono">
        <rect x="40" y="22" width="330" height="42" fill="#0B0903" stroke="#FFB000" strokeOpacity=".55" />
        <text x="54" y="40" fontSize="10" letterSpacing="1.2" fill="#FFB000">
          OBJ:~$
        </text>
        <text x="54" y="55" fontSize="9.5" fill="#9D7B3D">
          Set daily objective...
        </text>

        <rect x="378" y="22" width="230" height="42" fill="#0B0903" stroke="#FFB000" strokeOpacity=".55" />
        <text x="392" y="47" fontSize="10" letterSpacing="0.8" fill="#FFB000">
          ROOT@SYSTEM:~$
        </text>
        <text x="486" y="47" fontSize="8.5" fill="#7A5F2C">
          search
        </text>

        <rect x="616" y="22" width="68" height="42" fill="#0B0903" stroke="#FFB000" strokeOpacity=".55" />
        <text x="650" y="47" textAnchor="middle" fontSize="8.5" letterSpacing="1" fill="#FFB000">
          AUDIO
        </text>

        <rect x="692" y="22" width="68" height="42" fill="#0B0903" stroke="#FF5A4E" strokeOpacity=".8" />
        <text x="726" y="47" textAnchor="middle" fontSize="8.5" letterSpacing="1" fill="#FF5A4E">
          LOCK
        </text>
      </g>

      {/* clock block */}
      <text x="42" y="120" className="font-mono" fontSize="10" letterSpacing="2" fill="#FFB000">
        UPLINK ESTABLISHED // ONLINE
      </text>
      <text
        x="40"
        y="165"
        className="font-mono"
        fontSize="50"
        fontWeight="700"
        letterSpacing="-1.5"
        fill="#FFB000"
      >
        13:27:17
      </text>
      <text x="42" y="188" className="font-mono" fontSize="10.5" letterSpacing="1.6" fill="#E8D9B8">
        MONDAY, DEC 28, 2026
      </text>

      {/* diagnostics */}
      <rect x="40" y="208" width="196" height="80" fill="#0B0903" fillOpacity=".78" stroke="#FFB000" strokeOpacity=".45" />
      <text x="54" y="228" className="font-mono" fontSize="9.5" letterSpacing="1.2" fill="#FFB000">
        {"// DIAGNOSTICS"}
      </text>
      <line x1="54" y1="235" x2="222" y2="235" stroke="#FFB000" strokeOpacity=".4" />
      <text x="54" y="254" className="font-mono" fontSize="9" fill="#C9B07A">PWR:</text>
      <text x="222" y="254" textAnchor="end" className="font-mono" fontSize="9" fill="#FFB000">98% [AC]</text>
      <text x="54" y="274" className="font-mono" fontSize="9" fill="#C9B07A">NET:</text>
      <text x="222" y="274" textAnchor="end" className="font-mono" fontSize="9" fill="#FFB000">ONLINE</text>

      {/* focus pill */}
      <g className="cover-float">
        <rect x="300" y="232" width="142" height="44" fill="#0B0903" fillOpacity=".86" stroke="#FFB000" strokeOpacity=".6" />
        <text x="371" y="249" textAnchor="middle" className="font-mono" fontSize="8" letterSpacing="1.8" fill="#B59454">
          FOCUS TIMER
        </text>
        <text x="371" y="267" textAnchor="middle" className="font-mono" fontSize="14" fontWeight="700" letterSpacing="1.2" fill="#FFB000">
          25:00
        </text>
      </g>

      {/* telemetry panel */}
      <rect x="520" y="112" width="240" height="100" fill="#0B0903" fillOpacity=".82" stroke="#FFB000" strokeOpacity=".5" />
      <text x="534" y="132" className="font-mono" fontSize="9.5" letterSpacing="1.2" fill="#FFB000">
        {"// ORBITAL TELEMETRY: ISS"}
      </text>
      <line x1="534" y1="139" x2="746" y2="139" stroke="#FFB000" strokeOpacity=".4" />
      {[
        ["LAT / LON", "-5.48°, -13.79°"],
        ["VELOCITY", "27,586 KM/H"],
        ["ALTITUDE", "418 KM"],
      ].map(([k, v], i) => (
        <g key={k}>
          <text x="534" y={158 + i * 18} className="font-mono" fontSize="8.5" fill="#B59454">{k}:</text>
          <text x="746" y={158 + i * 18} textAnchor="end" className="font-mono" fontSize="9" fill="#FFB000">{v}</text>
        </g>
      ))}

      {/* mission log */}
      <rect x="520" y="226" width="240" height="94" fill="#0B0903" fillOpacity=".82" stroke="#FFB000" strokeOpacity=".5" />
      <text x="534" y="246" className="font-mono" fontSize="9.5" letterSpacing="1.2" fill="#FFB000">
        {"// MISSION LOG"}
      </text>
      <line x1="534" y1="253" x2="746" y2="253" stroke="#FFB000" strokeOpacity=".4" />
      <text x="534" y="272" className="font-mono" fontSize="8.5" fill="#C9B07A">› Pomodoro session ready</text>
      <text x="534" y="288" className="font-mono" fontSize="8.5" fill="#C9B07A">› Notes autosaved locally</text>
      <text x="534" y="304" className="font-mono" fontSize="8.5" fill="#FFB000">
        › Awaiting telemetry
        <tspan className="cover-blink">_</tspan>
      </text>

      {/* footer coordinates */}
      <text x="42" y="474" className="font-mono" fontSize="8.5" letterSpacing="1.4" fill="#8E733F">
        11.01° N / 76.95° E · COIMBATORE
      </text>
      <text x="760" y="474" textAnchor="end" className="font-mono" fontSize="8.5" letterSpacing="1.4" fill="#8E733F">
        STELLAR HUD // UPLINK STABLE
      </text>

      <rect
        width="800"
        height="90"
        fill={url("st-scan")}
        className="cover-scan"
        style={{ transformBox: "view-box" }}
      />
    </CoverFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 08 — Open source tile                                               */
/* ------------------------------------------------------------------ */

export function OpenSourceCover() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-[#FF5C2B] text-[#160905]"
    >
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <g
          className="cover-spin-slow"
          style={{ transformOrigin: "660px 110px" }}
        >
          <circle cx="660" cy="110" r="196" fill="none" stroke="#160905" strokeOpacity=".18" />
          <circle cx="660" cy="110" r="142" fill="none" stroke="#160905" strokeOpacity=".24" strokeDasharray="4 10" />
          <circle cx="660" cy="110" r="88" fill="none" stroke="#160905" strokeOpacity=".2" />
        </g>
        <ellipse cx="660" cy="110" rx="220" ry="74" fill="none" stroke="#160905" strokeOpacity=".25" transform="rotate(-28 660 110)" />
        <circle cx="474" cy="214" r="12" fill="#160905" />
        <circle cx="474" cy="214" r="24" fill="none" stroke="#160905" strokeOpacity=".35" />
        <path d="M0 410 C180 350 420 450 800 360 L800 500 L0 500 Z" fill="#160905" fillOpacity=".08" />
      </svg>
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
          <span>Open source</span>
          <span>2020 — Now</span>
        </div>
        <div>
          <div className="font-sans text-[clamp(4.8rem,10vw,7.5rem)] font-semibold leading-[0.78] tracking-[-0.07em]">
            65<span className="text-[#F3EFE7]">+</span>
          </div>
          <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px]">
            Public repositories &amp; counting
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
          <span>Web · AI · Security · Games</span>
          <span className="cover-pulse inline-block size-2 rounded-full bg-[#160905]" />
        </div>
      </div>
    </div>
  );
}

export function ProjectCover({ id }: { id: string }) {
  switch (id) {
    case "blackwire":
      return <BlackwireCover />;
    case "athena":
      return <AthenaCover />;
    case "synapsys":
      return <SynapSysCover />;
    case "orbit-matrix":
      return <OrbitMatrixCover />;
    case "pulsepilot":
      return <PulsePilotCover />;
    case "readme-generator":
      return <ReadmeGeneratorCover />;
    case "stellar-hud":
      return <StellarHudCover />;
    default:
      return null;
  }
}
