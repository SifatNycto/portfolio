export type ProjectCategory =
  | "C++ / Systems"
  | "Web / AI"
  | "Security / Tools";

export interface ProjectItem {
  slug: string;
  title: string;
  codename: string;
  subtitle: string;
  category: ProjectCategory;
  tags: string[];
  status: "SHIPPED" | "ACTIVE" | "PROTOTYPE" | "WIP" | "ARCHIVE";
  featured?: boolean;
  year: string;
  summary: string;
  description: string;
  architecture: string[];
  highlights: string[];
  repoUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  badge?: string;
  version?: string;
  license?: string;
}

export interface TimelineEntry {
  id: string;
  year: string;
  period: string;
  type: "EDUCATION" | "COMPETITION" | "EXPERIENCE" | "COMMUNITY" | "AWARD";
  title: string;
  organization: string;
  location?: string;
  meta?: string;
  description: string;
  details?: string[];
  status?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "CS & Systems" | "AI & Space" | "Security" | "Awards & Leadership";
  credentialId?: string;
  verifyUrl?: string;
  image: string;
  description: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  group: "SOCIAL" | "CP";
  note: string;
}

export const PROFILE = {
  fullName: "Mehedi Hasan Sifat",
  shortName: "SifatNycto",
  cpHandle: "nycto_199",
  role: "CSE Student & Competitive Programmer",
  tagline:
    "Competitive Programmer • Algorithmic Problem Solver • C++ & Python Developer • Cybersecurity & AI/ML Enthusiast",
  githubBio: "Life is like a GitHub repository. No change, without commit.",
  summary:
    "BSc in Computer Science and Engineering (CSE) student at the Canadian University of Bangladesh (2025–Present). I build software tools, terminal games, AI assistants, and full-stack web apps while competing in algorithmic programming contests and exploring cybersecurity and incident response.",
  location: "Dhaka, Bangladesh",
  coords: "23.8103° N, 90.4125° E",
  email: "sftmhd@gmail.com",
  whatsapp: "+8801325847312",
  whatsappDigits: "8801325847312",
  cvPath: "/cv/Mehedi_Hasan_Sifat_Resume.pdf",
  profileImage: "/images/profile.jpg",
  availability: "OPEN TO INTERNSHIPS & COLLAB",
  spokenLanguages: [
    { name: "Bengali", level: "Native" },
    { name: "English", level: "Intermediate (B1)" },
    { name: "Spanish", level: "Elementary (A2)" },
  ],
  focusAreas: [
    { id: "CP", label: "Competitive Programming", detail: "STL, algorithms, contest problem solving" },
    { id: "SEC", label: "Cybersecurity", detail: "YARA rules, PKI, incident response basics" },
    { id: "AI", label: "AI / Full-Stack", detail: "Python, local LLMs, React, SQLite" },
    { id: "HW", label: "Embedded Systems", detail: "Arduino Nano, IMU sensors, RF modules" },
  ],
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@SifatNycto",
    url: "https://github.com/SifatNycto",
    group: "SOCIAL",
    note: "Source code, CLI tools, web apps & CP solutions",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/mehedihasan-sifat",
    url: "https://www.linkedin.com/in/mehedihasan-sifat/",
    group: "SOCIAL",
    note: "Education, campus leadership & credentials",
  },
  {
    id: "x",
    label: "X (Twitter)",
    handle: "@SifatNycto",
    url: "https://x.com/SifatNycto",
    group: "SOCIAL",
    note: "Dev updates, contests & learning notes",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "sifat.nycto",
    url: "https://www.facebook.com/sifat.nycto",
    group: "SOCIAL",
    note: "Community & campus events",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@sifat.nycto",
    url: "https://www.instagram.com/sifat.nycto/",
    group: "SOCIAL",
    note: "Snapshots & event logs",
  },
  {
    id: "codeforces",
    label: "Codeforces",
    handle: "nycto_199",
    url: "https://codeforces.com/profile/nycto_199",
    group: "CP",
    note: "Rated algorithmic rounds & upsolving",
  },
  {
    id: "codechef",
    label: "CodeChef",
    handle: "nycto_199",
    url: "https://www.codechef.com/users/nycto_199",
    group: "CP",
    note: "Competitive programming contests",
  },
  {
    id: "hackerrank",
    label: "HackerRank",
    handle: "nycto_199",
    url: "https://www.hackerrank.com/profile/nycto_199",
    group: "CP",
    note: "Problem solving & language practice",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    handle: "nycto_199",
    url: "https://leetcode.com/u/nycto_199",
    group: "CP",
    note: "DSA patterns, graphs, DP & greedy",
  },
  {
    id: "atcoder",
    label: "AtCoder",
    handle: "nycto_199",
    url: "https://atcoder.jp/users/nycto_199",
    group: "CP",
    note: "Japanese algorithmic contests (ABC)",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "algodna",
    title: "ALGO DNA",
    codename: "OP-01 // CS50X",
    subtitle: "CS50x Final Project — Competitive Programming Tracker",
    category: "Web / AI",
    tags: ["Python", "HTML", "CSS", "SQLite"],
    status: "SHIPPED",
    featured: true,
    year: "2026",
    badge: "Harvard CS50x",
    summary:
      "Web-based personal competitive programming problem-solving tracker built as the Harvard CS50x Final Project.",
    description:
      "ALGO DNA turns daily competitive programming practice into a structured personal ledger. Backed by a local SQLite database (`algodna.db`), it lets problem solvers log solved problems, review patterns across topics, and keep track of their algorithmic progress with a clean, distraction-free web interface.",
    architecture: [
      "Python backend routing requests and handling database persistence cleanly",
      "Relational SQLite schema (`algodna.db`) storing solved problem entries and metadata",
      "Responsive HTML/CSS frontend tailored for fast logging during contest upsolving",
      "Deployed publicly on Vercel with a recorded walkthrough video for CS50x submission",
    ],
    highlights: [
      "Completed and accepted as the capstone Final Project for Harvard CS50x (November 2026)",
      "Live deployment accessible online alongside full source code and demo video",
      "Zero bloat: focuses strictly on fast tracking and algorithmic consistency",
    ],
    repoUrl: "https://github.com/SifatNycto/algodna",
    liveUrl: "https://algodna.vercel.app/",
    videoUrl: "https://youtu.be/UXdP4L0CPZw",
  },
  {
    slug: "orbitforge",
    title: "ORBITFORGE",
    codename: "OP-02 // NASA-26",
    subtitle: "Space Mission Design Simulator",
    category: "Web / AI",
    tags: ["JavaScript", "React", "Vite", "CSS", "HTML"],
    status: "SHIPPED",
    featured: true,
    year: "2026",
    badge: "NASA Space Apps 2026",
    summary:
      'Interactive, browser-based Space Mission Design Simulator developed for the NASA Space Apps Challenge 2026 ("Design. Engineer. Simulate. Explore.").',
    description:
      "Built for the 2026 NASA Space Apps Challenge Dhaka Local Event, ORBITFORGE brings mission concepting into the browser. Users can configure, engineer, and simulate space mission concepts interactively without installing desktop CAD or orbital toolkits.",
    architecture: [
      "Component-driven React application bundled with Vite for instant state feedback",
      "Interactive mission design controls built with modular JavaScript logic",
      "Browser-native rendering and responsive dark aerospace interface styled in CSS",
      "Deployed directly to Vercel for live judging and public exploration",
    ],
    highlights: [
      "Submitted for NASA Space Apps Challenge 2026 (November 14–15, 2026)",
      "Earned Galactic Problem Solver participation recognition from NASA Space Apps",
      "Runs entirely in-browser with no backend setup required",
    ],
    repoUrl: "https://github.com/SifatNycto/orbitforge",
    liveUrl: "https://orbitforge-sage.vercel.app/",
  },
  {
    slug: "hashql",
    title: "HashQL",
    codename: "OP-03 // DBMS-CPP",
    subtitle: "Lightweight CSV-Based DBMS Engine",
    category: "Security / Tools",
    tags: ["C++", "File I/O", "Parsing", "Vectors", "CLI"],
    status: "PROTOTYPE",
    featured: true,
    year: "2026",
    badge: "Systems / CLI",
    summary:
      "Lightweight CSV-based Database Management System (DBMS) prototype with a custom SQL-inspired CLI syntax for creating databases, storing, viewing, searching, and updating records.",
    description:
      "HashQL explores how database engines parse commands and persist structured data without external libraries. Built from scratch in C++, it implements a custom SQL-like command parser over CSV storage using standard file streams and STL vectors.",
    architecture: [
      "Command-line REPL reading and tokenizing custom SQL-inspired instructions",
      "File I/O storage layer mapping tables and records directly onto CSV files",
      "In-memory STL vector buffers enabling quick search, display, and record updates",
      "Modular C++ design separating parsing logic from disk operations",
    ],
    highlights: [
      "Zero external database dependencies — pure C++ standard library",
      "Supports creating databases, inserting, viewing, searching, and updating records",
      "Practical exploration of DBMS internals, string parsing, and file handling",
    ],
    repoUrl: "https://github.com/SifatNycto/HashQL",
  },
  {
    slug: "xandercross",
    title: "XanderCross",
    codename: "OP-04 // GAMEHUB",
    subtitle: "Terminal GameHub — OOP Mini-Game Suite",
    category: "C++ / Systems",
    tags: ["C++", "OOP", "Polymorphism", "CLI", "Raylib"],
    status: "SHIPPED",
    featured: true,
    year: "2026",
    version: "v1.0.0",
    license: "MIT",
    badge: "8 GitHub Stars",
    summary:
      "Terminal-based mini game hub featuring clean OOP architecture, input validation, and interactive gameplay (including Number Guessing and Rock-Paper-Scissors with colored terminal output).",
    description:
      "XanderCross packages multiple classic terminal games behind a unified, polymorphic menu system. Engineered as a clean C++ OOP showcase, it emphasizes runtime polymorphism, robust input validation so bad keystrokes never break gameplay, and readable ANSI-colored console output.",
    architecture: [
      "Base game interface driving runtime polymorphism across individual mini-games",
      "Defensive input validation layer protecting game loops from invalid entries",
      "ANSI-styled colored terminal output for crisp readability in CLI environments",
      "Tagged open-source v1.0.0 release distributed under the MIT License",
    ],
    highlights: [
      "Released as v1.0.0 under the MIT License",
      "Received 8 GitHub stars (noted on resume) demonstrating community recognition",
      "Includes interactive Number Guessing and Rock-Paper-Scissors modules",
    ],
    repoUrl: "https://github.com/SifatNycto/XanderCross",
  },
  {
    slug: "jarvis",
    title: "JARVIS",
    codename: "OP-05 // VOICE-AI",
    subtitle: "Modular AI Voice Assistant (WIP)",
    category: "Web / AI",
    tags: ["Python", "STT", "TTS", "Local LLMs", "Image Gen"],
    status: "WIP",
    featured: true,
    year: "2026",
    version: "v0.1",
    badge: "AI Assistant",
    summary:
      "Modular AI voice assistant designed to listen, understand, respond, and perform real-time actions using mostly free and local tools. Released as v0.1.",
    description:
      "JARVIS is an extensible Python voice assistant aimed at local-first workflows. Instead of tying everything to expensive proprietary APIs, its architecture combines speech-to-text, text-to-speech, local LLM inference, and image generation modules so capabilities can be swapped or expanded cleanly.",
    architecture: [
      "Speech-to-Text (STT) input pipeline capturing live microphone commands",
      "Extensible plugin/module layout routing intent to real-time actions",
      "Text-to-Speech (TTS) feedback loop for natural voice responses",
      "Optional image generation and local LLM integration using free/local tooling",
    ],
    highlights: [
      "Released initial v0.1 milestone on GitHub",
      "Modular plugin-friendly design prioritizing free and local tools",
      "Ongoing active development experimenting with real-time NLP workflows",
    ],
    repoUrl: "https://github.com/SifatNycto/Jarvis",
  },
  {
    slug: "banking-system",
    title: "Banking System",
    codename: "OP-06 // C-CLI",
    subtitle: "Console Banking Management System in C",
    category: "C++ / Systems",
    tags: ["C", "CLI", "File Handling"],
    status: "ARCHIVE",
    year: "2025",
    summary:
      "Full-featured console banking management system written in C with account creation, deposits, withdrawals, and balance tracking.",
    description:
      "A foundational C systems project covering structured procedural programming, menu-driven CLI flows, and safe account ledger operations inside the terminal.",
    architecture: [
      "Menu-driven C console loop handling account operations",
      "State handling for account creation, deposits, withdrawals, and balance checks",
      "Clean input prompts designed for reliable terminal usage",
    ],
    highlights: [
      "Core C programming practice project listed on GitHub profile and CV",
      "Covers account lifecycle basics: creation, deposit, withdrawal, and balance tracking",
    ],
    repoUrl: "https://github.com/SifatNycto",
  },
  {
    slug: "gesture-controlled-car",
    title: "Gesture Controlled Car",
    codename: "OP-07 // ARDUINO",
    subtitle: "Wireless IMU RC Car (Arduino + RF)",
    category: "C++ / Systems",
    tags: ["C++", "Arduino Nano", "MPU6050", "NRF24L01"],
    status: "SHIPPED",
    year: "2025",
    summary:
      "Wireless gesture-controlled RC car using Arduino Nano, MPU6050 IMU sensor data, and NRF24L01 RF modules for real-time motion detection.",
    description:
      "An embedded hardware-software integration project bridging C++ firmware with physical sensors and wireless radio transceivers. Tilting a handheld transmitter reads orientation via the MPU6050 IMU and dispatches real-time movement commands over NRF24L01 to steer the car.",
    architecture: [
      "MPU6050 6-axis IMU sensor capturing real-time hand-tilt telemetry",
      "NRF24L01 wireless transceiver pair linking controller and vehicle",
      "C++ firmware running on Arduino Nano mapping sensor thresholds to motor drive signals",
    ],
    highlights: [
      "Hands-on embedded systems and hardware-software integration",
      "Demonstrates real-time sensor polling and wireless RF communication",
    ],
    repoUrl: "https://github.com/SifatNycto",
  },
  {
    slug: "cgpa-calculator",
    title: "CGPA Calculator",
    codename: "OP-08 // UTILITY",
    subtitle: "Academic GPA & Performance Utility",
    category: "Security / Tools",
    tags: ["C++", "CLI", "Utility"],
    status: "ARCHIVE",
    year: "2025",
    summary:
      "Academic utility tool for calculating CGPA and tracking semester performance cleanly.",
    description:
      "A lightweight student utility built to automate weighted GPA/CGPA calculations and remove manual spreadsheet errors during semester wrap-ups.",
    architecture: [
      "Credit-weighted GPA computation logic with input checks",
      "Simple CLI interface optimized for fast multi-course entry",
    ],
    highlights: [
      "Listed among notable repositories on the SifatNycto GitHub profile",
      "Practical everyday utility for university coursework tracking",
    ],
    repoUrl: "https://github.com/SifatNycto",
  },
];

export const SKILLS = [
  {
    group: "Languages",
    code: "LANG",
    items: [
      { name: "C++", level: "Primary // Competitive Programming & OOP" },
      { name: "C", level: "Systems & Console Fundamentals" },
      { name: "Python", level: "Web (CS50x), Voice AI & Scripting" },
      { name: "JavaScript", level: "React / Vite & Interactive Web" },
      { name: "SQLite", level: "Relational Storage & Queries" },
      { name: "HTML / CSS", level: "Responsive Modern UI" },
      { name: "Markdown / YAML", level: "Docs & GitHub Workflows" },
    ],
  },
  {
    group: "Core CS & Algorithms",
    code: "CORE",
    items: [
      { name: "Data Structures & Algorithms", level: "Graphs, DP, Greedy, Sorting" },
      { name: "Competitive Programming", level: "Codeforces, LeetCode, CodeChef, AtCoder" },
      { name: "C++ STL", level: "Vectors, Maps, Sets, Iterators" },
      { name: "Object-Oriented Programming", level: "Polymorphism, Encapsulation, Design" },
      { name: "File Handling & DBMS", level: "CSV Parsing, SQLite, Schema Design" },
    ],
  },
  {
    group: "Cybersecurity & Networking",
    code: "SEC",
    items: [
      { name: "YARA Rules", level: "Persistence Detection Workshop (BCS ICT Fest 2026)" },
      { name: "PKI & Cryptography", level: "CA/RA/HSM, RSA, PQC, AES, X.509 (CCA Training)" },
      { name: "Incident Response Basics", level: "Threat Hunting Foundations" },
      { name: "UIVF Identity Concepts", level: "Unified Identity Verification Fabric" },
      { name: "Cisco Networking", level: "Foundational Routing & Network Concepts" },
    ],
  },
  {
    group: "Tools, Hardware & CI/CD",
    code: "OPS",
    items: [
      { name: "Git & GitHub", level: "Branching, Releases, MIT OSS" },
      { name: "GitHub Actions", level: "Workflow Automation Basics" },
      { name: "Linux / Bash / PowerShell", level: "CLI Workflows & Windows Terminal" },
      { name: "VS Code", level: "Primary Development Environment" },
      { name: "Arduino", level: "Nano, MPU6050 IMU, NRF24L01 RF" },
      { name: "Canva", level: "Graphics & Event Materials" },
    ],
  },
] as const;

export const TIMELINE: TimelineEntry[] = [
  {
    id: "harvard-cs50x",
    year: "2026",
    period: "Nov 2026",
    type: "COMPETITION",
    title: "Harvard CS50x — Verified Completion",
    organization: "HarvardX / edX",
    location: "Cambridge, MA (Online)",
    meta: "10 Problem Sets + Final Project (ALGO DNA)",
    description:
      "Completed CS50x: Introduction to Computer Science, including ten problem sets and the ALGO DNA web-based competitive programming tracker final project.",
    details: [
      "Verified HarvardX / edX Certificate ID: ae324f447e6a45058d589e756dccf107 (Issued Nov 30, 2026)",
      "CS50 Certificate URL: cs50.harvard.edu/certificates/7b3fb070-ee18-4acf-9a59-41b7d6724c9b",
    ],
    status: "VERIFIED",
  },
  {
    id: "nasa-space-apps-2026",
    year: "2026",
    period: "Nov 14–15, 2026",
    type: "COMPETITION",
    title: "NASA Space Apps Challenge 2026",
    organization: "Dhaka Local Event",
    location: "Dhaka, Bangladesh",
    meta: "Galactic Problem Solver // Project: ORBITFORGE",
    description:
      "Participated and submitted ORBITFORGE, an interactive browser-based Space Mission Design Simulator built with React and Vite.",
    status: "SUBMITTED",
  },
  {
    id: "icpc-dhaka-2026",
    year: "2026",
    period: "2026",
    type: "COMPETITION",
    title: "ICPC Asia Dhaka Regional 2026",
    organization: "Canadian University of Bangladesh",
    location: "Dhaka, Bangladesh",
    meta: "Team: Obelisk_Source // Online Preliminary",
    description:
      "Represented Canadian University of Bangladesh in the online preliminary round of the ICPC Asia Dhaka Regional 2026 with team Obelisk_Source.",
    status: "PARTICIPANT",
  },
  {
    id: "bcs-ict-fest-2026",
    year: "2026",
    period: "2026",
    type: "COMMUNITY",
    title: "BCS ICT Fest 2026 — Security Workshops",
    organization: "BCS ICT Fest",
    location: "Dhaka, Bangladesh",
    meta: "YARA Rules & UIVF",
    description:
      "Completed hands-on workshops on Writing YARA Rules to Detect Persistence and Unified Identity Verification Fabric (UIVF).",
    status: "COMPLETED",
  },
  {
    id: "map-maritime-2026",
    year: "2026",
    period: "2026",
    type: "AWARD",
    title: "2nd Position — “Map Maritime” Excellence Award 2026",
    organization: "Dept. of Shipping & Maritime Science, CUB",
    location: "Dhaka, Bangladesh",
    meta: "World Maritime Day 2026 // Runner-Up",
    description:
      "Awarded 2nd Position (Runner-Up) in the “Map Maritime” Excellence Award 2026 hosted by the Department of Shipping and Maritime Science at Canadian University of Bangladesh.",
    status: "2ND PLACE",
  },
  {
    id: "cub-vp-2026",
    year: "2026",
    period: "Jul 2026 – Present",
    type: "EXPERIENCE",
    title: "Vice President & Programming Instructor",
    organization: "CUB Computer Society / Computer Programming Club",
    location: "Dhaka, Bangladesh",
    description:
      "Serving as Vice President of the CUB Computer Programming Club and competitive programming instructor—leading event organizing, teamwork, and peer problem-solving sessions.",
    status: "ACTIVE",
  },
  {
    id: "pki-training-2026",
    year: "2026",
    period: "Jun 19–20, 2026",
    type: "COMMUNITY",
    title: "Public Key Infrastructure (PKI) Training Program",
    organization: "Office of the CCA, ICT Division",
    location: "Dhaka, Bangladesh",
    meta: "CA/RA/HSM • RSA/PQC/AES • X.509",
    description:
      "Completed two-day comprehensive training program on PKI Architecture, Cryptography, Certificate Lifecycle (CSR, Key Ceremony, CRL), and Standards (CP/CPS, X.509, RFCs).",
    status: "CERTIFIED",
  },
  {
    id: "cub-bsc",
    year: "2025",
    period: "Jul 2025 – Present",
    type: "EDUCATION",
    title: "BSc in Computer Science & Engineering (CSE)",
    organization: "Canadian University of Bangladesh",
    location: "Dhaka, Bangladesh",
    meta: "Ongoing Undergraduate",
    description:
      "Core focus on Data Structures & Algorithms, OOP, Competitive Programming, and Software Engineering. Active member of CUB Computer Programming Club & CUB Computer Society; pursuing the Microsoft Student Ambassadors Community Skiller path.",
    status: "ONGOING",
  },
  {
    id: "idea-ta-2025",
    year: "2025",
    period: "Apr 2025 – Jun 2025",
    type: "EXPERIENCE",
    title: "Teaching Assistant (Part-time)",
    organization: "Idea Coaching Center",
    location: "Dhaka, Bangladesh",
    description:
      "Assisted students with homework, assignments, and conceptual clarification across multiple subjects while crafting tailored lesson plans.",
    status: "COMPLETED",
  },
  {
    id: "dic-hsc",
    year: "2024",
    period: "Feb 2023 – Jun 2024",
    type: "EDUCATION",
    title: "HSC — Science (GPA 5.00 / 5.00)",
    organization: "Dhaka Imperial College",
    location: "Dhaka, Bangladesh",
    meta: "VP, Imperial Science Club (ISC) • 4th Place Science Olympiad 2024",
    description:
      "Graduated with a perfect 5.00 GPA in Science. Served as Vice President of the Imperial Science Club (ISC) and placed 4th in the Internal Science Project Display & Olympiad 2024.",
    status: "GPA 5.00",
  },
  {
    id: "kghs-ssc",
    year: "2022",
    period: "Jan 2017 – Aug 2022",
    type: "EDUCATION",
    title: "SSC — Science (GPA 4.94 / 5.00)",
    organization: "Khilgaon Govt. High School",
    location: "Dhaka, Bangladesh",
    description:
      "Completed Secondary School Certificate in Science with GPA 4.94 out of 5.00.",
    status: "GPA 4.94",
  },
  {
    id: "sba-pec",
    year: "2016",
    period: "Jan 2013 – Dec 2016",
    type: "EDUCATION",
    title: "Primary Education (GPA 5.00 / 5.00)",
    organization: "Shahid Babul Academy",
    location: "Dhaka, Bangladesh",
    description: "Completed Primary Education (Class 2 to Class 5) with GPA 5.00 / 5.00.",
    status: "GPA 5.00",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cs50x-verified",
    title: "CS50x: Introduction to Computer Science (Verified)",
    issuer: "HarvardX / edX",
    date: "November 30, 2026",
    category: "CS & Systems",
    credentialId: "ae324f447e6a45058d589e756dccf107",
    image: "/certificates/cs50x-harvardx-verified.jpg",
    description:
      "Official HarvardX / edX Verified Certificate for completing CS50x with a passing grade, signed by Prof. David J. Malan.",
  },
  {
    id: "cs50x-free",
    title: "CS50 Certificate — Harvard CS50x",
    issuer: "Harvard University (CS50)",
    date: "2026",
    category: "CS & Systems",
    credentialId: "7b3fb070-ee18-4acf-9a59-41b7d6724c9b",
    verifyUrl:
      "https://cs50.harvard.edu/certificates/7b3fb070-ee18-4acf-9a59-41b7d6724c9b",
    image: "/certificates/cs50x-free-certificate.jpg",
    description:
      "Awarded from Cambridge, Massachusetts upon completing ten problem sets and the ALGO DNA final project.",
  },
  {
    id: "nasa-space-apps",
    title: "Galactic Problem Solver — NASA Space Apps 2026",
    issuer: "NASA Space Apps Challenge",
    date: "November 14–15, 2026",
    category: "AI & Space",
    image: "/certificates/nasa-space-apps-2026.jpg",
    description:
      "Recognized for participation and project submission (ORBITFORGE) addressing Earth and space challenges.",
  },
  {
    id: "pki-training",
    title: "Public Key Infrastructure (PKI) Training",
    issuer: "Office of the CCA, ICT Division",
    date: "June 19–20, 2026",
    category: "Security",
    image: "/certificates/pki-training-cca-2026.jpg",
    description:
      "Two-day comprehensive training covering PKI Architecture (CA/RA/HSM), Cryptography (RSA/PQC/AES), Certificate Lifecycle (CSR/Key Ceremony/CRL), and X.509/RFC standards.",
  },
  {
    id: "sololearn-cpp",
    title: "Introduction to C++",
    issuer: "Sololearn",
    date: "March 26, 2026",
    category: "CS & Systems",
    credentialId: "CC-J7BWQIVJ",
    image: "/certificates/sololearn-cpp-2026.jpg",
    description:
      "Course certificate demonstrating theoretical and practical understanding of C++ programming fundamentals.",
  },
  {
    id: "map-maritime",
    title: "“Map Maritime” Excellence Award 2026 — 2nd Position",
    issuer: "Canadian University of Bangladesh",
    date: "2026",
    category: "Awards & Leadership",
    image: "/certificates/map-maritime-2nd-2026.jpg",
    description:
      "Certificate of Achievement for securing 2nd Position on the occasion of World Maritime Day 2026, Dept. of Shipping and Maritime Science.",
  },
  {
    id: "intellectium-best-ca",
    title: "The Best Campus Ambassador Award",
    issuer: "Intellectium / UN Partner Portal",
    date: "January 25, 2023",
    category: "Awards & Leadership",
    image: "/certificates/intellectium-best-ca-2023.jpg",
    description:
      "Awarded for leadership and outreach effort as Campus Ambassador for Mastering Artificial Intelligence: Hands-On Workshop & Competition.",
  },
  {
    id: "intellectium-ai",
    title: "Mastering Artificial Intelligence — Hands-On Workshop",
    issuer: "Intellectium / UN Partner Portal",
    date: "January 2023",
    category: "AI & Space",
    image: "/certificates/intellectium-ai-workshop-2023.jpg",
    description:
      "Certificate of Appreciation for exceptional participation in the practical AI applications workshop and competition.",
  },
  {
    id: "tesla-lab-ca",
    title: "Campus Ambassador — Science Master 2.0",
    issuer: "Tesla Lab",
    date: "Dhaka Imperial College",
    category: "Awards & Leadership",
    image: "/certificates/tesla-lab-science-master-ca.jpg",
    description:
      "Certificate of Achievement for contributing as a Campus Ambassador representing Dhaka Imperial College in Science Master 2.0.",
  },
];

export const HERO_METRICS = [
  {
    label: "FEATURED_REPOS",
    value: "08",
    sub: "C++ • Python • React • Arduino",
    href: "/projects",
  },
  {
    label: "CERTIFICATES",
    value: "09",
    sub: "Verified vault inside /achievements",
    href: "/achievements#vault",
  },
  {
    label: "CP_HANDLE",
    value: "nycto_199",
    sub: "CF • CC • HR • LC • AC",
    href: "/contact#cp",
  },
  {
    label: "LIVE_DEMOS",
    value: "02",
    sub: "ALGO DNA • ORBITFORGE",
    href: "/projects",
  },
] as const;
