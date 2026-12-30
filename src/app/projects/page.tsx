import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Project Arsenal",
  description:
    "Explore ALGO DNA, ORBITFORGE, HashQL, XanderCross, JARVIS, and embedded C/C++/Arduino projects by Mehedi Hasan Sifat (SifatNycto).",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
