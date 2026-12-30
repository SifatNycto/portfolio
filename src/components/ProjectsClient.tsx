"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Github,
  Play,
} from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ScrambleText } from "./ScrambleText";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "C++ / Systems",
  "Web / AI",
  "Security / Tools",
];

function SpotlightTiltCard({ project }: { project: ProjectItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 260, damping: 22 });
  const rotateY = useSpring(rawRy, { stiffness: 260, damping: 22 });
  const [hovered, setHovered] = useState(false);

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mx}% ${my}%, rgba(0, 240, 255, 0.14), transparent 65%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    mx.set(relX * 100);
    my.set(relY * 100);
    rawRx.set(-(relY - 0.5) * 6);
    rawRy.set((relX - 0.5) * 7);
  };

  const onLeave = () => {
    setHovered(false);
    rawRx.set(0);
    rawRy.set(0);
  };

  const statusStyle =
    project.status === "SHIPPED"
      ? "border-emerald-cyber/40 bg-emerald-cyber/10 text-emerald-cyber"
      : project.status === "WIP"
        ? "border-violet-cyber/50 bg-violet-cyber/12 text-violet-300"
        : "border-cyan-cyber/35 bg-cyan-cyber/8 text-cyan-cyber";

  return (
    <div style={{ perspective: "1000px" }} className="h-full">
      <motion.article
        ref={ref}
        layout
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.28 }}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative flex h-full flex-col border border-hairline bg-surface/90 p-5 backdrop-blur-sm transition-colors hover:border-cyan-cyber/45"
      >
        {/* Cursor spotlight */}
        <motion.div
          aria-hidden
          style={{ background: spotlight }}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Corner ticks */}
        <span
          aria-hidden
          className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t border-l border-cyan-cyber/70"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -right-px -bottom-px h-3 w-3 border-r border-b border-cyan-cyber/70"
        />

        <div className="relative flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em]">
          <span className="text-cyan-cyber">{project.codename}</span>
          <span className={`border px-2 py-0.5 ${statusStyle}`}>
            {project.status}
          </span>
        </div>

        <div className="relative mt-4">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/projects/${project.slug}`}
              className="text-xl font-bold tracking-tight text-ink transition-colors hover:text-cyan-cyber"
            >
              {project.title}
            </Link>
            {project.badge && (
              <span className="border border-hairline bg-void px-2 py-0.5 font-mono text-[9px] tracking-[0.08em] text-ink-muted">
                {project.badge}
              </span>
            )}
          </div>
          <p className="mt-1 font-mono text-[11px] text-ink-muted">
            {project.subtitle}
          </p>
        </div>

        <p className="relative mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
          {project.summary}
        </p>

        <div className="relative mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-hairline bg-void/80 px-2 py-0.5 font-mono text-[10px] text-ink-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action row */}
        <div className="relative mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline/70 pt-4">
          <div className="flex items-center gap-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-hairline bg-void px-2.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-ink-muted transition-colors hover:border-cyan-cyber/50 hover:text-ink"
              >
                <Github className="h-3 w-3" />
                REPO
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-cyan-cyber/40 bg-cyan-cyber/10 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-cyan-cyber transition-colors hover:bg-cyan-cyber/20"
              >
                <ExternalLink className="h-3 w-3" />
                DEMO
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-violet-cyber/45 bg-violet-cyber/12 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-violet-300 transition-colors hover:bg-violet-cyber/20"
              >
                <Play className="h-3 w-3" />
                VIDEO
              </a>
            )}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.12em] text-cyan-cyber transition-colors hover:text-ink"
          >
            CASE_STUDY
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsClient() {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const filtered = useMemo(() => {
    if (active === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === active);
  }, [active]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-hairline pb-8">
        <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-cyber">
          SECTOR_02 // PROJECT_ARSENAL
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          <ScrambleText text="Projects & Builds" triggerOnMount speedMs={22} />
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Verified software repositories spanning Harvard CS50x, NASA Space Apps Challenge 2026, custom C++ database prototypes, OOP terminal games, local-first AI assistants, and Arduino embedded builds.
        </p>

        {/* Filter bar */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat).length;
            const isSelected = active === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`relative px-3.5 py-2 font-mono text-[11px] tracking-[0.1em] transition-colors ${
                  isSelected
                    ? "border border-cyan-cyber bg-cyan-cyber/12 text-cyan-cyber"
                    : "border border-hairline bg-surface text-ink-muted hover:border-cyan-cyber/40 hover:text-ink"
                }`}
              >
                {cat.toUpperCase()}{" "}
                <span className="opacity-70">[{count}]</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <SpotlightTiltCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
