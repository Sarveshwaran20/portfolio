import { withBasePath } from "@/lib/site";
import githubPulse from "@/data/github-pulse.json";

export type ProjectCategory = "AI & Data" | "Systems" | "Security" | "Web";

export type Project = {
  id: string;
  index: string;
  title: string;
  kind: string;
  category: ProjectCategory;
  year: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  links: {
    live?: string;
    repo?: string;
    marketplace?: string;
  };
  accent: string;
};

export const PROFILE = {
  name: "Sarveshwaran Krishnan",
  shortName: "Sarveshwaran",
  initials: "SK",
  role: "Software & Game Developer",
  specialties: ["Full-Stack", "AI", "Security"],
  location: "Coimbatore, Tamil Nadu, India",
  coords: "11.0168° N, 76.9558° E",
  email: "sarveshwaran.k2008@gmail.com",
  github: "https://github.com/Sarveshwaran20",
  githubHandle: "Sarveshwaran20",
  linkedin:
    "https://www.linkedin.com/in/sarveshwaran-krishnan-883671337",
  x: "https://x.com/SarveshwaranK20",
  threads: "https://www.threads.net/@sarveshwarankrishnan",
  resume: withBasePath("/Sarveshwaran-Krishnan-Resume.pdf"),
  avatar: withBasePath("/images/sarveshwaran.jpg"),
} as const;

export const NAV_ITEMS = [
  { id: "work", label: "Work", index: "01" },
  { id: "about", label: "About", index: "02" },
  { id: "stack", label: "Toolkit", index: "03" },
  { id: "contact", label: "Contact", index: "04" },
] as const;

export const PROJECT_FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "AI & Data",
  "Systems",
  "Security",
  "Web",
];

export const PROJECTS: Project[] = [
  {
    id: "blackwire",
    index: "01",
    title: "BLACKWIRE",
    kind: "Global OSINT console",
    category: "AI & Data",
    year: "2026",
    tagline:
      "A global OSINT and live telemetry console for aircraft, vessels, satellites and cameras.",
    description:
      "BLACKWIRE pulls public data feeds into one high-performance command console. Live aircraft, maritime AIS traffic, SGP4-propagated satellites, optical camera streams and in-browser vehicle ML all sit on a single global map, built for people who need to read a moving picture quickly.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "MapLibre GL JS",
      "WebGL",
      "ONNX Runtime Web",
      "HLS.js",
    ],
    highlights: [
      "Tracks live aircraft, AIS vessels and satellites on a global MapLibre map, with military and UAV role filters.",
      "Streams live HLS camera feeds with PTZ controls, a 2×2 auto-patrol matrix and automatic offline failover.",
      "Runs in-browser vehicle detection and classification in a dedicated worker using quantized ONNX models.",
      "Bundles recon lookups, proximity radar, watchlists, solar terminator overlays and Markdown SITREP export.",
    ],
    links: {
      live: "https://sarveshwaran20.github.io/blackwire-osint/",
      repo: "https://github.com/Sarveshwaran20/blackwire-osint",
    },
    accent: "#FF5C2B",
  },
  {
    id: "athena",
    index: "02",
    title: "ATHENA",
    kind: "Multi-protocol honeypot",
    category: "Security",
    year: "2026",
    tagline:
      "A multi-protocol honeypot that turns attacker traffic into evidence.",
    description:
      "ATHENA is a defensive deception toolkit built around realistic decoys. It exposes SSH, HTTP, SMTP and file-drop traps backed by a virtual file system and canary tokens, so every probe is captured, rate-limited, sanitised and exported as usable telemetry.",
    stack: ["Python", "Django", "SQLite", "Canary Tokens", "Pytest"],
    highlights: [
      "SSH, HTTP, SMTP and file-drop decoys with a virtual file system and canary tokens.",
      "Rate limiting and input sanitisation across every exposed service.",
      "Telemetry export for downstream analysis, paired with an automated test suite.",
      "Designed as an early-warning layer: low-interaction traps that are safe to leave exposed.",
    ],
    links: {
      repo: "https://github.com/Sarveshwaran20/ATHENA",
    },
    accent: "#FFB547",
  },
  {
    id: "synapsys",
    index: "03",
    title: "SynapSYS",
    kind: "Manufacturing analytics engine",
    category: "Systems",
    year: "2026",
    tagline:
      "A manufacturing data engine that makes OEE, losses and shop-floor health legible.",
    description:
      "SynapSYS is an industrial IoT telemetry and analytics platform inspired by modern manufacturing data engines. It turns edge telemetry into live OEE and Nakajima Six Big Losses analytics, then layers on a spatial digital twin, work-order tracking and a copilot grounded in real plant data.",
    stack: [
      "TypeScript",
      "React",
      "FastAPI",
      "Web Audio API",
      "Firebase",
    ],
    highlights: [
      "OEE and Nakajima Six Big Losses analytics aligned with ISO-22400 and ISA-95 concepts.",
      "A 2D shop-floor digital twin with live machine states, bay mapping and animated conveyor flow.",
      "A conversational copilot grounded in real-time telemetry, active alarms and MES work orders.",
      "ISO-50001 energy intensity tracking and a Web Audio acoustic resonance twin for early fault detection.",
    ],
    links: {
      repo: "https://github.com/Sarveshwaran20/SynapSYS",
    },
    accent: "#35E0C2",
  },
  {
    id: "orbit-matrix",
    index: "04",
    title: "Orbit Matrix",
    kind: "Spatial productivity workspace",
    category: "Web",
    year: "2026",
    tagline:
      "An infinite canvas that turns cloud files into connected, presentable ideas.",
    description:
      "Orbit Matrix takes Google Docs, Sheets and Slides out of nested folders and spreads them across an infinite coordinate playground. Curved visual threads connect related assets, a timeline records every layout change and a presentation mode walks an audience through the canvas in sequence.",
    stack: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Google Drive API",
      "Google Picker API",
      "SVG",
    ],
    highlights: [
      "Infinite pan-and-zoom canvas that organises Google Workspace files as connected visual nodes.",
      "Drive, Calendar and Picker API integrations, with layout sharing through encoded links.",
      "Timeline scrubber, radar minimap, fullscreen presentation sequencing and Orbit AI canvas commands.",
      "Responsive canvas scaling across desktop, tablet and mobile viewports.",
    ],
    links: {
      live: "https://sarveshwaran20.github.io/Orbit-Matrix/",
      repo: "https://github.com/Sarveshwaran20/Orbit-Matrix",
    },
    accent: "#6EA8FF",
  },
  {
    id: "pulsepilot",
    index: "05",
    title: "PulsePilot",
    kind: "Local-first health cockpit",
    category: "AI & Data",
    year: "2026",
    tagline:
      "A local-first health cockpit with an approval-gated MCP action layer.",
    description:
      "PulsePilot is a biological instrument HUD for your body and mind. A local FastAPI and SQLite vault turns sleep, resting heart rate and screen-time exports into a live personal state, while an MCP server lets an assistant propose actions — and wait for explicit approval before anything changes.",
    stack: [
      "TypeScript",
      "React",
      "FastAPI",
      "SQLite",
      "MCP",
      "Chrome Extension",
    ],
    highlights: [
      "Local vault that computes a live personal state entirely on the user’s machine.",
      "MCP action server with approval gating for calendar changes, email drafts and habit logging.",
      "Manifest V3 browser agent that strips noise in cognitive-load mode and adds hold-to-confirm checks for late-night purchases.",
      "Asymmetric cockpit dashboard with a pulse orb, precision arc gauges and 60fps ECG canvas telemetry.",
    ],
    links: {
      repo: "https://github.com/Sarveshwaran20/Pulse_Pilot",
    },
    accent: "#2EE6A8",
  },
  {
    id: "readme-generator",
    index: "06",
    title: "AI README Generator",
    kind: "Published VS Code extension",
    category: "AI & Data",
    year: "2026",
    tagline:
      "A published VS Code extension that documents your workspace with native AI.",
    description:
      "AI README Generator reads your open project, then drafts a structured README inside an unsaved Markdown editor so you can review and refine it before saving. It uses VS Code’s own Language Model API — no extra keys, accounts or paid tiers required.",
    stack: [
      "TypeScript",
      "VS Code API",
      "Language Model API",
      "Markdown",
    ],
    highlights: [
      "Scans the workspace and reads package.json context to understand project structure, scripts and dependencies.",
      "Generates documentation with the editor’s native Language Model API — zero configuration or API keys.",
      "Streams the draft into an in-memory Markdown editor with progress updates at each step.",
      "Published on the Visual Studio Marketplace as AI BASED README GENERATOR.",
    ],
    links: {
      marketplace:
        "https://marketplace.visualstudio.com/items?itemName=SarveshwaranKrishnan.ai-readme-creator-SARV",
      repo: "https://github.com/Sarveshwaran20/vscode-readme-generator",
    },
    accent: "#3EA6FF",
  },
  {
    id: "stellar-hud",
    index: "07",
    title: "Stellar HUD",
    kind: "Sci-fi browser dashboard",
    category: "Web",
    year: "2026",
    tagline:
      "A retro space-terminal dashboard that replaces your browser’s new tab.",
    description:
      "Stellar HUD is a public web app that turns a new tab into a mission control terminal. It tracks the ISS in real time, pulls local weather without accounts, paints the NASA Astronomy Picture of the Day behind a tactical interface and bundles focus tools that are actually useful.",
    stack: ["JavaScript", "HTML5", "CSS3", "REST APIs", "GitHub Pages"],
    highlights: [
      "Live ISS tracker refreshing location, speed and altitude every three seconds.",
      "Keyless local weather, battery diagnostics and network status in a single HUD.",
      "NASA Astronomy Picture of the Day backdrop with a Pomodoro timer and auto-saving mission log.",
      "A pure front-end build, released as a public web app you can set as your homepage.",
    ],
    links: {
      live: "https://sarveshwaran20.github.io/stellar-hud/",
      repo: "https://github.com/Sarveshwaran20/stellar-hud",
    },
    accent: "#FFB000",
  },
];

export type StackCategory = {
  id: string;
  index: string;
  name: string;
  description: string;
  items: Array<{ name: string; color?: string }>;
};

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "languages",
    index: "01",
    name: "Languages",
    description:
      "The syntax I think in — from typed front-end code and Python services to C# inside Unity.",
    items: [
      { name: "Python", color: "#5DA9E9" },
      { name: "TypeScript", color: "#4C9BFF" },
      { name: "JavaScript", color: "#F7DF1E" },
      { name: "C#", color: "#6BAE5B" },
      { name: "HTML5", color: "#FF6B3D" },
      { name: "CSS3", color: "#8B7BFF" },
    ],
  },
  {
    id: "frontend",
    index: "02",
    name: "Frontend",
    description:
      "Interfaces that feel fast, responsive and intentional — built with modern component systems, motion and utility-first CSS.",
    items: [
      { name: "React", color: "#61DAFB" },
      { name: "Next.js" },
      { name: "Vue.js", color: "#4FC08D" },
      { name: "Angular", color: "#FF4D74" },
      { name: "Vite", color: "#B18CFF" },
      { name: "Tailwind CSS", color: "#38BDF8" },
    ],
  },
  {
    id: "backend",
    index: "03",
    name: "Backend & Data",
    description:
      "APIs, services and data layers designed to stay dependable once the data starts moving.",
    items: [
      { name: "Node.js", color: "#7FCB6B" },
      { name: "Express.js" },
      { name: "FastAPI", color: "#22C7A9" },
      { name: "Django", color: "#44B78B" },
      { name: "Flask" },
      { name: "SQLite", color: "#6BB8E8" },
      { name: "MySQL", color: "#5A9BD8" },
    ],
  },
  {
    id: "ai",
    index: "04",
    name: "AI & Visualisation",
    description:
      "From model weights to map tiles — tools for making intelligent, data-dense interfaces feel legible.",
    items: [
      { name: "PyTorch", color: "#FF6B4A" },
      { name: "ONNX Runtime", color: "#7AA2FF" },
      { name: "NumPy", color: "#6BB8E8" },
      { name: "Plotly", color: "#9BA8FF" },
      { name: "MapLibre GL JS", color: "#6EA8FF" },
      { name: "WebGL", color: "#FF6B4A" },
    ],
  },
  {
    id: "cloud",
    index: "05",
    name: "Cloud & Tools",
    description:
      "Where projects live, ship and stay healthy — from the first local commit to a production deploy.",
    items: [
      { name: "Google Cloud", color: "#5B9BFF" },
      { name: "Firebase", color: "#FFCA28" },
      { name: "Vercel" },
      { name: "Docker", color: "#3DA5F5" },
      { name: "Git", color: "#FF7043" },
      { name: "GitHub Actions", color: "#58A6FF" },
    ],
  },
  {
    id: "games",
    index: "06",
    name: "Game Development",
    description:
      "Playable worlds and interactive experiments — mostly built in Unity, with detours into Godot and Unreal Engine.",
    items: [
      { name: "Unity" },
      { name: "Godot Engine", color: "#6FB8FF" },
      { name: "Unreal Engine" },
      { name: "Blender", color: "#FF9A3D" },
    ],
  },
];

export const EXTRA_TOOLS = [
  "JWT",
  "Chart.js",
  "PowerShell",
  "Prettier",
  "GIMP",
  "GitHub Pages",
];

export const STATS: Array<{
  value: number;
  suffix: string;
  label: string;
  pad?: boolean;
  plain?: boolean;
}> = [
  {
    value: Math.max(65, githubPulse.github.publicRepos),
    suffix: "+",
    label: "Public repositories",
  },
  { value: 30, suffix: "+", label: "Tools & frameworks" },
  { value: 7, suffix: "", label: "Featured builds", pad: true },
  { value: 2020, suffix: "", label: "Coding since", plain: true },
];

export const SPOKEN_LANGUAGES = "English · Tamil · Hindi · Telugu";
