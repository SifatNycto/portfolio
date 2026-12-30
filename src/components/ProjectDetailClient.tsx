import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Play,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { HudFrame } from "./HudFrame";

export function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-ink-muted transition-colors hover:text-cyan-cyber"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        BACK_TO_ARSENAL
      </Link>

      {/* Header */}
      <div className="mt-6 border-b border-hairline pb-8">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] tracking-[0.14em]">
          <span className="text-cyan-cyber">{project.codename}</span>
          <span className="text-hairline">|</span>
          <span className="text-ink-muted">{project.category.toUpperCase()}</span>
          <span className="text-hairline">|</span>
          <span className="border border-emerald-cyber/40 bg-emerald-cyber/10 px-2 py-0.5 text-emerald-cyber">
            {project.status}
          </span>
          {project.version && (
            <span className="border border-hairline bg-surface px-2 py-0.5 text-ink-muted">
              {project.version}
            </span>
          )}
          {project.license && (
            <span className="border border-hairline bg-surface px-2 py-0.5 text-ink-muted">
              {project.license}
            </span>
          )}
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 font-mono text-sm text-cyan-cyber/90">
          {project.subtitle}
        </p>

        {/* Action links */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-cyan-cyber bg-cyan-cyber px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.12em] text-void transition-colors hover:bg-cyan-cyber/90"
            >
              <Github className="h-4 w-4" />
              VIEW_GITHUB
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-cyan-cyber/50 bg-surface px-4 py-2.5 font-mono text-xs tracking-[0.12em] text-cyan-cyber transition-colors hover:bg-cyan-cyber/10"
            >
              <ExternalLink className="h-4 w-4" />
              LIVE_DEMO
            </a>
          )}
          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-violet-cyber/50 bg-violet-cyber/12 px-4 py-2.5 font-mono text-xs tracking-[0.12em] text-violet-300 transition-colors hover:bg-violet-cyber/20"
            >
              <Play className="h-4 w-4" />
              VIDEO_DEMO
            </a>
          )}
        </div>
      </div>

      {/* Overview & Tech Stack */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <HudFrame className="p-6" hoverable={false}>
            <p className="font-mono text-[10px] tracking-[0.18em] text-cyan-cyber">
              MISSION_BRIEF
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink">
              {project.description}
            </p>
          </HudFrame>

          <HudFrame className="p-6" hoverable={false} accent="violet">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-cyan-cyber">
              <Layers className="h-3.5 w-3.5" />
              ARCHITECTURE_NOTES
            </div>
            <ul className="mt-4 space-y-3">
              {project.architecture.map((note, idx) => (
                <li
                  key={note}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
                >
                  <span className="mt-0.5 font-mono text-[11px] text-cyan-cyber">
                    0{idx + 1}
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </HudFrame>

          <HudFrame className="p-6" hoverable={false} accent="emerald">
            <p className="font-mono text-[10px] tracking-[0.18em] text-emerald-cyber">
              VERIFIED_HIGHLIGHTS
            </p>
            <ul className="mt-4 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink-muted"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-cyber" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </HudFrame>
        </div>

        {/* Right sidebar meta */}
        <div className="space-y-4 lg:col-span-4">
          <HudFrame className="p-5" hoverable={false} accent="muted">
            <p className="font-mono text-[10px] tracking-[0.18em] text-ink-muted">
              TECH_STACK
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-cyan-cyber/30 bg-void px-2.5 py-1 font-mono text-[11px] text-cyan-cyber"
                >
                  {tag}
                </span>
              ))}
            </div>
          </HudFrame>

          <HudFrame className="p-5" hoverable={false} accent="muted">
            <p className="font-mono text-[10px] tracking-[0.18em] text-ink-muted">
              DEPLOYMENT_META
            </p>
            <dl className="mt-3 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between border-b border-hairline/60 pb-2">
                <dt className="text-ink-muted">YEAR</dt>
                <dd className="text-ink">{project.year}</dd>
              </div>
              <div className="flex justify-between border-b border-hairline/60 pb-2">
                <dt className="text-ink-muted">STATUS</dt>
                <dd className="text-emerald-cyber">{project.status}</dd>
              </div>
              <div className="flex justify-between border-b border-hairline/60 pb-2">
                <dt className="text-ink-muted">CATEGORY</dt>
                <dd className="text-ink">{project.category}</dd>
              </div>
              {project.badge && (
                <div className="flex justify-between">
                  <dt className="text-ink-muted">CONTEXT</dt>
                  <dd className="text-right text-cyan-cyber">{project.badge}</dd>
                </div>
              )}
            </dl>
          </HudFrame>
        </div>
      </div>

      {/* Prev / Next navigation */}
      <div className="mt-12 grid grid-cols-1 gap-4 border-t border-hairline pt-8 sm:grid-cols-2">
        <Link
          href={`/projects/${prevProject.slug}`}
          className="group border border-hairline bg-surface/80 p-4 transition-colors hover:border-cyan-cyber/50"
        >
          <span className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">
            ← PREV_OPERATION
          </span>
          <p className="mt-1 text-base font-semibold text-ink group-hover:text-cyan-cyber">
            {prevProject.title}
          </p>
        </Link>

        <Link
          href={`/projects/${nextProject.slug}`}
          className="group border border-hairline bg-surface/80 p-4 text-right transition-colors hover:border-cyan-cyber/50"
        >
          <span className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">
            NEXT_OPERATION →
          </span>
          <p className="mt-1 text-base font-semibold text-ink group-hover:text-cyan-cyber">
            {nextProject.title}
          </p>
        </Link>
      </div>
    </div>
  );
}
