import type { ReactNode } from "react";

interface HudFrameProps {
  children: ReactNode;
  className?: string;
  accent?: "cyan" | "emerald" | "violet" | "muted";
  hoverable?: boolean;
}

const COLOR_MAP = {
  cyan: "border-cyan-cyber/70",
  emerald: "border-emerald-cyber/70",
  violet: "border-violet-cyber/70",
  muted: "border-slate-500/60",
};

export function HudFrame({
  children,
  className = "",
  accent = "cyan",
  hoverable = true,
}: HudFrameProps) {
  const tickColor = COLOR_MAP[accent];

  return (
    <div
      className={`group relative panel-surface ${
        hoverable
          ? "transition-colors duration-300 hover:border-cyan-cyber/45"
          : ""
      } ${className}`}
    >
      {/* Corner bracket ticks ┌ ┐ └ ┘ */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -top-px -left-px h-3 w-3 border-t border-l ${tickColor} transition-all duration-300 ${
          hoverable ? "group-hover:h-4 group-hover:w-4" : ""
        }`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -top-px -right-px h-3 w-3 border-t border-r ${tickColor} transition-all duration-300 ${
          hoverable ? "group-hover:h-4 group-hover:w-4" : ""
        }`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b border-l ${tickColor} transition-all duration-300 ${
          hoverable ? "group-hover:h-4 group-hover:w-4" : ""
        }`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b border-r ${tickColor} transition-all duration-300 ${
          hoverable ? "group-hover:h-4 group-hover:w-4" : ""
        }`}
      />
      {children}
    </div>
  );
}
