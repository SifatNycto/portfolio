"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Trophy,
  Users,
  X,
  ZoomIn,
} from "lucide-react";
import {
  CERTIFICATES,
  TIMELINE,
  type CertificateItem,
  type TimelineEntry,
} from "@/data/portfolio";
import { HudFrame } from "./HudFrame";
import { ScrambleText } from "./ScrambleText";

const CERT_CATEGORIES: ("All" | CertificateItem["category"])[] = [
  "All",
  "CS & Systems",
  "AI & Space",
  "Security",
  "Awards & Leadership",
];

type ActivityFilter = "ALL" | "COMPETITION" | "EXPERIENCE" | "AWARD" | "COMMUNITY";

const ACTIVITY_FILTERS: { id: ActivityFilter; label: string }[] = [
  { id: "ALL", label: "ALL" },
  { id: "COMPETITION", label: "COMPETITIONS" },
  { id: "EXPERIENCE", label: "LEADERSHIP & EXP" },
  { id: "AWARD", label: "AWARDS" },
  { id: "COMMUNITY", label: "WORKSHOPS & COMMUNITY" },
];

function getActivityIcon(type: TimelineEntry["type"]) {
  switch (type) {
    case "COMPETITION":
      return Trophy;
    case "EXPERIENCE":
      return Briefcase;
    case "AWARD":
      return Award;
    default:
      return Users;
  }
}

const EDUCATION_LEVELS: Record<string, string> = {
  "cub-bsc": "UNIVERSITY // BSc (CSE)",
  "dic-hsc": "COLLEGE // HSC (SCIENCE)",
  "kghs-ssc": "SCHOOL // SSC (SCIENCE)",
  "sba-pec": "PRIMARY // PEC",
};

export function AchievementsClient() {
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>("ALL");
  const [certFilter, setCertFilter] = useState<"All" | CertificateItem["category"]>("All");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const educationEntries = useMemo(
    () => TIMELINE.filter((t) => t.type === "EDUCATION"),
    []
  );

  const activityEntries = useMemo(() => {
    const base = TIMELINE.filter((t) => t.type !== "EDUCATION");
    if (activityFilter === "ALL") return base;
    return base.filter((t) => t.type === activityFilter);
  }, [activityFilter]);

  const visibleCerts = useMemo(() => {
    if (certFilter === "All") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === certFilter);
  }, [certFilter]);

  // Body scroll lock while certificate lightbox is open
  useEffect(() => {
    if (!selectedCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedCert]);

  // Keyboard navigation in lightbox (safe against empty list)
  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCert(null);
      } else if (e.key === "ArrowRight" && visibleCerts.length > 0) {
        const idx = visibleCerts.findIndex((c) => c.id === selectedCert.id);
        const safeIdx = idx === -1 ? 0 : (idx + 1) % visibleCerts.length;
        setSelectedCert(visibleCerts[safeIdx]);
      } else if (e.key === "ArrowLeft" && visibleCerts.length > 0) {
        const idx = visibleCerts.findIndex((c) => c.id === selectedCert.id);
        const safeIdx =
          idx === -1
            ? 0
            : (idx - 1 + visibleCerts.length) % visibleCerts.length;
        setSelectedCert(visibleCerts[safeIdx]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedCert, visibleCerts]);

  const stepCert = (dir: 1 | -1) => {
    if (!selectedCert || visibleCerts.length === 0) return;
    const idx = visibleCerts.findIndex((c) => c.id === selectedCert.id);
    const base = idx === -1 ? 0 : idx;
    setSelectedCert(
      visibleCerts[(base + dir + visibleCerts.length) % visibleCerts.length]
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Page Header + quick section jump links */}
      <div className="border-b border-hairline pb-8">
        <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-cyber">
          SECTOR_04 // CREDENTIALS_VAULT
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          <ScrambleText
            text="Education, Contests & Vault"
            triggerOnMount
            speedMs={20}
          />
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Organized into three separate sections: formal academic education (university, college &amp; school), extracurricular competitions/leadership/experience, and verified certificate scans.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href="#education"
            className="inline-flex items-center gap-1.5 border border-emerald-cyber/40 bg-emerald-cyber/10 px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] text-emerald-cyber transition-colors hover:bg-emerald-cyber/20"
          >
            <GraduationCap className="h-3.5 w-3.5" />
            01. EDUCATION [{educationEntries.length}]
          </a>
          <a
            href="#extracurricular"
            className="inline-flex items-center gap-1.5 border border-cyan-cyber/40 bg-cyan-cyber/10 px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] text-cyan-cyber transition-colors hover:bg-cyan-cyber/20"
          >
            <Trophy className="h-3.5 w-3.5" />
            02. EXTRACURRICULAR &amp; CONTESTS [{TIMELINE.length - educationEntries.length}]
          </a>
          <a
            href="#vault"
            className="inline-flex items-center gap-1.5 border border-violet-cyber/45 bg-violet-cyber/12 px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] text-violet-300 transition-colors hover:bg-violet-cyber/22"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            03. CERTIFICATES [{CERTIFICATES.length}]
          </a>
        </div>
      </div>

      {/* SECTION 01: DEDICATED EDUCATION (University, College, School & Primary) */}
      <section id="education" className="mt-14 scroll-mt-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-emerald-cyber">
              01 // ACADEMIC_RECORDS
            </p>
            <h2 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">
              Education
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              University, college, high school, and primary academic background.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 border border-emerald-cyber/40 bg-emerald-cyber/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-emerald-cyber">
            <GraduationCap className="h-3.5 w-3.5" />
            {educationEntries.length}_INSTITUTIONS
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {educationEntries.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.34, delay: idx * 0.05 }}
              className="h-full"
            >
              <HudFrame
                className="flex h-full flex-col p-6"
                accent={idx === 0 ? "cyan" : "emerald"}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em]">
                  <span className="text-emerald-cyber">
                    {EDUCATION_LEVELS[edu.id] ?? "ACADEMIC"}
                  </span>
                  <span className="border border-emerald-cyber/35 bg-emerald-cyber/10 px-2 py-0.5 text-emerald-cyber">
                    {edu.status}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-ink">
                  {edu.organization}
                </h3>
                <p className="mt-1 text-sm font-medium text-cyan-cyber/95">
                  {edu.title}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-ink-muted">
                  <span>{edu.period}</span>
                  {edu.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-cyan-cyber" />
                      {edu.location}
                    </span>
                  )}
                </div>

                {edu.meta && (
                  <p className="mt-3 border-l-2 border-cyan-cyber/50 pl-3 font-mono text-[11px] text-ink/90">
                    {edu.meta}
                  </p>
                )}

                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  {edu.description}
                </p>
              </HudFrame>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 02: EXTRACURRICULAR, COMPETITIONS, LEADERSHIP & EXPERIENCE */}
      <section id="extracurricular" className="mt-20 scroll-mt-24">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-hairline pb-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-cyber">
              02 // EXTRACURRICULAR_&_COMPETITIONS
            </p>
            <h2 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">
              Contests, Leadership &amp; Experience
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Competitive programming, hackathons, workshops, club leadership, awards, and teaching roles.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ACTIVITY_FILTERS.map((f) => {
              const selected = activityFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActivityFilter(f.id)}
                  className={`px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] transition-colors ${
                    selected
                      ? "border border-cyan-cyber bg-cyan-cyber/12 text-cyan-cyber"
                      : "border border-hairline bg-surface text-ink-muted hover:border-cyan-cyber/40 hover:text-ink"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative ml-3 border-l border-hairline pl-7 sm:ml-5 sm:pl-10">
          <div className="space-y-6">
            {activityEntries.map((entry, idx) => {
              const Icon = getActivityIcon(entry.type);
              return (
                <motion.div
                  key={entry.id}
                  layout
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.2) }}
                  className="relative"
                >
                  <span
                    aria-hidden
                    className="absolute -left-[37px] top-4 flex h-6 w-6 items-center justify-center border border-cyan-cyber/60 bg-void text-cyan-cyber sm:-left-[53px]"
                  >
                    <Icon className="h-3 w-3" />
                  </span>

                  <HudFrame
                    className="p-5"
                    accent={
                      entry.type === "AWARD"
                        ? "emerald"
                        : entry.type === "EXPERIENCE"
                          ? "violet"
                          : "muted"
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-cyan-cyber">{entry.period}</span>
                        <span className="text-hairline">|</span>
                        <span className="text-ink-muted">{entry.type}</span>
                      </div>
                      {entry.status && (
                        <span className="border border-emerald-cyber/35 bg-emerald-cyber/10 px-2 py-0.5 text-emerald-cyber">
                          {entry.status}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold text-ink">
                      {entry.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-cyan-cyber/85">
                      {entry.organization}
                      {entry.location ? ` • ${entry.location}` : ""}
                    </p>
                    {entry.meta && (
                      <p className="mt-1.5 font-mono text-[11px] text-ink-muted">
                        {entry.meta}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {entry.description}
                    </p>

                    {entry.details && entry.details.length > 0 && (
                      <ul className="mt-3 space-y-1 border-t border-hairline/60 pt-3 font-mono text-[11px] text-ink-muted/90">
                        {entry.details.map((d) => (
                          <li key={d} className="break-all">
                            &gt; {d}
                          </li>
                        ))}
                      </ul>
                    )}
                  </HudFrame>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03: CERTIFICATES LIGHTBOX VAULT */}
      <section id="vault" className="mt-20 scroll-mt-24">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-hairline pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-violet-300">
              03 // VERIFIED_DOCUMENTS
            </p>
            <h2 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">
              Certificates Lightbox Vault
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Click any certificate to zoom, navigate with arrow keys, or download directly.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CERT_CATEGORIES.map((cat) => {
              const selected = certFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCertFilter(cat)}
                  className={`px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] transition-colors ${
                    selected
                      ? "border border-violet-cyber bg-violet-cyber/18 text-violet-200"
                      : "border border-hairline bg-surface text-ink-muted hover:border-violet-cyber/45 hover:text-ink"
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert) => (
            <motion.button
              key={cert.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setSelectedCert(cert)}
              className="group block text-left"
            >
              <HudFrame className="flex h-full flex-col overflow-hidden p-3" accent="violet">
                <div className="relative aspect-[16/11] overflow-hidden border border-hairline bg-void">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 640px) 95vw, (max-width: 1024px) 46vw, 31vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-void/0 transition-colors group-hover:bg-void/45">
                    <span className="flex items-center gap-1.5 border border-cyan-cyber/70 bg-void/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-cyan-cyber opacity-0 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" />
                      INSPECT
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col pt-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.1em] text-ink-muted">
                    <span className="text-cyan-cyber">{cert.category.toUpperCase()}</span>
                    <span>{cert.date}</span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold leading-snug text-ink group-hover:text-cyan-cyber">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-ink-muted">
                    {cert.issuer}
                  </p>
                </div>
              </HudFrame>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            key="cert-modal-bg"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[140] flex items-center justify-center overflow-y-auto bg-void/88 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
          >
            <motion.div
              key={selectedCert.id}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-4xl border border-cyan-cyber/45 bg-surface p-4 shadow-2xl sm:p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-4 border-b border-hairline pb-3">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-cyan-cyber">
                    {selectedCert.category.toUpperCase()} {"//"} {selectedCert.date}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-ink sm:text-xl">
                    {selectedCert.title}
                  </h3>
                  <p className="font-mono text-xs text-ink-muted">
                    {selectedCert.issuer}
                    {selectedCert.credentialId
                      ? ` • ID: ${selectedCert.credentialId}`
                      : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-void text-ink-muted hover:border-cyan-cyber hover:text-ink"
                  aria-label="Close certificate preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/11] w-full overflow-hidden border border-hairline bg-void">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />

                {visibleCerts.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepCert(-1)}
                      className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-hairline bg-void/80 text-ink hover:border-cyan-cyber hover:text-cyan-cyber"
                      aria-label="Previous certificate"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepCert(1)}
                      className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-hairline bg-void/80 text-ink hover:border-cyan-cyber hover:text-cyan-cyber"
                      aria-label="Next certificate"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-xs leading-relaxed text-ink-muted sm:max-w-xl">
                  {selectedCert.description}
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-emerald-cyber/45 bg-emerald-cyber/10 px-3 py-2 font-mono text-[10px] tracking-[0.12em] text-emerald-cyber hover:bg-emerald-cyber/20"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      VERIFY
                    </a>
                  )}
                  <a
                    href={selectedCert.image}
                    download
                    className="inline-flex items-center gap-1.5 border border-cyan-cyber bg-cyan-cyber px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.12em] text-void hover:bg-cyan-cyber/90"
                  >
                    <Download className="h-3.5 w-3.5" />
                    DOWNLOAD
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
