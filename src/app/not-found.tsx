import Link from "next/link";
import { Terminal, ArrowLeft } from "lucide-react";
import { HudFrame } from "@/components/HudFrame";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center px-4 py-20">
      <HudFrame className="w-full p-8 sm:p-12 text-center" accent="cyan">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center border border-cyan-cyber/50 bg-void text-cyan-cyber">
          <Terminal className="h-5 w-5" />
        </div>
        <p className="font-mono text-xs tracking-[0.2em] text-cyan-cyber">
          ERROR_CODE // 404_NOT_FOUND
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Route Unreachable
        </h1>
        <p className="mx-auto mt-3 max-w-md font-mono text-xs leading-relaxed text-ink-muted">
          The requested sector does not exist on SifatNycto.os. Return to Command Center or launch the terminal to inspect available routes.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-cyan-cyber bg-cyan-cyber px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.12em] text-void transition-colors hover:bg-cyan-cyber/90"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            RETURN_HOME
          </Link>
          <Link
            href="/terminal"
            className="inline-flex items-center gap-2 border border-hairline bg-surface px-5 py-2.5 font-mono text-xs tracking-[0.12em] text-ink transition-colors hover:border-cyan-cyber/60"
          >
            LAUNCH_TERMINAL
          </Link>
        </div>
      </HudFrame>
    </div>
  );
}
