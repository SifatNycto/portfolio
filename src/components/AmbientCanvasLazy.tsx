"use client";

import dynamic from "next/dynamic";

const AmbientCanvasInner = dynamic(
  () => import("./AmbientCanvas").then((mod) => mod.AmbientCanvas),
  { ssr: false }
);

export function AmbientCanvasLazy() {
  return <AmbientCanvasInner />;
}
