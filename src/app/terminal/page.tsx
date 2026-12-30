import type { Metadata } from "next";
import { TerminalClient } from "@/components/TerminalClient";

export const metadata: Metadata = {
  title: "Interactive Terminal CLI",
  description:
    "Playable in-browser developer terminal for Mehedi Hasan Sifat (SifatNycto). Type help, whoami, ls projects, skills, cp, education, or contact.",
};

export default function TerminalPage() {
  return <TerminalClient />;
}
