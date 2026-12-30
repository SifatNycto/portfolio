import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { PlatformIcon } from "./BrandIcons";

export function StatusFooter() {
  const socials = SOCIAL_LINKS.filter((s) => s.group === "SOCIAL");

  return (
    <footer className="mt-20 border-t border-hairline bg-void/90">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-ink">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-cyber" />
            <span>{PROFILE.shortName}.os</span>
            <span className="text-hairline">{"//"}</span>
            <span className="text-ink-muted">{PROFILE.fullName}</span>
          </div>
          <p className="mt-2 max-w-md font-mono text-[11px] text-ink-muted">
            &ldquo;{PROFILE.githubBio}&rdquo;
          </p>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.12em] text-ink-muted">
            <Link href="/projects" className="transition-colors hover:text-cyan-cyber">
              PROJECTS
            </Link>
            <Link href="/terminal" className="transition-colors hover:text-cyan-cyber">
              TERMINAL
            </Link>
            <Link href="/achievements#education" className="transition-colors hover:text-cyan-cyber">
              EDUCATION
            </Link>
            <Link href="/achievements" className="transition-colors hover:text-cyan-cyber">
              VAULT
            </Link>
            <Link href="/contact" className="transition-colors hover:text-cyan-cyber">
              UPLINK
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="flex h-8 w-8 items-center justify-center border border-hairline bg-surface/80 text-ink-muted transition-colors hover:border-cyan-cyber/55 hover:text-cyan-cyber"
              >
                <PlatformIcon id={s.id} className="h-3.5 w-3.5" />
              </a>
            ))}
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex h-8 items-center gap-1 border border-hairline bg-surface/80 px-2.5 font-mono text-[10px] tracking-[0.1em] text-ink-muted transition-colors hover:border-cyan-cyber/55 hover:text-cyan-cyber"
            >
              EMAIL
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-hairline/50 py-3">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 font-mono text-[10px] tracking-[0.14em] text-ink-muted/75 sm:flex-row sm:px-6 lg:px-8">
          <span>DHAKA, BD // {PROFILE.coords}</span>
          <span>© 2026 MEHEDI HASAN SIFAT</span>
        </div>
      </div>
    </footer>
  );
}
