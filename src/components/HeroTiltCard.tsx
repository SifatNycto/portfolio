"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ShieldCheck, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroTiltCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Normalized -0.5 to 0.5 pointer values
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  // Specular spotlight coords in %
  const gx = useMotionValue(50);
  const gy = useMotionValue(35);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 20, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 20, mass: 0.6 });

  const layerX = useSpring(px, { stiffness: 180, damping: 22 });
  const layerY = useSpring(py, { stiffness: 180, damping: 22 });

  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(0, 240, 255, 0.24), rgba(124, 58, 237, 0.1) 34%, transparent 66%)`;
  const borderGlow = useMotionTemplate`radial-gradient(280px circle at ${gx}% ${gy}%, rgba(0, 240, 255, 0.65), transparent 70%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (e.pointerType === "touch") return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const nx = relX - 0.5;
    const ny = relY - 0.5;

    px.set(nx * 14);
    py.set(ny * 14);
    gx.set(relX * 100);
    gy.set(relY * 100);

    rawRotateX.set(-ny * 16);
    rawRotateY.set(nx * 18);
  };

  const handleLeave = () => {
    setHovered(false);
    px.set(0);
    py.set(0);
    gx.set(50);
    gy.set(35);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[380px] select-none"
      style={{ perspective: "1200px" }}
    >
      {/* Ambient edge halo */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -inset-4 rounded-sm bg-gradient-to-tr from-cyan-cyber/20 via-transparent to-violet-cyber/25 blur-2xl transition-opacity duration-500 ${
          hovered ? "opacity-90" : "opacity-45"
        }`}
      />

      <motion.div
        ref={cardRef}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        whileTap={{ scale: 0.985 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative rounded-sm border border-hairline bg-surface p-3 shadow-[0_32px_90px_rgba(0,0,0,0.78)]"
      >
        {/* Cursor-tracked glowing perimeter */}
        <motion.div
          aria-hidden
          style={{ background: borderGlow }}
          className={`pointer-events-none absolute -inset-px -z-10 rounded-sm transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-25"
          }`}
        />

        {/* Corner frame reticles */}
        <span
          aria-hidden
          className="pointer-events-none absolute -top-1.5 -left-1.5 h-5 w-5 border-t-2 border-l-2 border-cyan-cyber"
          style={{ transform: "translateZ(26px)" }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -top-1.5 -right-1.5 h-5 w-5 border-t-2 border-r-2 border-cyan-cyber"
          style={{ transform: "translateZ(26px)" }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-5 w-5 border-b-2 border-l-2 border-cyan-cyber"
          style={{ transform: "translateZ(26px)" }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-5 w-5 border-b-2 border-r-2 border-cyan-cyber"
          style={{ transform: "translateZ(26px)" }}
        />

        {/* Top card telemetry header */}
        <div
          className="mb-2.5 flex items-center justify-between border-b border-hairline/80 pb-2 font-mono text-[10px] tracking-[0.14em]"
          style={{ transform: "translateZ(18px)" }}
        >
          <span className="flex items-center gap-1.5 text-emerald-cyber">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-cyber animate-pulse-soft" />
            OPERATOR_ID
          </span>
          <span className="text-ink-muted">#{PROFILE.cpHandle}</span>
        </div>

        {/* Portrait container with Z-depth parallax */}
        <div
          className="relative aspect-[4/4.35] overflow-hidden border border-hairline bg-void"
          style={{ transform: "translateZ(12px)" }}
        >
          <motion.div
            className="relative h-full w-full scale-[1.06]"
            style={{
              x: layerX,
              y: layerY,
            }}
          >
            <Image
              src={PROFILE.profileImage}
              alt={`${PROFILE.fullName} portrait`}
              fill
              priority
              sizes="(max-width: 768px) 90vw, 380px"
              className="object-cover object-top"
            />
          </motion.div>

          {/* Subtle gradient vignette */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/90 via-void/15 to-transparent"
          />

          {/* Subtle RGB holographic edge shimmer on hover */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="holo-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-cyber/18 to-violet-cyber/18 mix-blend-screen" />
          </div>

          {/* Cursor-reactive specular glare */}
          <motion.div
            aria-hidden
            style={{ background: glareBg }}
            className={`pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-300 ${
              hovered ? "opacity-90" : "opacity-20"
            }`}
          />

          {/* Subtle top telemetry tags (center portrait kept completely clear) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-45"
          >
            <span className="absolute top-3 left-3 font-mono text-[9px] tracking-[0.14em] text-cyan-cyber">
              REC // LIVE
            </span>
            <span className="absolute top-3 right-3 font-mono text-[9px] tracking-[0.14em] text-ink-muted">
              CSE-CUB
            </span>
          </div>

          {/* Floating bottom identity strip */}
          <div
            className="absolute right-3 bottom-3 left-3 border border-hairline/90 bg-void/85 px-3 py-2 backdrop-blur-md"
            style={{ transform: "translateZ(30px)" }}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-sans text-sm font-semibold leading-tight text-ink">
                  {PROFILE.fullName}
                </p>
                <p className="mt-0.5 flex items-center gap-1 font-mono text-[10px] text-ink-muted">
                  <MapPin className="h-3 w-3 text-cyan-cyber" />
                  {PROFILE.location}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 border border-emerald-cyber/40 bg-emerald-cyber/10 px-2 py-1 font-mono text-[9px] tracking-[0.1em] text-emerald-cyber">
                <ShieldCheck className="h-3 w-3" />
                VERIFIED
              </span>
            </div>
          </div>
        </div>

        {/* Bottom card meta footer */}
        <div
          className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.1em] text-ink-muted"
          style={{ transform: "translateZ(20px)" }}
        >
          <span>Programmer</span>
          <span className="text-cyan-cyber">23.81°N / 90.41°E</span>
        </div>
      </motion.div>
    </div>
  );
}
