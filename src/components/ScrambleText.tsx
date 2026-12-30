"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-#*";

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnMount?: boolean;
  speedMs?: number;
}

export function ScrambleText({
  text,
  className = "",
  triggerOnMount = false,
  speedMs = 24,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);
  const runningRef = useRef(false);

  const runScramble = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(text);
      return;
    }

    if (runningRef.current) return;
    runningRef.current = true;
    let iteration = 0;

    if (frameRef.current) window.clearInterval(frameRef.current);

    frameRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, index) => {
            if (char === " " || char === "/" || char === "_") return char;
            if (index < iteration) return text[index];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      iteration += 0.6;
      if (iteration >= text.length) {
        if (frameRef.current) window.clearInterval(frameRef.current);
        setDisplay(text);
        runningRef.current = false;
      }
    }, speedMs);
  };

  useEffect(() => {
    setDisplay(text);
    runningRef.current = false;

    if (triggerOnMount) {
      const timer = window.setTimeout(runScramble, 120);
      return () => {
        window.clearTimeout(timer);
        if (frameRef.current) {
          window.clearInterval(frameRef.current);
          frameRef.current = null;
        }
        runningRef.current = false;
      };
    }
    return () => {
      if (frameRef.current) {
        window.clearInterval(frameRef.current);
        frameRef.current = null;
      }
      runningRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, triggerOnMount]);

  return (
    <span
      className={className}
      onMouseEnter={runScramble}
      aria-label={text}
    >
      {display}
    </span>
  );
}
