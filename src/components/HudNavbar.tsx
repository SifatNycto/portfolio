"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, Terminal, X } from "lucide-react";
import { useApp } from "./AppProviders";
import { ScrambleText } from "./ScrambleText";

const NAV_ITEMS = [
  { href: "/", label: "CMD_CENTER" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/terminal", label: "TERMINAL" },
  { href: "/achievements", label: "VAULT" },
  { href: "/contact", label: "UPLINK" },
];

export function HudNavbar() {
  const pathname = usePathname();
  const { openPalette } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-hairline/90 bg-void/80 backdrop-blur-md">
      {/* Ultra-slim tactical telemetry bar */}
      <div className="border-b border-hairline/60 bg-void/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 font-mono text-[10px] tracking-[0.14em] text-ink-muted sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-cyber animate-pulse-soft" />
            <span className="text-emerald-cyber">SYS_STATUS: ONLINE</span>
            <span className="hidden text-hairline sm:inline">|</span>
            <span className="hidden sm:inline">LOC: DHAKA, BD // 23.8103° N</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-ink-muted/80">
              ID: nycto_199
            </span>
            <span className="text-cyan-cyber/90">200 OK</span>
          </div>
        </div>
      </div>

      {/* Main HUD nav */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider text-ink"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-cyan-cyber/60 bg-surface text-xs text-cyan-cyber transition-colors group-hover:bg-cyan-cyber group-hover:text-void">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <span>
            Sifat<span className="text-cyan-cyber">Nycto</span>
            <span className="hidden text-ink-muted sm:inline">.os</span>
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                  active
                    ? "text-cyan-cyber"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <ScrambleText text={item.label} speedMs={20} />
                {active && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute right-2 bottom-0 left-2 h-px bg-cyan-cyber shadow-[0_0_8px_#00F0FF]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="flex items-center gap-2 border border-hairline bg-surface/90 px-3 py-1.5 font-mono text-[11px] text-ink-muted transition-colors hover:border-cyan-cyber/50 hover:text-ink"
            aria-label="Open command palette"
          >
            <Search className="h-3.5 w-3.5 text-cyan-cyber" />
            <span className="hidden sm:inline">CMD</span>
            <kbd className="hidden border border-hairline bg-void px-1.5 py-0.5 text-[9px] text-ink-muted/80 sm:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center border border-hairline bg-surface text-ink md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-hairline bg-surface/95 backdrop-blur-lg md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col p-3">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between border-b border-hairline/50 px-3 py-3 font-mono text-xs tracking-[0.14em] last:border-b-0 ${
                      active ? "text-cyan-cyber" : "text-ink-muted"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-hairline">
                      {item.href}
                    </span>
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
