"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  SKILLS,
  SOCIAL_LINKS,
  TIMELINE,
} from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import { useApp } from "./AppProviders";
import { HudFrame } from "./HudFrame";
import { ScrambleText } from "./ScrambleText";

interface TerminalEntry {
  id: number;
  command: string;
  lines: {
    text: string;
    tone?: "default" | "cyan" | "emerald" | "muted" | "violet" | "error";
    href?: string;
    copyValue?: string;
  }[];
}

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "ls projects",
  "skills",
  "cp",
  "education",
  "contact",
  "sudo",
];

const INITIAL_BANNER: TerminalEntry[] = [
  {
    id: 0,
    command: "boot --interactive",
    lines: [
      {
        text: "SifatNycto.os Interactive Shell [Version 2.6.0-stable]",
        tone: "cyan",
      },
      {
        text: "Operator: Mehedi Hasan Sifat (nycto_199) // Dhaka, Bangladesh",
        tone: "emerald",
      },
      {
        text: "Type 'help' to list available commands, or click a quick-command chip below.",
        tone: "muted",
      },
    ],
  },
];

export function TerminalClient() {
  const router = useRouter();
  const { notify } = useApp();
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_BANNER);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [accentMode, setAccentMode] = useState<"cyan" | "violet" | "emerald">("cyan");

  const scrollPaneRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);
  const navTimerRef = useRef<number | null>(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    const el = scrollPaneRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
    };
  }, []);

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const parts = lower.split(/\s+/);
    const cmd = parts[0];
    const arg = trimmed.slice(cmd.length).trim();

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistIdx(-1);

    if (lower === "clear" || lower === "cls") {
      setEntries([]);
      setInput("");
      return;
    }

    let lines: TerminalEntry["lines"] = [];

    if (lower === "help" || lower === "?") {
      lines = [
        { text: "AVAILABLE COMMANDS:", tone: "cyan" },
        { text: "  help              — list all commands", tone: "default" },
        { text: "  whoami            — Mehedi Hasan Sifat bio & status", tone: "default" },
        { text: "  ls projects       — list all verified repositories", tone: "default" },
        { text: "  open <project>    — open project case study (e.g. open algodna)", tone: "default" },
        { text: "  skills            — categorized tech stack & security skills", tone: "default" },
        { text: "  cp                — Codeforces, CodeChef, HackerRank, LeetCode, AtCoder", tone: "default" },
        { text: "  education         — academic timeline & GPA records", tone: "default" },
        { text: "  contact           — email, WhatsApp & socials (click to copy)", tone: "default" },
        { text: "  cv                — download resume PDF", tone: "default" },
        { text: "  theme [mode]      — cycle shell accent (cyan | violet | emerald)", tone: "default" },
        { text: "  sudo              — try requesting root access", tone: "default" },
        { text: "  clear             — clear terminal screen", tone: "default" },
      ];
    } else if (lower === "whoami") {
      lines = [
        { text: `${PROFILE.fullName} (${PROFILE.shortName} / ${PROFILE.cpHandle})`, tone: "cyan" },
        { text: `STATUS: ${PROFILE.availability}`, tone: "emerald" },
        { text: `LOC:    ${PROFILE.location} [${PROFILE.coords}]`, tone: "muted" },
        { text: "", tone: "muted" },
        { text: PROFILE.summary, tone: "default" },
        { text: "", tone: "muted" },
        { text: `GITHUB BIO: "${PROFILE.githubBio}"`, tone: "violet" },
      ];
    } else if (lower === "ls projects" || lower === "ls" || lower === "projects") {
      lines = [
        { text: `INDEXING /projects (${PROJECTS.length} verified records):`, tone: "cyan" },
        ...PROJECTS.map((p) => ({
          text: `  [${p.status.padEnd(9, " ")}] ${p.slug.padEnd(23, " ")} — ${p.title} (${p.category})`,
          tone: "default" as const,
          href: `/projects/${p.slug}`,
        })),
        { text: "Tip: type 'open algodna' or click any entry above.", tone: "muted" },
      ];
    } else if (cmd === "open") {
      const target = arg.toLowerCase();
      if (!target) {
        lines = [{ text: "Usage: open <slug> (e.g. open algodna, open orbitforge, open hashql)", tone: "error" }];
      } else if (target === "projects" || target === "vault" || target === "achievements" || target === "contact" || target === "education") {
        const dest = target === "vault" ? "/achievements" : target === "education" ? "/achievements#education" : `/${target}`;
        lines = [{ text: `Routing to ${dest} ...`, tone: "emerald" }];
        if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
        navTimerRef.current = window.setTimeout(() => router.push(dest), 320);
      } else {
        const match = PROJECTS.find(
          (p) =>
            p.slug.toLowerCase() === target ||
            p.title.toLowerCase().includes(target)
        );
        if (match) {
          lines = [
            { text: `Opening ${match.title} (/projects/${match.slug}) ...`, tone: "emerald" },
          ];
          if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
          navTimerRef.current = window.setTimeout(() => router.push(`/projects/${match.slug}`), 350);
        } else {
          lines = [
            { text: `open: '${arg}' not found. Run 'ls projects' to see valid slugs.`, tone: "error" },
          ];
        }
      }
    } else if (lower === "skills") {
      lines = [{ text: "TECH STACK & SECURITY MATRIX:", tone: "cyan" }];
      SKILLS.forEach((group) => {
        lines.push({ text: `\n[${group.code}] ${group.group.toUpperCase()}`, tone: "emerald" });
        group.items.forEach((it) => {
          lines.push({
            text: `  • ${it.name.padEnd(30, " ")} // ${it.level}`,
            tone: "default",
          });
        });
      });
    } else if (lower === "cp") {
      const cps = SOCIAL_LINKS.filter((s) => s.group === "CP");
      lines = [
        { text: `COMPETITIVE PROGRAMMING PROFILES (handle: ${PROFILE.cpHandle}):`, tone: "cyan" },
        ...cps.map((c) => ({
          text: `  → ${c.label.padEnd(12, " ")} ${c.url}`,
          tone: "default" as const,
          href: c.url,
        })),
      ];
    } else if (lower === "education" || lower === "edu") {
      const edu = TIMELINE.filter((t) => t.type === "EDUCATION");
      lines = [{ text: "EDUCATION LOG:", tone: "cyan" }];
      edu.forEach((e) => {
        lines.push({
          text: `  [${e.period}] ${e.title}`,
          tone: "emerald",
        });
        lines.push({
          text: `     ${e.organization}${e.meta ? ` — ${e.meta}` : ""}`,
          tone: "muted",
        });
      });
    } else if (lower === "contact") {
      lines = [
        { text: "ENCRYPTED UPLINK CHANNELS:", tone: "cyan" },
        {
          text: `  Email:    ${PROFILE.email}  [click to copy]`,
          tone: "emerald",
          copyValue: PROFILE.email,
        },
        {
          text: `  WhatsApp: ${PROFILE.whatsapp}  [click to copy]`,
          tone: "emerald",
          copyValue: PROFILE.whatsapp,
        },
        { text: "", tone: "muted" },
        ...SOCIAL_LINKS.filter((s) => s.group === "SOCIAL").map((s) => ({
          text: `  ${s.label.padEnd(10, " ")} ${s.url}`,
          tone: "default" as const,
          href: s.url,
        })),
      ];
    } else if (lower === "cv" || lower === "resume") {
      lines = [{ text: "Initiating download: Mehedi_Hasan_Sifat_Resume.pdf ...", tone: "emerald" }];
      const a = document.createElement("a");
      a.href = PROFILE.cvPath;
      a.download = "Mehedi_Hasan_Sifat_Resume.pdf";
      a.click();
      notify("Downloading resume PDF...", "info");
    } else if (cmd === "theme") {
      const mode = arg.toLowerCase();
      if (mode === "violet" || mode === "emerald" || mode === "cyan") {
        setAccentMode(mode);
        lines = [{ text: `Shell accent switched to '${mode}'.`, tone: mode === "violet" ? "violet" : mode === "emerald" ? "emerald" : "cyan" }];
      } else {
        const next: Record<typeof accentMode, typeof accentMode> = {
          cyan: "violet",
          violet: "emerald",
          emerald: "cyan",
        };
        const chosen = next[accentMode];
        setAccentMode(chosen);
        lines = [{ text: `Cycled shell accent to '${chosen}'. Try: theme cyan | violet | emerald`, tone: chosen === "violet" ? "violet" : chosen === "emerald" ? "emerald" : "cyan" }];
      }
    } else if (cmd === "sudo") {
      lines = [
        { text: "[sudo] password for visitor: ********", tone: "muted" },
        { text: "PERMISSION DENIED: nice try, operator. This incident will be committed to git.", tone: "error" },
        { text: `Hint: try 'ls projects' or 'open algodna' — no root required.`, tone: "cyan" },
      ];
    } else if (lower === "uname" || lower === "neofetch") {
      lines = [
        { text: "OS:       SifatNycto.os (Next.js App Router + R3F)", tone: "cyan" },
        { text: "HOST:     Dhaka, BD (23.8103° N, 90.4125° E)", tone: "default" },
        { text: "KERNEL:   C++ / Python / JavaScript / SQLite", tone: "default" },
        { text: "SHELL:    nycto-sh v2.6", tone: "default" },
        { text: "STATUS:   ONLINE — 200 OK", tone: "emerald" },
      ];
    } else {
      lines = [
        {
          text: `nycto-sh: command not found: '${trimmed}'. Type 'help' for available commands.`,
          tone: "error",
        },
      ];
    }

    setEntries((prev) => [
      ...prev,
      { id: nextIdRef.current++, command: trimmed, lines },
    ]);
    setInput("");
  };

  const accentBorder =
    accentMode === "violet"
      ? "border-violet-cyber/50"
      : accentMode === "emerald"
        ? "border-emerald-cyber/50"
        : "border-cyan-cyber/45";

  const promptColor =
    accentMode === "violet"
      ? "text-violet-400"
      : accentMode === "emerald"
        ? "text-emerald-cyber"
        : "text-cyan-cyber";

  const lineClass = (tone: TerminalEntry["lines"][number]["tone"]) => {
    switch (tone) {
      case "cyan":
        return "text-cyan-cyber";
      case "emerald":
        return "text-emerald-cyber";
      case "violet":
        return "text-violet-300";
      case "error":
        return "text-rose-400";
      case "muted":
        return "text-ink-muted";
      default:
        return "text-ink/90";
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-cyber">
            SECTOR_03 // INTERACTIVE_CLI
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            <ScrambleText text="Developer Terminal" triggerOnMount speedMs={22} />
          </h1>
          <p className="mt-2 max-w-xl text-sm text-ink-muted">
            Resume mode built as a playable in-browser shell. Inspect repos, copy contact links, or trigger hidden easter eggs.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setEntries(INITIAL_BANNER)}
          className="inline-flex w-fit items-center gap-2 border border-hairline bg-surface px-3.5 py-2 font-mono text-[11px] tracking-[0.1em] text-ink-muted transition-colors hover:border-cyan-cyber/50 hover:text-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          RESET_SESSION
        </button>
      </div>

      {/* Quick command chips */}
      <div className="mb-4 flex flex-wrap gap-2">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="border border-hairline bg-surface/85 px-3 py-1.5 font-mono text-[11px] text-ink-muted transition-colors hover:border-cyan-cyber/50 hover:text-cyan-cyber"
          >
            $ {cmd}
          </button>
        ))}
      </div>

      {/* Terminal window */}
      <HudFrame
        hoverable={false}
        accent={accentMode}
        className={`overflow-hidden ${accentBorder}`}
      >
        {/* Window title bar */}
        <div className="flex items-center justify-between border-b border-hairline bg-void/90 px-4 py-2.5 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <TerminalIcon className={`h-3.5 w-3.5 ${promptColor}`} />
            <span className="text-ink">visitor@sifatnycto.os</span>
            <span className="text-ink-muted">:~</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
            <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-cyber/80" />
          </div>
        </div>

        {/* Output viewport */}
        <div
          ref={scrollPaneRef}
          data-lenis-prevent
          onClick={() => inputRef.current?.focus()}
          className="h-[52vh] min-h-[360px] max-h-[560px] overflow-y-auto bg-void/80 p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-[13px]"
        >
          <div className="space-y-5">
            {entries.map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className={promptColor}>visitor@nycto:~$</span>
                  <span className="text-ink">{entry.command}</span>
                </div>

                <div className="space-y-1 pl-0 sm:pl-2">
                  {entry.lines.map((line, i) => {
                    if (line.copyValue) {
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void copyToClipboard(line.copyValue!).then((ok) => {
                              if (ok) notify(`Copied ${line.copyValue} to clipboard`);
                              else notify(`Copy manually: ${line.copyValue}`, "info");
                            });
                          }}
                          className={`group flex items-center gap-2 whitespace-pre-wrap break-all text-left hover:underline ${lineClass(
                            line.tone
                          )}`}
                        >
                          <span>{line.text}</span>
                          <Copy className="h-3 w-3 opacity-60 group-hover:opacity-100" />
                        </button>
                      );
                    }
                    if (line.href) {
                      const external = line.href.startsWith("http");
                      return (
                        <div key={i}>
                          {external ? (
                            <a
                              href={line.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`whitespace-pre-wrap break-all hover:text-cyan-cyber hover:underline ${lineClass(
                                line.tone
                              )}`}
                            >
                              {line.text}
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                router.push(line.href!);
                              }}
                              className={`whitespace-pre-wrap break-all text-left hover:text-cyan-cyber hover:underline ${lineClass(
                                line.tone
                              )}`}
                            >
                              {line.text}
                            </button>
                          )}
                        </div>
                      );
                    }
                    return (
                      <div
                        key={i}
                        className={`whitespace-pre-wrap break-words ${lineClass(line.tone)}`}
                      >
                        {line.text || "\u00A0"}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Active prompt */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              executeCommand(input);
            }}
            className="mt-5 flex items-center gap-2"
          >
            <label htmlFor="cli-input" className={`shrink-0 ${promptColor}`}>
              visitor@nycto:~$
            </label>
            <input
              id="cli-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp") {
                  e.preventDefault();
                  const next = Math.min(history.length - 1, histIdx + 1);
                  if (history[next]) {
                    setHistIdx(next);
                    setInput(history[next]);
                  }
                } else if (e.key === "ArrowDown") {
                  e.preventDefault();
                  const next = histIdx - 1;
                  if (next < 0) {
                    setHistIdx(-1);
                    setInput("");
                  } else if (history[next]) {
                    setHistIdx(next);
                    setInput(history[next]);
                  }
                }
              }}
              autoComplete="off"
              autoFocus
              spellCheck={false}
              placeholder="type 'help' and hit enter..."
              className="w-full bg-transparent text-ink placeholder:text-ink-muted/45 focus:outline-none"
            />
          </form>
        </div>
      </HudFrame>
    </div>
  );
}
