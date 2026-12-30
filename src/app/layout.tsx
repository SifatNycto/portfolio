import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { HudNavbar } from "@/components/HudNavbar";
import { StatusFooter } from "@/components/StatusFooter";
import { BootLoader } from "@/components/BootLoader";
import { AmbientCanvasLazy } from "@/components/AmbientCanvasLazy";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sifatnycto.vercel.app"),
  title: {
    default: "Mehedi Hasan Sifat (SifatNycto) — Command Center Portfolio",
    template: "%s | SifatNycto",
  },
  description:
    "Interactive 3D developer command center & terminal portfolio of Mehedi Hasan Sifat (SifatNycto / nycto_199) — CSE student, competitive programmer, C++ & Python developer, cybersecurity & AI/ML enthusiast.",
  keywords: [
    "Mehedi Hasan Sifat",
    "SifatNycto",
    "nycto_199",
    "Competitive Programmer",
    "Canadian University of Bangladesh",
    "CSE",
    "C++",
    "Python",
    "Cybersecurity",
    "CS50x",
    "ALGO DNA",
    "ORBITFORGE",
  ],
  authors: [{ name: "Mehedi Hasan Sifat", url: "https://github.com/SifatNycto" }],
  openGraph: {
    title: "Mehedi Hasan Sifat (SifatNycto) — Command Center Portfolio",
    description:
      "Competitive Programmer • C++ & Python Developer • Cybersecurity & AI/ML Enthusiast. Explore projects, interactive CLI, credentials vault, and uplink.",
    type: "website",
    locale: "en_US",
    siteName: "SifatNycto.os",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mehedi Hasan Sifat (SifatNycto) — Portfolio",
    description:
      "Interactive cyber-ops developer portfolio with 3D hero, CLI terminal mode, verified certificates vault, and project case studies.",
    creator: "@SifatNycto",
  },
};

export const viewport: Viewport = {
  themeColor: "#05070A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-void text-ink antialiased">
        {/* Global cyber grid & ultra-subtle scanlines */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-20 cyber-grid-bg opacity-65"
        />
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-20 cyber-scanlines opacity-55"
        />
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,rgba(0,240,255,0.08),transparent_48%),radial-gradient(ellipse_at_bottom_left,rgba(124,58,237,0.07),transparent_48%)]"
        />

        {/* Single lazy-loaded lightweight 3D node sphere */}
        <AmbientCanvasLazy />

        <AppProviders>
          <BootLoader />
          <div className="relative flex min-h-screen flex-col">
            <HudNavbar />
            <main className="flex-1">{children}</main>
            <StatusFooter />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
