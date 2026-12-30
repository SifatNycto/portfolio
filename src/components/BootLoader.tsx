"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const BOOT_LINES = [
  "> initializing SifatNycto.os v2.6 ...",
  "> verifying identity: Mehedi Hasan Sifat [nycto_199]",
  "> mounting modules: /projects /terminal /achievements /contact",
  "> link established [DHAKA, BD // 23.8103° N] — 200 OK",
];

const SESSION_KEY = "sifatnycto_boot_seen_v1";

export function BootLoader() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;

    setShow(true);
    window.sessionStorage.setItem(SESSION_KEY, "1");

    const t1 = window.setTimeout(() => setVisibleLines(2), 160);
    const t2 = window.setTimeout(() => setVisibleLines(3), 340);
    const t3 = window.setTimeout(() => setVisibleLines(4), 560);

    const pTimer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(pTimer);
          return 100;
        }
        return Math.min(100, prev + 16);
      });
    }, 85);

    const done = window.setTimeout(() => {
      setShow(false);
    }, 980);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(done);
      window.clearInterval(pTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="bootloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: "easeOut" } }}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-void/98 px-6 backdrop-blur-sm"
          aria-live="polite"
        >
          <div className="w-full max-w-lg border border-hairline bg-surface p-6 font-mono shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-hairline pb-3 text-[11px] tracking-[0.14em] text-ink-muted">
              <span className="text-cyan-cyber">BOOT_SEQUENCE // SIFATNYCTO</span>
              <span className="text-emerald-cyber">SECURE</span>
            </div>

            <div className="space-y-2 text-xs text-ink">
              {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
                <div
                  key={line}
                  className={
                    i === BOOT_LINES.length - 1
                      ? "text-emerald-cyber"
                      : i === 0
                        ? "text-cyan-cyber"
                        : "text-ink-muted"
                  }
                >
                  {line}
                </div>
              ))}
            </div>

            <div className="mt-5">
              <div className="mb-1.5 flex justify-between text-[10px] tracking-[0.12em] text-ink-muted">
                <span>LOADING INTERFACE</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1 w-full overflow-hidden bg-hairline">
                <motion.div
                  className="h-full bg-cyan-cyber"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.12, ease: "linear" }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
