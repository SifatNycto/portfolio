"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

/**
 * Refined tactical cyber crosshair cursor:
 * - Preserves the exact silhouette: bright cyan center dot + circular ring + 4 cyan ticks
 * - Pure Framer Motion spring physics (zero CSS transform conflicts/jitter)
 * - Smooth 45° tactical lock-on rotation + glow boost on interactive hover
 * - Delicate cyan pulse ripple on click
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextRippleRef = useRef(0);
  const rippleTimersRef = useRef<number[]>([]);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring-lagged crosshair ring
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 26, mass: 0.42 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 26, mass: 0.42 });

  // Pure spring-driven scale & rotation (avoids fighting CSS transition: transform)
  const rawDotScale = useMotionValue(1);
  const dotScale = useSpring(rawDotScale, { stiffness: 460, damping: 24 });

  const rawRingScale = useMotionValue(1);
  const ringScale = useSpring(rawRingScale, { stiffness: 380, damping: 22 });

  const rawRingRotate = useMotionValue(0);
  const ringRotate = useSpring(rawRingRotate, { stiffness: 280, damping: 22 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!fine.matches || reduced.matches) return;

    setEnabled(true);
    document.body.classList.add("has-cyber-cursor");

    const updateHoverState = (target: EventTarget | null) => {
      const el = target instanceof HTMLElement ? target : null;
      const interactive = Boolean(
        el?.closest("a, button, [role='button'], input, textarea, select, label")
      );
      setHovering(interactive);
      rawRingScale.set(interactive ? 1.18 : 1);
      rawRingRotate.set(interactive ? 45 : 0);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      updateHoverState(e.target);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawDotScale.set(0.72);
      rawRingScale.set(0.82);

      const id = nextRippleRef.current++;
      setRipples((prev) => [
        ...prev.slice(-3),
        { id, x: e.clientX, y: e.clientY },
      ]);

      const timer = window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 480);
      rippleTimersRef.current.push(timer);
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawDotScale.set(1);
      updateHoverState(e.target);
    };

    const onHide = () => {
      setVisible(false);
      setHovering(false);
      rawRingScale.set(1);
      rawRingRotate.set(0);
    };

    const timers = rippleTimersRef.current;

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onHide);
    window.addEventListener("blur", onHide);

    return () => {
      document.body.classList.remove("has-cyber-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onHide);
      window.removeEventListener("blur", onHide);
      timers.forEach((t) => window.clearTimeout(t));
      timers.length = 0;
    };
  }, [mouseX, mouseY, rawDotScale, rawRingScale, rawRingRotate]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] hidden md:block"
    >
      {/* Subtle cyan click pulse ripples */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ opacity: 0.65, scale: 0.45 }}
            animate={{ opacity: 0, scale: 1.9 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            style={{
              left: ripple.x,
              top: ripple.y,
            }}
            className="fixed h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-cyber/80 will-change-transform"
          />
        ))}
      </AnimatePresence>

      {/* Solid bright cyan center dot */}
      <motion.div
        className="fixed top-0 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-cyber shadow-[0_0_10px_rgba(0,240,255,0.92)] will-change-transform"
        style={{
          x: mouseX,
          y: mouseY,
          opacity: visible ? 1 : 0,
          scale: dotScale,
        }}
      />

      {/* Spring-lagged crosshair reticle ring + 4 cyan ticks */}
      <motion.div
        className="fixed top-0 left-0 flex h-[30px] w-[30px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-colors duration-150 will-change-transform"
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
          scale: ringScale,
          rotate: ringRotate,
          borderColor: hovering
            ? "rgba(0, 240, 255, 0.85)"
            : "rgba(148, 163, 184, 0.55)",
          boxShadow: hovering
            ? "0 0 14px rgba(0, 240, 255, 0.25), inset 0 0 8px rgba(0, 240, 255, 0.08)"
            : "none",
        }}
      >
        <span className="absolute -top-[4px] h-[7px] w-[1.5px] bg-cyan-cyber" />
        <span className="absolute -bottom-[4px] h-[7px] w-[1.5px] bg-cyan-cyber" />
        <span className="absolute -left-[4px] h-[1.5px] w-[7px] bg-cyan-cyber" />
        <span className="absolute -right-[4px] h-[1.5px] w-[7px] bg-cyan-cyber" />
      </motion.div>
    </div>
  );
}
