"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  FileDown,
  FolderGit2,
  GraduationCap,
  Shield,
  Sparkles,
  Terminal,
  Trophy,
} from "lucide-react";
import { HERO_METRICS, PROFILE, PROJECTS, SOCIAL_LINKS } from "@/data/portfolio";
import { PLATFORM_STYLE, PlatformIcon } from "./BrandIcons";
import { HeroTiltCard } from "./HeroTiltCard";
import { HudFrame } from "./HudFrame";
import { ScrambleText } from "./ScrambleText";
import { TechStackSection } from "./TechStackSection";

const FOCUS_ICONS = {
  CP: Cpu,
  SEC: Shield,
  AI: Sparkles,
  HW: Trophy,
} as const;

export function HomeClient() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
  const cpLinks = SOCIAL_LINKS.filter((s) => s.group === "CP");

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">
      {/* HERO: Asymmetric Command Center Split */}
      <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-5 inline-flex items-center gap-2.5 border border-emerald-cyber/35 bg-emerald-cyber/8 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-emerald-cyber"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-cyber animate-pulse-soft" />
            <span>{PROFILE.availability}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.05 }}
            className="font-mono text-xs tracking-[0.18em] text-cyan-cyber"
          >
            &gt;_ {PROFILE.shortName.toUpperCase()} {"//"} {PROFILE.cpHandle.toUpperCase()}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.1 }}
            className="mt-3 text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
          >
            <ScrambleText text="Mehedi Hasan" triggerOnMount speedMs={22} />
            <br />
            <span className="bg-gradient-to-r from-ink via-cyan-cyber to-violet-cyber bg-clip-text text-transparent">
              <ScrambleText text="Sifat" triggerOnMount speedMs={28} />
            </span>
            <span className="ml-3 align-middle font-mono text-sm font-normal tracking-[0.14em] text-ink-muted sm:text-base">
              [DEV]
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.16 }}
            className="mt-5 max-w-2xl font-mono text-xs leading-relaxed tracking-[0.04em] text-cyan-cyber/90 sm:text-[13px]"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.22 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted"
          >
            {PROFILE.summary}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 border border-cyan-cyber bg-cyan-cyber px-5 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-void transition-all hover:bg-cyan-cyber/90 hover:shadow-[0_0_24px_rgba(0,240,255,0.35)]"
            >
              <FolderGit2 className="h-4 w-4" />
              ENTER_PROJECTS
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/terminal"
              className="inline-flex items-center gap-2 border border-cyan-cyber/45 bg-surface px-5 py-3 font-mono text-xs font-medium tracking-[0.14em] text-cyan-cyber transition-colors hover:border-cyan-cyber hover:bg-cyan-cyber/10"
            >
              <Terminal className="h-4 w-4" />
              LAUNCH_TERMINAL
            </Link>

            <a
              href={PROFILE.cvPath}
              download="Mehedi_Hasan_Sifat_Resume.pdf"
              className="inline-flex items-center gap-2 border border-hairline bg-surface/70 px-4 py-3 font-mono text-xs tracking-[0.14em] text-ink-muted transition-colors hover:border-ink-muted hover:text-ink"
            >
              <FileDown className="h-4 w-4" />
              DOWNLOAD_CV
            </a>
          </motion.div>

          {/* Competitive programming quick links with real platform icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="mt-8 flex flex-wrap items-center gap-1.5 border-t border-hairline/70 pt-5 lg:flex-nowrap"
          >
            <span className="mr-1 shrink-0 whitespace-nowrap font-mono text-[10px] tracking-[0.12em] text-ink-muted">
              CP_NODES:
            </span>
            {cpLinks.map((cp) => {
              const style = PLATFORM_STYLE[cp.id];
              return (
                <a
                  key={cp.id}
                  href={cp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-hairline bg-void/75 px-2 py-1.5 font-mono text-[10px] tracking-[0.04em] text-ink-muted transition-all hover:-translate-y-0.5 hover:border-cyan-cyber/50 hover:text-ink"
                >
                  <span
                    className="flex items-center"
                    style={{ color: style?.color ?? "#00F0FF" }}
                  >
                    <PlatformIcon id={cp.id} className="h-3.5 w-3.5" />
                  </span>
                  {cp.label}
                  <ArrowUpRight className="h-2.5 w-2.5 opacity-60" />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Signature 3D Cursor-Reactive Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <HeroTiltCard />
        </motion.div>
      </section>

      {/* HUD METRICS STRIP */}
      <section className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {HERO_METRICS.map((m) => (
          <Link key={m.label} href={m.href} className="block">
            <HudFrame className="h-full p-4 sm:p-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-ink-muted">
                <span>{m.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-cyan-cyber/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {m.value}
              </p>
              <p className="mt-1 font-mono text-[10px] text-ink-muted">{m.sub}</p>
            </HudFrame>
          </Link>
        ))}
      </section>

      {/* CURRENT FOCUS DOMAINS */}
      <section className="mt-16">
        <div className="mb-6 flex items-end justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-cyber">
              01 // ACTIVE_DISCIPLINES
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Current Engineering Focus
            </h2>
          </div>
          <Link
            href="/achievements#education"
            className="hidden items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-ink-muted transition-colors hover:text-cyan-cyber sm:inline-flex"
          >
            <GraduationCap className="h-3.5 w-3.5" />
            EDUCATION
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.focusAreas.map((area) => {
            const Icon = FOCUS_ICONS[area.id];
            return (
              <HudFrame key={area.id} className="p-5" accent="muted">
                <div className="mb-3 flex h-9 w-9 items-center justify-center border border-cyan-cyber/35 bg-void text-cyan-cyber">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold text-ink">{area.label}</h3>
                <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-ink-muted">
                  {area.detail}
                </p>
              </HudFrame>
            );
          })}
        </div>
      </section>

      {/* ANIMATED TECH STACK SECTION */}
      <TechStackSection />

      {/* FEATURED OPERATIONS PREVIEW */}
      <section className="mt-16">
        <div className="mb-6 flex items-end justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-cyber">
              03 // SELECTED_DEPLOYMENTS
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-cyan-cyber transition-colors hover:text-ink"
          >
            VIEW_ALL ({PROJECTS.length})
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="block h-full"
            >
              <HudFrame className="flex h-full flex-col p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em]">
                  <span className="text-cyan-cyber">{project.codename}</span>
                  <span className="border border-emerald-cyber/35 bg-emerald-cyber/10 px-2 py-0.5 text-emerald-cyber">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-cyan-cyber">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-ink-muted">
                  {project.subtitle}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline/70 pt-4">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="border border-hairline bg-void px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </HudFrame>
            </Link>
          ))}
        </div>
      </section>

      {/* QUICK SUBPAGE PORTAL */}
      <section className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/achievements#education" className="block">
          <HudFrame className="flex h-full items-center justify-between p-5" accent="emerald">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-emerald-cyber">
                /education
              </p>
              <p className="mt-1 text-base font-semibold text-ink">
                Academic Records
              </p>
              <p className="mt-1 font-mono text-[11px] text-ink-muted">
                CUB • Dhaka Imperial • KGHS
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-emerald-cyber transition-transform group-hover:translate-x-1" />
          </HudFrame>
        </Link>

        <Link href="/achievements#extracurricular" className="block">
          <HudFrame className="flex h-full items-center justify-between p-5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-cyan-cyber">
                /achievements
              </p>
              <p className="mt-1 text-base font-semibold text-ink">
                Contests & Certificates
              </p>
              <p className="mt-1 font-mono text-[11px] text-ink-muted">
                CS50x, ICPC, NASA & Vault
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-cyan-cyber transition-transform group-hover:translate-x-1" />
          </HudFrame>
        </Link>

        <Link href="/terminal" className="block">
          <HudFrame className="flex h-full items-center justify-between p-5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-cyan-cyber">
                /terminal
              </p>
              <p className="mt-1 text-base font-semibold text-ink">
                Interactive Hacker CLI
              </p>
              <p className="mt-1.5 flex flex-wrap gap-1 font-mono text-[10px] text-ink-muted">
                <code className="border border-hairline bg-void px-1.5 py-0.5 text-cyan-cyber/90">help</code>
                <code className="border border-hairline bg-void px-1.5 py-0.5 text-cyan-cyber/90">whoami</code>
                <code className="border border-hairline bg-void px-1.5 py-0.5 text-cyan-cyber/90">sudo</code>
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-cyan-cyber transition-transform group-hover:translate-x-1" />
          </HudFrame>
        </Link>

        <Link href="/contact" className="block">
          <HudFrame className="flex h-full items-center justify-between p-5" accent="violet">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-violet-300">
                /contact
              </p>
              <p className="mt-1 text-base font-semibold text-ink">
                Encrypted Uplink
              </p>
              <p className="mt-1 font-mono text-[11px] text-ink-muted">
                Email, WhatsApp & Profiles
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-violet-300 transition-transform group-hover:translate-x-1" />
          </HudFrame>
        </Link>
      </section>
    </div>
  );
}
