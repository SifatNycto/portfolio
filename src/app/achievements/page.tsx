import type { Metadata } from "next";
import { AchievementsClient } from "@/components/AchievementsClient";

export const metadata: Metadata = {
  title: "Education, Contests & Certificates Vault",
  description:
    "Separate sections for formal education (CUB, Dhaka Imperial College, Khilgaon Govt. High School, Shahid Babul Academy), extracurricular competitions & leadership, and verified certificates.",
};

export default function AchievementsPage() {
  return <AchievementsClient />;
}
