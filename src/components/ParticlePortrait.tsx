"use client";

import { useEffect, useRef, useState } from "react";

export type ParticleColorMode = "color" | "cyan";

export interface ParticlePortraitProps {
  /** Image source URL (transparent PNG recommended). */
  src?: string;
  /** Accessible alt text for fallback <img> and canvas label. */
  alt?: string;
  /** Active dot rendering mode: sampled RGB colors or monochrome cyber-cyan. */
  mode?: ParticleColorMode;
  /** Controlled callback when internal mode changes (used with hoverSwitchMode). */
  onModeChange?: (mode: ParticleColorMode) => void;
  /** Optional toggle: switch to monochrome cyan while hovering the portrait. */
  hoverSwitchMode?: boolean;
  /** Pixel sampling stride on the offscreen canvas (clamped 2–6; default 3). */
  sampleStep?: number;
  /** Alpha threshold (0–255) to ignore transparent background pixels. */
  alphaThreshold?: number;
  /** Radius in CSS px where the cursor repels particles. */
  repulsionRadius?: number;
  /** Repulsion impulse strength. */
  repulsionStrength?: number;
  /** Maximum gentle 3D tilt angle in degrees on pointer movement. */
  maxTiltDeg?: number;
  /** Maximum Z-depth spread in px mapped from pixel brightness. */
  depthRange?: number;
  /** Show an unobtrusive built-in COLOR/CYAN toggle pill. */
  showModeToggle?: boolean;
  /** Additional classes for the root container. */
  className?: string;
}

interface ParticleField {
  count: number;
  baseX: Float32Array;
  baseY: Float32Array;
  baseZ: Float32Array;
  ox: Float32Array; // spring offset X
  oy: Float32Array; // spring offset Y
  vx: Float32Array;
  vy: Float32Array;
  lum: Float32Array;
  radius: Float32Array;
  phase: Float32Array;
  r: Uint8Array;
  g: Uint8Array;
  b: Uint8Array;
  cr: Uint8Array; // monochrome cyan ramp RGB
  cg: Uint8Array;
  cb: Uint8Array;
  alpha: Float32Array;
}

const DEFAULT_SRC = "/images/profile_without_bg.png";

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

/**
 * Samples non-transparent pixels from the loaded image on an offscreen canvas,
 * mapping pixel brightness to dot radius, Z-depth, and a monochrome cyan ramp.
 */
function buildParticleField(
  img: HTMLImageElement,
  width: number,
  height: number,
  sampleStep: number,
  alphaThreshold: number,
  depthRange: number
): ParticleField | null {
  const w = Math.max(1, Math.floor(width));
  const h = Math.max(1, Math.floor(height));
  const step = clamp(Math.round(sampleStep), 2, 6);

  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const octx = off.getContext("2d", { willReadFrequently: true });
  if (!octx) return null;

  octx.clearRect(0, 0, w, h);

  // Match object-cover / object-top framing with crisp margins for cutout portrait
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const boxRatio = w / h;
  let drawW = w;
  let drawH = h;
  let drawX = 0;
  let drawY = 0;

  if (imgRatio > boxRatio) {
    drawH = h * 0.96;
    drawW = drawH * imgRatio;
    drawX = (w - drawW) * 0.5;
    drawY = h - drawH;
  } else {
    drawW = w * 0.96;
    drawH = drawW / imgRatio;
    drawX = (w - drawW) * 0.5;
    drawY = h * 0.03;
  }

  octx.drawImage(img, drawX, drawY, drawW, drawH);

  let data: Uint8ClampedArray;
  try {
    data = octx.getImageData(0, 0, w, h).data;
  } catch {
    return null;
  }

  // Adaptive step safeguard so very large containers stay 60 FPS on integrated GPUs
  let effectiveStep = step;
  const estCount = Math.ceil(w / effectiveStep) * Math.ceil(h / effectiveStep);
  if (estCount > 24000 && effectiveStep < 4) {
    effectiveStep = 4;
  }

  // First pass: count opaque pixels
  let count = 0;
  for (let y = 0; y < h; y += effectiveStep) {
    const rowOffset = y * w;
    for (let x = 0; x < w; x += effectiveStep) {
      if (data[(rowOffset + x) * 4 + 3] >= alphaThreshold) {
        count++;
      }
    }
  }

  if (count === 0) return null;

  const baseX = new Float32Array(count);
  const baseY = new Float32Array(count);
  const baseZ = new Float32Array(count);
  const ox = new Float32Array(count);
  const oy = new Float32Array(count);
  const vx = new Float32Array(count);
  const vy = new Float32Array(count);
  const lum = new Float32Array(count);
  const radius = new Float32Array(count);
  const phase = new Float32Array(count);
  const rArr = new Uint8Array(count);
  const gArr = new Uint8Array(count);
  const bArr = new Uint8Array(count);
  const crArr = new Uint8Array(count);
  const cgArr = new Uint8Array(count);
  const cbArr = new Uint8Array(count);
  const alphaArr = new Float32Array(count);

  const halfW = w * 0.5;
  const halfH = h * 0.5;
  const minDot = Math.max(0.75, effectiveStep * 0.28);
  const maxDot = Math.max(1.85, effectiveStep * 0.62);

  let idx = 0;
  for (let y = 0; y < h; y += effectiveStep) {
    const rowOffset = y * w;
    for (let x = 0; x < w; x += effectiveStep) {
      const p = (rowOffset + x) * 4;
      const a = data[p + 3];
      if (a < alphaThreshold) continue;

      const sr = data[p];
      const sg = data[p + 1];
      const sb = data[p + 2];

      const l = (0.299 * sr + 0.587 * sg + 0.114 * sb) / 255;
      const lCurve = Math.pow(l, 0.78);

      // Gentle radial face emphasis so the center pops forward in 3D depth
      const nx = (x - halfW) / halfW;
      const ny = (y - halfH) / halfH;
      const radialBoost = Math.max(0, 1 - (nx * nx + ny * ny) * 0.85);

      baseX[idx] = x - halfW;
      baseY[idx] = y - halfH;
      baseZ[idx] = (lCurve * 0.78 + radialBoost * 0.22 - 0.38) * depthRange;
      lum[idx] = l;
      radius[idx] = minDot + lCurve * (maxDot - minDot);
      phase[idx] = (x * 0.041 + y * 0.037) % (Math.PI * 2);

      // Subtle cool rim lift for very dark hair/shirt pixels so silhouette reads cleanly on #05070A
      const darkLift = Math.max(0, 0.22 - l) * 1.45;
      rArr[idx] = Math.min(255, Math.round(sr + darkLift * 24));
      gArr[idx] = Math.min(255, Math.round(sg + darkLift * 96));
      bArr[idx] = Math.min(255, Math.round(sb + darkLift * 138));

      // Monochrome cyber-cyan holographic ramp: deep teal -> electric #00F0FF -> crisp ice highlight
      const cyT = Math.min(1, 0.2 + lCurve * 0.95);
      if (cyT < 0.75) {
        const t = cyT / 0.75;
        crArr[idx] = Math.round(10 * (1 - t) + 0 * t);
        cgArr[idx] = Math.round(78 * (1 - t) + 240 * t);
        cbArr[idx] = Math.round(98 * (1 - t) + 255 * t);
      } else {
        const t = (cyT - 0.75) / 0.25;
        crArr[idx] = Math.round(0 * (1 - t) + 218 * t);
        cgArr[idx] = Math.round(240 * (1 - t) + 252 * t);
        cbArr[idx] = 255;
      }

      const normA = a / 255;
      alphaArr[idx] = normA * (0.48 + lCurve * 0.52);

      idx++;
    }
  }

  return {
    count,
    baseX,
    baseY,
    baseZ,
    ox,
    oy,
    vx,
    vy,
    lum,
    radius,
    phase,
    r: rArr,
    g: gArr,
    b: bArr,
    cr: crArr,
    cg: cgArr,
    cb: cbArr,
    alpha: alphaArr,
  };
}

export function ParticlePortrait({
  src = DEFAULT_SRC,
  alt = "Portrait",
  mode: controlledMode,
  onModeChange,
  hoverSwitchMode = false,
  sampleStep = 3,
  alphaThreshold = 36,
  repulsionRadius = 78,
  repulsionStrength = 3.2,
  maxTiltDeg = 10,
  depthRange = 86,
  showModeToggle = false,
  className = "",
}: ParticlePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [internalMode, setInternalMode] = useState<ParticleColorMode>("color");
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [ready, setReady] = useState(false);

  const activeMode: ParticleColorMode =
    controlledMode ??
    (hoverSwitchMode && hovered ? "cyan" : internalMode);

  // Refs synced cleanly for zero-re-render RAF loop access
  const modeBlendRef = useRef(activeMode === "cyan" ? 1 : 0);
  const targetModeBlendRef = useRef(activeMode === "cyan" ? 1 : 0);
  targetModeBlendRef.current = activeMode === "cyan" ? 1 : 0;

  const pointerRef = useRef({
    active: false,
    x: 0,
    y: 0,
    nx: 0,
    ny: 0,
  });

  const tiltRef = useRef({
    x: 0,
    y: 0,
  });

  const fieldRef = useRef<ParticleField | null>(null);
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 });
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Monitor prefers-reduced-motion live
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Load image, sample pixels on offscreen canvas, and run 60 FPS RAF simulation
  useEffect(() => {
    if (reducedMotion) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setLoadFailed(true);
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let lastTime = performance.now();

    const configureSizeAndSample = () => {
      if (cancelled) return;
      const rect = container.getBoundingClientRect();
      const w = Math.floor(rect.width);
      const h = Math.floor(rect.height);
      if (w < 8 || h < 8) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      sizeRef.current = { width: w, height: h, dpr };

      const img = imgRef.current;
      if (img && img.complete && img.naturalWidth > 0) {
        const field = buildParticleField(
          img,
          w,
          h,
          sampleStep,
          alphaThreshold,
          depthRange
        );
        if (field) {
          fieldRef.current = field;
          setReady(true);
        } else {
          setLoadFailed(true);
        }
      }
    };

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    imgRef.current = img;

    const handleLoad = () => {
      if (cancelled) return;
      setLoadFailed(false);
      configureSizeAndSample();
    };

    const handleError = () => {
      if (cancelled) return;
      setLoadFailed(true);
      setReady(false);
    };

    img.addEventListener("load", handleLoad);
    img.addEventListener("error", handleError);
    img.src = src;

    const resizeObserver = new ResizeObserver(() => {
      configureSizeAndSample();
    });
    resizeObserver.observe(container);

    const maxTiltRad = (maxTiltDeg * Math.PI) / 180;
    const focal = 460;
    const repRadiusSq = repulsionRadius * repulsionRadius;

    const render = (now: number) => {
      if (cancelled) return;
      const dt = Math.min((now - lastTime) / 16.6667, 2.2);
      lastTime = now;

      const field = fieldRef.current;
      const { width: w, height: h, dpr } = sizeRef.current;

      // Smooth blend between sampled RGB (0) and monochrome cyan (1)
      modeBlendRef.current +=
        (targetModeBlendRef.current - modeBlendRef.current) *
        Math.min(1, 0.12 * dt);
      const blend = modeBlendRef.current;

      // Smooth damped 3D tilt following pointer
      const ptr = pointerRef.current;
      const targetTiltY = ptr.active ? ptr.nx * maxTiltRad : Math.sin(now * 0.00055) * 0.055;
      const targetTiltX = ptr.active ? -ptr.ny * maxTiltRad * 0.72 : Math.cos(now * 0.00042) * 0.032;

      tiltRef.current.y += (targetTiltY - tiltRef.current.y) * Math.min(1, 0.08 * dt);
      tiltRef.current.x += (targetTiltX - tiltRef.current.x) * Math.min(1, 0.08 * dt);

      const cosY = Math.cos(tiltRef.current.y);
      const sinY = Math.sin(tiltRef.current.y);
      const cosX = Math.cos(tiltRef.current.x);
      const sinX = Math.sin(tiltRef.current.x);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (field) {
        const halfW = w * 0.5;
        const halfH = h * 0.5;
        const tSec = now * 0.0014;
        const mx = ptr.x - halfW;
        const my = ptr.y - halfH;
        const springK = 0.082 * dt;
        const damping = Math.pow(0.81, dt);
        const repActive = ptr.active;

        const {
          count,
          baseX,
          baseY,
          baseZ,
          ox,
          oy,
          vx,
          vy,
          radius,
          phase,
          r,
          g,
          b,
          cr,
          cg,
          cb,
          alpha,
        } = field;

        // Subtle atmospheric cyan glow anchored behind the portrait center
        const glow = ctx.createRadialGradient(
          halfW + tiltRef.current.y * 90,
          halfH * 0.86 - tiltRef.current.x * 70,
          12,
          halfW,
          halfH * 0.9,
          Math.max(w, h) * 0.55
        );
        glow.addColorStop(0, blend > 0.5 ? "rgba(0, 240, 255, 0.14)" : "rgba(0, 240, 255, 0.08)");
        glow.addColorStop(0.55, "rgba(124, 58, 237, 0.04)");
        glow.addColorStop(1, "rgba(5, 7, 10, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < count; i++) {
          const bx = baseX[i];
          const by = baseY[i];
          const waveZ = Math.sin(tSec + phase[i]) * 2.4;
          const bz = baseZ[i] + waveZ;

          // Rotate base 3D point around Y then X
          const rx1 = bx * cosY + bz * sinY;
          const rz1 = -bx * sinY + bz * cosY;
          const ry2 = by * cosX - rz1 * sinX;
          const rz2 = by * sinX + rz1 * cosX;

          const pScale = focal / Math.max(120, focal - rz2);
          let curOx = ox[i];
          let curOy = oy[i];
          let curVx = vx[i];
          let curVy = vy[i];

          // Screen-space coordinates before spring offset
          const projX = rx1 * pScale;
          const projY = ry2 * pScale;

          if (repActive) {
            const dx = projX + curOx - mx;
            const dy = projY + curOy - my;
            const distSq = dx * dx + dy * dy;
            if (distSq < repRadiusSq && distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / repulsionRadius) * repulsionStrength * dt;
              const invD = 1 / dist;
              curVx += dx * invD * force;
              curVy += dy * invD * force;
            }
          }

          // Spring-back physics returning particles smoothly to base coordinates
          curVx += -curOx * springK;
          curVy += -curOy * springK;
          curVx *= damping;
          curVy *= damping;
          curOx += curVx * dt;
          curOy += curVy * dt;

          // Clamp tiny residuals to rest cleanly
          if (Math.abs(curOx) < 0.01 && Math.abs(curVx) < 0.01) {
            curOx = 0;
            curVx = 0;
          }
          if (Math.abs(curOy) < 0.01 && Math.abs(curVy) < 0.01) {
            curOy = 0;
            curVy = 0;
          }

          ox[i] = curOx;
          oy[i] = curOy;
          vx[i] = curVx;
          vy[i] = curVy;

          const drawX = halfW + projX + curOx;
          const drawY = halfH + projY + curOy;
          const dotSize = Math.max(0.55, radius[i] * pScale);

          const outR = Math.round(r[i] + (cr[i] - r[i]) * blend);
          const outG = Math.round(g[i] + (cg[i] - g[i]) * blend);
          const outB = Math.round(b[i] + (cb[i] - b[i]) * blend);

          ctx.fillStyle = `rgba(${outR},${outG},${outB},${alpha[i].toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, dotSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      img.removeEventListener("load", handleLoad);
      img.removeEventListener("error", handleError);
      img.src = "";
      imgRef.current = null;
      fieldRef.current = null;
    };
  }, [
    src,
    reducedMotion,
    sampleStep,
    alphaThreshold,
    depthRange,
    repulsionRadius,
    repulsionStrength,
    maxTiltDeg,
  ]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current = {
      active: true,
      x,
      y,
      nx: clamp((x / Math.max(1, rect.width)) * 2 - 1, -1, 1),
      ny: clamp((y / Math.max(1, rect.height)) * 2 - 1, -1, 1),
    };
  };

  const handlePointerEnter = () => setHovered(true);

  const handlePointerLeave = () => {
    setHovered(false);
    pointerRef.current.active = false;
  };

  const toggleMode = () => {
    const next: ParticleColorMode = activeMode === "color" ? "cyan" : "color";
    setInternalMode(next);
    onModeChange?.(next);
  };

  const showStaticFallback = reducedMotion || loadFailed;

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative h-full w-full overflow-hidden bg-void ${className}`}
    >
      {/* Subtle obsidian dot-matrix backing grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(0,240,255,0.08)_1px,transparent_1px)] [background-size:18px_18px] opacity-40"
      />

      {/* Static fallback <img> shown for prefers-reduced-motion, load error, or before particles finish sampling */}
      {(showStaticFallback || !ready) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-contain object-bottom transition-opacity duration-300 ${
            !showStaticFallback && ready ? "opacity-0" : "opacity-100"
          }`}
        />
      )}

      {/* Interactive 3D particle canvas */}
      {!showStaticFallback && (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={alt}
          className={`absolute inset-0 block h-full w-full transition-opacity duration-500 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Optional compact COLOR / CYAN toggle */}
      {showModeToggle && !showStaticFallback && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleMode();
          }}
          aria-label={`Switch particle portrait mode (current: ${activeMode})`}
          className="absolute right-3 bottom-3 z-20 inline-flex items-center gap-1.5 border border-cyan-cyber/45 bg-void/85 px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-cyan-cyber backdrop-blur-md transition-colors hover:border-cyan-cyber hover:bg-cyan-cyber/15"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              activeMode === "cyan" ? "bg-cyan-cyber" : "bg-emerald-cyber"
            }`}
          />
          {activeMode === "cyan" ? "CYAN" : "COLOR"}
        </button>
      )}
    </div>
  );
}
