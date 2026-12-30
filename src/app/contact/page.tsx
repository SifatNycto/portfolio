import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact & Uplink",
  description:
    "Reach Mehedi Hasan Sifat (SifatNycto) via email, WhatsApp, GitHub, LinkedIn, X, Facebook, Instagram, Codeforces, CodeChef, HackerRank, LeetCode, and AtCoder.",
};

export default function ContactPage() {
  return <ContactClient />;
}
