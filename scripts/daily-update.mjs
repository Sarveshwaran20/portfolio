#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_PATH = path.join(ROOT, "src", "data", "daily-signal.json");
const USERNAME = process.env.GITHUB_USERNAME || "Sarveshwaran20";
const MAX_ENTRIES = 30;

/**
 * Pool of original engineering, AI, security, systems, and game-dev dispatches.
 * Each daily run picks an entry not yet used in recent history (cycling cleanly
 * after all prompts are exhausted) and pairs it with fresh GitHub telemetry.
 */
const SIGNAL_POOL = [
  {
    category: "Systems",
    title: "Backpressure before buffering",
    note: "When live telemetry spikes, unbounded queues hide latency until memory fails. Drop stale frames early or coalesce by entity ID so the UI always renders the newest state.",
    metricLabel: "Pattern",
    metricValue: "Latest-wins ring buffer",
  },
  {
    category: "Security",
    title: "Make decoys boringly realistic",
    note: "Attackers fingerprint honeypots by checking for empty home directories and missing shell history. Low-interaction traps catch far more real tooling when their fake filesystem looks lived in.",
    metricLabel: "Deception",
    metricValue: "Stateful VFS + canaries",
  },
  {
    category: "AI & Data",
    title: "Move inference off the main thread",
    note: "Running quantized ONNX models inside a dedicated Web Worker keeps map panning and pointer interactions locked at 60fps even while classifying frames in the background.",
    metricLabel: "Runtime",
    metricValue: "Worker + ONNX Web",
  },
  {
    category: "Game Dev",
    title: "Juice is readable feedback, not noise",
    note: "Screen shake, hit-stop, and audio pitch variation exist to confirm player intent within 50 milliseconds. If a mechanic feels flat before polish, extra particles will not save it.",
    metricLabel: "Target",
    metricValue: "< 50ms input feel",
  },
  {
    category: "Web",
    title: "Respect reduced motion at the data layer",
    note: "Accessible motion is more than disabling CSS transitions. Check reduced-motion preferences before scheduling canvas loops and keep explicit visible end states so elements never stall invisible.",
    metricLabel: "A11y",
    metricValue: "Zero hidden traps",
  },
  {
    category: "AI & Data",
    title: "Approval gates beat autonomous surprises",
    note: "When wiring MCP tools to calendars, email drafts, or purchases, separating proposal from execution builds trust. Let the model prepare the diff; let the human press confirm.",
    metricLabel: "Safety",
    metricValue: "Human-in-the-loop MCP",
  },
  {
    category: "Systems",
    title: "Normalize industrial metrics at the edge",
    note: "OEE only stays trustworthy when downtime codes and micro-stops are classified consistently close to the machine PLC. Clean schemas upstream make every downstream chart honest.",
    metricLabel: "Standard",
    metricValue: "ISO-22400 / ISA-95",
  },
  {
    category: "Security",
    title: "Sanitize logs before you inspect them",
    note: "Adversaries deliberately send terminal escape sequences and malformed headers inside probes. Strip control characters and enforce payload caps before storing or rendering captured telemetry.",
    metricLabel: "Defense",
    metricValue: "ANSI & size guards",
  },
  {
    category: "Web",
    title: "Scope SVG defs per component instance",
    note: "Reusing an illustrated SVG cover in both a grid card and a modal creates duplicate clipPath and gradient IDs in the DOM. Generate unique IDs with React useId so portals never collide.",
    metricLabel: "DOM",
    metricValue: "Collision-free SVGs",
  },
  {
    category: "Game Dev",
    title: "Fixed timestep for deterministic physics",
    note: "Frame rates vary wildly across laptops and monitors, but collision resolution and movement arcs should never depend on delta time alone. Accumulate time and step physics deterministically.",
    metricLabel: "Loop",
    metricValue: "60Hz fixed tick",
  },
  {
    category: "AI & Data",
    title: "Ground copilots in live state, not static prompts",
    note: "An operations assistant becomes genuinely useful the moment its context window includes active alarms, current machine throughput, and open work orders instead of generic domain advice.",
    metricLabel: "RAG",
    metricValue: "Telemetry-grounded context",
  },
  {
    category: "Web",
    title: "Keyboard-first navigation scales better than menus",
    note: "A fast command palette turns every project, section, and utility action into two keystrokes. Once users learn Cmd+K, deep hierarchies stop getting in the way.",
    metricLabel: "UX",
    metricValue: "2-keystroke jump",
  },
  {
    category: "Systems",
    title: "Design local-first vaults for sensitive telemetry",
    note: "Personal health and habit signals belong on the user's own disk first. Pairing FastAPI with local SQLite keeps latency near zero while avoiding unnecessary cloud sync.",
    metricLabel: "Privacy",
    metricValue: "Local SQLite vault",
  },
  {
    category: "Security",
    title: "Rate-limit every decoy surface too",
    note: "Even an intentional trap can be weaponized into a bandwidth or disk exhaustion vector. Apply strict per-IP token buckets and log rotation across every listener.",
    metricLabel: "Resilience",
    metricValue: "Bounded trap storage",
  },
  {
    category: "AI & Data",
    title: "Keep spatial canvases legible at every zoom",
    note: "Infinite workspaces fail when everything renders at full detail from 10,000 feet. Pair a radar minimap with progressive label density so orientation is instant.",
    metricLabel: "Canvas",
    metricValue: "LOD + radar minimap",
  },
  {
    category: "Game Dev",
    title: "Prototype greybox mechanics in an afternoon",
    note: "Cubes, capsules, and crisp debug lines reveal whether a core loop is fun faster than any shader pass. Lock the camera feel and pacing before modeling a single prop.",
    metricLabel: "Workflow",
    metricValue: "Greybox first",
  },
  {
    category: "Web",
    title: "Stream drafts into unsaved buffers",
    note: "Developer tools earn trust when they never overwrite work silently. Streaming AI-generated documentation into an untitled buffer lets the author review, edit, and save intentionally.",
    metricLabel: "DX",
    metricValue: "Non-destructive diff",
  },
  {
    category: "Systems",
    title: "Acoustic signatures reveal wear before thresholds trip",
    note: "Vibration and resonance shifts often appear hours before a temperature sensor crosses an alarm line. Lightweight Web Audio FFT inspection turns sound into an early diagnostic signal.",
    metricLabel: "Signal",
    metricValue: "Resonance FFT twin",
  },
];

function getIstDateString(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;
  return `${year}-${month}-${day}`;
}

function readExisting() {
  if (!fs.existsSync(DATA_PATH)) {
    return {
      username: USERNAME,
      updatedAt: new Date().toISOString(),
      streakDays: 0,
      github: {
        publicRepos: 65,
        followers: 0,
        totalStars: 0,
        latestRepo: {
          name: "blackwire-osint",
          description: "Global OSINT & live telemetry console",
          language: "TypeScript",
          url: `https://github.com/${USERNAME}/blackwire-osint`,
          pushedAt: new Date().toISOString(),
        },
        topLanguages: ["TypeScript", "Python", "JavaScript", "C#"],
      },
      entries: [],
    };
  }
  return JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
}

async function fetchGitHubSnapshot(fallback) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": `${USERNAME}-portfolio-daily-signal`,
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`, { headers }),
      fetch(
        `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=12`,
        { headers },
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return fallback;
    }

    const user = await userRes.json();
    const repos = await reposRes.json();
    if (!Array.isArray(repos) || repos.length === 0) {
      return fallback;
    }

    const ownRepos = repos.filter((repo) => !repo.fork);
    const activeRepos = ownRepos.length > 0 ? ownRepos : repos;
    const latest = activeRepos[0];
    const totalStars = activeRepos.reduce(
      (sum, repo) => sum + (Number(repo.stargazers_count) || 0),
      0,
    );

    const langCounts = new Map();
    for (const repo of activeRepos) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1);
      }
    }
    const topLanguages = [...langCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([lang]) => lang);

    return {
      publicRepos: Number(user.public_repos) || fallback.publicRepos,
      followers: Number(user.followers) ?? fallback.followers,
      totalStars,
      latestRepo: {
        name: latest.name,
        description:
          latest.description || fallback.latestRepo?.description || "",
        language: latest.language || "TypeScript",
        url: latest.html_url,
        pushedAt: latest.pushed_at,
      },
      topLanguages:
        topLanguages.length > 0 ? topLanguages : fallback.topLanguages,
    };
  } catch {
    return fallback;
  }
}

function pickNextSignal(existingEntries, todayDate) {
  const recentTitles = new Set(
    existingEntries.slice(0, SIGNAL_POOL.length - 1).map((e) => e.title),
  );
  const candidates = SIGNAL_POOL.filter((item) => !recentTitles.has(item.title));
  const pool = candidates.length > 0 ? candidates : SIGNAL_POOL;

  // Deterministic index from date so re-runs on the same day stay consistent.
  const daySeed = todayDate
    .split("-")
    .reduce((acc, part) => acc * 31 + Number(part), 7);
  return pool[daySeed % pool.length];
}

async function main() {
  const force = process.argv.includes("--force");
  const today = getIstDateString();
  const existing = readExisting();
  const github = await fetchGitHubSnapshot(existing.github);

  const alreadyHasToday = existing.entries.some(
    (entry) => entry.date === today,
  );

  let entries = [...existing.entries];
  if (!alreadyHasToday || force) {
    const picked = pickNextSignal(entries, today);
    const maxSeq = entries.reduce(
      (max, entry) => Math.max(max, Number(entry.sequence) || 0),
      0,
    );
    const nextEntry = {
      id: today,
      sequence: alreadyHasToday ? maxSeq : maxSeq + 1,
      date: today,
      category: picked.category,
      title: picked.title,
      note: picked.note,
      metricLabel: picked.metricLabel,
      metricValue: picked.metricValue,
      repoSpotlight: github.latestRepo?.name || "blackwire-osint",
    };

    entries = [
      nextEntry,
      ...entries.filter((entry) => entry.date !== today),
    ].slice(0, MAX_ENTRIES);
  }

  const nextData = {
    username: USERNAME,
    updatedAt: `${today}T08:00:00+05:30`,
    streakDays: Math.max(Number(existing.streakDays) || 0, entries.length),
    github,
    entries,
  };

  fs.writeFileSync(DATA_PATH, `${JSON.stringify(nextData, null, 2)}\n`, "utf8");
  console.log(
    `Updated daily-signal.json for ${today} (${entries.length} entries, latest repo: ${github.latestRepo?.name})`,
  );
}

main();
