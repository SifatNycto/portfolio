"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Copy,
  FileDown,
  FolderGit2,
  Home,
  Mail,
  Search,
  Terminal,
} from "lucide-react";
import { PROFILE, PROJECTS, SOCIAL_LINKS } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import { PlatformIcon } from "./BrandIcons";

interface CommandItem {
  id: string;
  group: "NAVIGATION" | "PROJECTS" | "ACTIONS" | "EXTERNAL";
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
  icon: "home" | "projects" | "terminal" | "achievements" | "contact" | "copy" | "cv" | "link";
}

function renderIcon(icon: CommandItem["icon"]) {
  const cls = "h-4 w-4 text-cyan-cyber/85";
  switch (icon) {
    case "home":
      return <Home className={cls} />;
    case "projects":
      return <FolderGit2 className={cls} />;
    case "terminal":
      return <Terminal className={cls} />;
    case "achievements":
      return <Award className={cls} />;
    case "contact":
      return <Mail className={cls} />;
    case "copy":
      return <Copy className={cls} />;
    case "cv":
      return <FileDown className={cls} />;
    default:
      return <ArrowRight className={cls} />;
  }
}

export function CommandPalette({
  open,
  onClose,
  notify,
}: {
  open: boolean;
  onClose: () => void;
  notify: (text: string, tone?: "success" | "info") => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const nav: CommandItem[] = [
      {
        id: "nav-home",
        group: "NAVIGATION",
        label: "Command Center",
        hint: "/",
        keywords: "home command center hero",
        icon: "home",
        run: () => router.push("/"),
      },
      {
        id: "nav-projects",
        group: "NAVIGATION",
        label: "Project Arsenal",
        hint: "/projects",
        keywords: "projects repos portfolio code work",
        icon: "projects",
        run: () => router.push("/projects"),
      },
      {
        id: "nav-terminal",
        group: "NAVIGATION",
        label: "Interactive Hacker CLI",
        hint: "/terminal",
        keywords: "terminal cli shell console whoami",
        icon: "terminal",
        run: () => router.push("/terminal"),
      },
      {
        id: "nav-achievements",
        group: "NAVIGATION",
        label: "Education, Contests & Certificates",
        hint: "/achievements",
        keywords: "achievements certificates education university college school timeline cs50x icpc nasa",
        icon: "achievements",
        run: () => router.push("/achievements"),
      },
      {
        id: "nav-education",
        group: "NAVIGATION",
        label: "Education (Uni / College / School)",
        hint: "/achievements#education",
        keywords: "education cub dhaka imperial college khilgaon school gpa hsc ssc bsc",
        icon: "achievements",
        run: () => router.push("/achievements#education"),
      },
      {
        id: "nav-contact",
        group: "NAVIGATION",
        label: "Encrypted Uplink",
        hint: "/contact",
        keywords: "contact email whatsapp socials uplink",
        icon: "contact",
        run: () => router.push("/contact"),
      },
    ];

    const proj: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: "PROJECTS",
      label: p.title,
      hint: p.category,
      keywords: `${p.title} ${p.subtitle} ${p.tags.join(" ")} ${p.slug}`,
      icon: "projects",
      run: () => router.push(`/projects/${p.slug}`),
    }));

    const actions: CommandItem[] = [
      {
        id: "act-copy-email",
        group: "ACTIONS",
        label: `Copy Email (${PROFILE.email})`,
        hint: "CLIPBOARD",
        keywords: "copy email mail gmail",
        icon: "copy",
        run: () => {
          void copyToClipboard(PROFILE.email).then((ok) => {
            if (ok) notify(`Copied ${PROFILE.email} to clipboard`);
            else notify(`Copy manually: ${PROFILE.email}`, "info");
          });
        },
      },
      {
        id: "act-copy-wa",
        group: "ACTIONS",
        label: `Copy WhatsApp (${PROFILE.whatsapp})`,
        hint: "CLIPBOARD",
        keywords: "copy whatsapp phone number",
        icon: "copy",
        run: () => {
          void copyToClipboard(PROFILE.whatsapp).then((ok) => {
            if (ok) notify(`Copied ${PROFILE.whatsapp} to clipboard`);
            else notify(`Copy manually: ${PROFILE.whatsapp}`, "info");
          });
        },
      },
      {
        id: "act-cv",
        group: "ACTIONS",
        label: "Download Resume PDF",
        hint: "CV.PDF",
        keywords: "download resume cv pdf",
        icon: "cv",
        run: () => {
          const a = document.createElement("a");
          a.href = PROFILE.cvPath;
          a.download = "Mehedi_Hasan_Sifat_Resume.pdf";
          a.click();
          notify("Downloading resume PDF...", "info");
        },
      },
    ];

    const ext: CommandItem[] = SOCIAL_LINKS.map((s) => ({
      id: `ext-${s.id}`,
      group: "EXTERNAL",
      label: `${s.label} — ${s.handle}`,
      hint: s.group,
      keywords: `${s.label} ${s.handle} ${s.note}`,
      icon: "link",
      run: () => {
        window.open(s.url, "_blank", "noopener,noreferrer");
      },
    }));

    return [...nav, ...proj, ...actions, ...ext];
  }, [router, notify]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q) ||
        i.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const t = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const execute = (item: CommandItem) => {
    onClose();
    item.run();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmd-backdrop"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[130] flex items-start justify-center bg-void/75 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            key="cmd-panel"
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border border-cyan-cyber/40 bg-surface shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-hairline px-4 py-3.5">
              <Search className="h-4 w-4 text-cyan-cyber" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((prev) =>
                      filtered.length ? (prev + 1) % filtered.length : 0
                    );
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((prev) =>
                      filtered.length
                        ? (prev - 1 + filtered.length) % filtered.length
                        : 0
                    );
                  } else if (e.key === "Enter" && filtered[activeIndex]) {
                    e.preventDefault();
                    execute(filtered[activeIndex]);
                  }
                }}
                placeholder="Jump to route, project, copy contact, or open social..."
                className="w-full bg-transparent font-mono text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none"
              />
              <kbd className="hidden border border-hairline bg-void px-1.5 py-0.5 font-mono text-[10px] text-ink-muted sm:inline-block">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div data-lenis-prevent className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center font-mono text-xs text-ink-muted">
                  NO_MATCHES_FOUND for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === activeIndex;
                  const isExternalSocial = item.id.startsWith("ext-");
                  return (
                    <button
                      key={item.id}
                      type="button"
                      ref={(el) => {
                        if (active && el) {
                          el.scrollIntoView({ block: "nearest" });
                        }
                      }}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => execute(item)}
                      className={`flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors ${
                        active
                          ? "bg-cyan-cyber/10 text-ink"
                          : "text-ink-muted hover:bg-hairline/40 hover:text-ink"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {isExternalSocial ? (
                          <PlatformIcon
                            id={item.id.replace("ext-", "")}
                            className="h-4 w-4 text-cyan-cyber/90"
                          />
                        ) : (
                          renderIcon(item.icon)
                        )}
                        <span>
                          <span className="block text-sm font-medium text-ink">
                            {item.label}
                          </span>
                          <span className="block font-mono text-[10px] tracking-[0.1em] text-ink-muted">
                            {item.group}
                          </span>
                        </span>
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.1em] text-cyan-cyber/85">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-hairline bg-void/70 px-4 py-2 font-mono text-[10px] text-ink-muted">
              <span>↑↓ navigate • ↵ execute</span>
              <span className="text-cyan-cyber/80">SIFATNYCTO.OS // LAUNCHER</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
