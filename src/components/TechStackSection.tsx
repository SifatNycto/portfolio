"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { FaWindows } from "react-icons/fa6";
import {
  SiArduino,
  SiC,
  SiCplusplus,
  SiCss,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGnubash,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMarkdown,
  SiPython,
  SiSqlite,
  SiYaml,
} from "react-icons/si";
import { TbBrandPowershell } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { Code2, GitBranch, Wrench } from "lucide-react";
import { CanvaIcon } from "./BrandIcons";
import { HudFrame } from "./HudFrame";

interface TechLogoItem {
  name: string;
  color: string;
  bg: string;
  Icon: ComponentType<{ className?: string }>;
}

interface TechGroup {
  id: string;
  title: string;
  code: string;
  GroupIcon: ComponentType<{ className?: string }>;
  items: TechLogoItem[];
}

const TECH_GROUPS: TechGroup[] = [
  {
    id: "languages",
    title: "Languages",
    code: "LANG_CORE",
    GroupIcon: Code2,
    items: [
      { name: "C++", color: "#00599C", bg: "rgba(0, 89, 156, 0.22)", Icon: SiCplusplus },
      { name: "C", color: "#659AD2", bg: "rgba(101, 154, 210, 0.18)", Icon: SiC },
      { name: "Python", color: "#3776AB", bg: "rgba(55, 118, 171, 0.2)", Icon: SiPython },
      { name: "JavaScript", color: "#F7DF1E", bg: "rgba(247, 223, 30, 0.16)", Icon: SiJavascript },
      { name: "SQLite", color: "#4EA1D3", bg: "rgba(78, 161, 211, 0.18)", Icon: SiSqlite },
      { name: "HTML5", color: "#E34F26", bg: "rgba(227, 79, 38, 0.18)", Icon: SiHtml5 },
      { name: "CSS3", color: "#264DE4", bg: "rgba(38, 77, 228, 0.22)", Icon: SiCss },
      { name: "Markdown", color: "#E2E8F0", bg: "rgba(226, 232, 240, 0.12)", Icon: SiMarkdown },
      { name: "YAML", color: "#CB171E", bg: "rgba(203, 23, 30, 0.18)", Icon: SiYaml },
    ],
  },
  {
    id: "tools",
    title: "Tools & OS",
    code: "SYS_TOOLS",
    GroupIcon: Wrench,
    items: [
      { name: "Linux", color: "#FCC624", bg: "rgba(252, 198, 36, 0.16)", Icon: SiLinux },
      { name: "Windows", color: "#00A4EF", bg: "rgba(0, 164, 239, 0.18)", Icon: FaWindows },
      { name: "VS Code", color: "#007ACC", bg: "rgba(0, 122, 204, 0.2)", Icon: VscVscode },
      { name: "Arduino", color: "#00979D", bg: "rgba(0, 151, 157, 0.2)", Icon: SiArduino },
      { name: "Bash", color: "#4EAA25", bg: "rgba(78, 170, 37, 0.18)", Icon: SiGnubash },
      { name: "PowerShell", color: "#5391FE", bg: "rgba(83, 145, 254, 0.2)", Icon: TbBrandPowershell },
      { name: "Canva", color: "#00C4CC", bg: "rgba(0, 196, 204, 0.18)", Icon: CanvaIcon },
    ],
  },
  {
    id: "cicd",
    title: "Version Control & CI/CD",
    code: "VCS_OPS",
    GroupIcon: GitBranch,
    items: [
      { name: "Git", color: "#F05032", bg: "rgba(240, 80, 50, 0.18)", Icon: SiGit },
      { name: "GitHub", color: "#F1F5F9", bg: "rgba(241, 245, 249, 0.12)", Icon: SiGithub },
      { name: "GitHub Actions", color: "#2088FF", bg: "rgba(32, 136, 255, 0.18)", Icon: SiGithubactions },
    ],
  },
];

const ALL_TECH = TECH_GROUPS.flatMap((g) => g.items);

export function TechStackSection() {
  return (
    <section id="tech-stack" className="mt-16 scroll-mt-24">
      <div className="mb-6 flex flex-col justify-between gap-2 border-b border-hairline pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-cyber">
            02 // ARSENAL_STACK
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Tech Stack & Tooling
          </h2>
        </div>
        <p className="font-mono text-[11px] text-ink-muted">
          {ALL_TECH.length}_MODULES_LOADED
        </p>
      </div>

      {/* Continuous animated logo marquee strip */}
      <div className="relative mb-6 overflow-hidden border border-hairline bg-surface/70 py-3.5 backdrop-blur-sm">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-void to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-void to-transparent"
        />

        <div className="tech-marquee flex w-max items-center gap-4">
          {[...ALL_TECH, ...ALL_TECH].map((tech, i) => {
            const Icon = tech.Icon;
            return (
              <div
                key={`${tech.name}-${i}`}
                className="flex shrink-0 items-center gap-2 border border-hairline/80 bg-void/80 px-3 py-1.5 font-mono text-[11px] text-ink-muted transition-colors hover:border-cyan-cyber/50 hover:text-ink"
              >
                <span style={{ color: tech.color }} className="flex items-center">
                  <Icon className="h-4 w-4" />
                </span>
                <span>{tech.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Categorized animated logo cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {TECH_GROUPS.map((group, gIdx) => {
          const GroupIcon = group.GroupIcon;
          const spanClass =
            group.id === "languages"
              ? "lg:col-span-5"
              : group.id === "tools"
                ? "lg:col-span-4"
                : "lg:col-span-3";

          return (
            <HudFrame
              key={group.id}
              className={`p-5 ${spanClass}`}
              accent={gIdx === 0 ? "cyan" : gIdx === 1 ? "violet" : "emerald"}
              hoverable={false}
            >
              <div className="mb-4 flex items-center justify-between border-b border-hairline/70 pb-3">
                <div className="flex items-center gap-2">
                  <GroupIcon className="h-4 w-4 text-cyan-cyber" />
                  <h3 className="text-sm font-semibold text-ink">
                    {group.title}
                  </h3>
                </div>
                <span className="font-mono text-[9px] tracking-[0.14em] text-ink-muted">
                  {group.code}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item, idx) => {
                  const Icon = item.Icon;
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 10, scale: 0.92 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        duration: 0.32,
                        delay: Math.min(idx * 0.04, 0.32),
                      }}
                      whileHover={{
                        y: -5,
                        scale: 1.08,
                        transition: { type: "spring", stiffness: 420, damping: 18 },
                      }}
                      className="group/tech relative flex flex-col items-center justify-center gap-1.5 border border-hairline/90 bg-void/80 px-3 py-2.5 transition-colors hover:border-cyan-cyber/55"
                      style={{
                        minWidth: "74px",
                      }}
                    >
                      {/* Subtle continuous float animation */}
                      <motion.div
                        animate={{ y: [0, -2.5, 0] }}
                        transition={{
                          duration: 3.2 + (idx % 3) * 0.55,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: (idx * 0.25) % 1.6,
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 transition-shadow duration-300 group-hover/tech:shadow-[0_0_16px_var(--glow)]"
                        style={
                          {
                            backgroundColor: item.bg,
                            color: item.color,
                            "--glow": `${item.color}66`,
                          } as React.CSSProperties
                        }
                      >
                        <Icon className="h-5 w-5" />
                      </motion.div>

                      <span className="font-mono text-[10px] tracking-[0.04em] text-ink-muted transition-colors group-hover/tech:text-ink">
                        {item.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </HudFrame>
          );
        })}
      </div>
    </section>
  );
}
