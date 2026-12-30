"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
} from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import { useApp } from "./AppProviders";
import { PLATFORM_STYLE, PlatformIcon } from "./BrandIcons";
import { HudFrame } from "./HudFrame";
import { ScrambleText } from "./ScrambleText";

export function ContactClient() {
  const { notify } = useApp();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const socials = SOCIAL_LINKS.filter((s) => s.group === "SOCIAL");
  const cpProfiles = SOCIAL_LINKS.filter((s) => s.group === "CP");

  const copyValue = async (id: string, value: string, label: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedId(id);
      notify(`Copied ${label} (${value}) to clipboard`);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1800);
    } else {
      notify(`Select and copy manually: ${value}`, "info");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-hairline pb-8">
        <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-cyber">
          SECTOR_05 // ENCRYPTED_UPLINK
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          <ScrambleText text="Establish Uplink" triggerOnMount speedMs={22} />
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Open to internships, research collaboration, open-source software builds, competitive programming discussions, and cybersecurity study groups.
        </p>
      </div>

      {/* Primary Direct Channels */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        <HudFrame className="p-6" accent="cyan">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em]">
            <span className="flex items-center gap-2 text-cyan-cyber">
              <Mail className="h-3.5 w-3.5" />
              DIRECT_EMAIL
            </span>
            <span className="text-emerald-cyber">ONLINE</span>
          </div>

          <p className="mt-4 break-all font-mono text-xl font-bold text-ink sm:text-2xl">
            {PROFILE.email}
          </p>
          <p className="mt-2 text-xs text-ink-muted">
            Best for internship outreach, project collaboration, and formal inquiries.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => copyValue("email", PROFILE.email, "email")}
              className="inline-flex items-center gap-2 border border-cyan-cyber bg-cyan-cyber px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-void transition-colors hover:bg-cyan-cyber/90"
            >
              {copiedId === "email" ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedId === "email" ? "COPIED" : "COPY_EMAIL"}
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 border border-hairline bg-void px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] text-ink transition-colors hover:border-cyan-cyber/50"
            >
              OPEN_MAILTO
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </HudFrame>

        <HudFrame className="p-6" accent="emerald">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em]">
            <span className="flex items-center gap-2 text-emerald-cyber">
              <MessageSquare className="h-3.5 w-3.5" />
              WHATSAPP_RELAY
            </span>
            <span className="text-emerald-cyber">ACTIVE</span>
          </div>

          <p className="mt-4 font-mono text-xl font-bold text-ink sm:text-2xl">
            {PROFILE.whatsapp}
          </p>
          <p className="mt-2 text-xs text-ink-muted">
            Direct messaging channel for quick dev chats, hackathons, and campus event coordination.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => copyValue("wa", PROFILE.whatsapp, "WhatsApp")}
              className="inline-flex items-center gap-2 border border-emerald-cyber bg-emerald-cyber px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-void transition-colors hover:bg-emerald-cyber/90"
            >
              {copiedId === "wa" ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedId === "wa" ? "COPIED" : "COPY_NUMBER"}
            </button>
            <a
              href={`https://wa.me/${PROFILE.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-hairline bg-void px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] text-ink transition-colors hover:border-emerald-cyber/50"
            >
              OPEN_WHATSAPP
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </HudFrame>
      </div>

      {/* Location + CV strip */}
      <HudFrame className="mt-5 p-5" hoverable={false} accent="muted">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-ink-muted">
            <span className="inline-flex items-center gap-2 text-ink">
              <MapPin className="h-4 w-4 text-cyan-cyber" />
              {PROFILE.location}
            </span>
            <span>{PROFILE.coords}</span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-cyan-cyber" />
              {PROFILE.spokenLanguages.map((l) => `${l.name} (${l.level})`).join(" • ")}
            </span>
          </div>

          <a
            href={PROFILE.cvPath}
            download="Mehedi_Hasan_Sifat_Resume.pdf"
            className="inline-flex w-fit shrink-0 items-center gap-2 border border-cyan-cyber/45 bg-void px-4 py-2 font-mono text-[11px] tracking-[0.12em] text-cyan-cyber transition-colors hover:border-cyan-cyber hover:bg-cyan-cyber/10"
          >
            <FileDown className="h-3.5 w-3.5" />
            DOWNLOAD_CV
          </a>
        </div>
      </HudFrame>

      {/* Social Links with real platform icons */}
      <section className="mt-14">
        <div className="mb-5 border-b border-hairline pb-3">
          <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-cyber">
            01 // SOCIAL_NODES
          </p>
          <h2 className="mt-1 text-2xl font-bold text-ink">Developer &amp; Social Profiles</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {socials.map((s) => {
            const style = PLATFORM_STYLE[s.id];
            return (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <HudFrame className="h-full p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center border transition-transform duration-300 group-hover:scale-105"
                        style={{
                          color: style?.color ?? "#00F0FF",
                          backgroundColor: style?.bg ?? "rgba(0, 240, 255, 0.1)",
                          borderColor: style?.border ?? "rgba(0, 240, 255, 0.35)",
                        }}
                      >
                        <PlatformIcon id={s.id} className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="block text-base font-semibold text-ink transition-colors group-hover:text-cyan-cyber">
                          {s.label}
                        </span>
                        <p className="font-mono text-xs text-cyan-cyber/90">
                          {s.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-cyber/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-muted">
                    {s.note}
                  </p>
                </HudFrame>
              </a>
            );
          })}
        </div>
      </section>

      {/* Competitive Programming Links with real platform icons */}
      <section id="cp" className="mt-14 scroll-mt-24">
        <div className="mb-5 border-b border-hairline pb-3">
          <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-cyber">
            02 // ALGORITHMIC_ARENAS
          </p>
          <h2 className="mt-1 text-2xl font-bold text-ink">
            Competitive Programming Profiles ({PROFILE.cpHandle})
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cpProfiles.map((c) => {
            const style = PLATFORM_STYLE[c.id];
            return (
              <a
                key={c.id}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <HudFrame className="h-full p-5" accent="violet">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center border transition-transform duration-300 group-hover:scale-105"
                        style={{
                          color: style?.color ?? "#A78BFA",
                          backgroundColor: style?.bg ?? "rgba(124, 58, 237, 0.14)",
                          borderColor: style?.border ?? "rgba(124, 58, 237, 0.42)",
                        }}
                      >
                        <PlatformIcon id={c.id} className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="block text-base font-semibold text-ink transition-colors group-hover:text-cyan-cyber">
                          {c.label}
                        </span>
                        <p className="font-mono text-xs text-violet-300">
                          @{c.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-cyber/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-muted">
                    {c.note}
                  </p>
                </HudFrame>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
