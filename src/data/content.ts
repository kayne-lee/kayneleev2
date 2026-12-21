/**
 * All site content as plain data. Kept out of the components so the page
 * shell stays about layout and motion, and copy edits never touch JSX.
 *
 * This file must stay importable from plain Node: the MCP server in /api reads
 * it too. So no `@/` aliases and no asset imports here. Images are referenced
 * by their key in src/assets/images.ts and attached in ./portfolio.ts.
 */
export const identity = {
  name: "Kayne Lee",
  /** The hero's main line. */
  headline: "Computer Engineering @ Queen's University (Grad: June 2027)",
  /** The hero's second line. */
  previously: "Prev SWE @ Microsoft & IBM",
  links: [
    {
      label: "kayne.lee2@outlook.com",
      short: "Email",
      displayName: "Email",
      prefix: "mailto:",
      handle: "kayne.lee2@outlook.com",
      href: "mailto:kayne.lee2@outlook.com",
    },
    {
      label: "linkedin.com/in/kaynelee",
      short: "LinkedIn",
      displayName: "LinkedIn",
      prefix: "linkedin.com/in/",
      handle: "kaynelee",
      href: "https://www.linkedin.com/in/kaynelee",
    },
    {
      label: "x.com/kayne_lee2",
      short: "X",
      displayName: "X (Twitter)",
      prefix: "x.com/",
      handle: "kayne_lee2",
      href: "https://x.com/kayne_lee2",
    },
    {
      label: "github.com/kayne-lee",
      short: "GitHub",
      displayName: "GitHub",
      prefix: "github.com/",
      handle: "kayne-lee",
      href: "https://github.com/kayne-lee",
    },
    {
      label: "kaynelee.substack.com",
      short: "Substack",
      displayName: "Substack",
      prefix: "",
      handle: "kaynelee.substack.com",
      href: "https://kaynelee.substack.com/",
    },
    {
      label: "open.spotify.com/user/kaynelee9621",
      short: "Spotify",
      displayName: "Spotify",
      prefix: "spotify.com/user/",
      handle: "kaynelee9621",
      href: "https://open.spotify.com/user/kaynelee9621",
    },
  ],
} as const;

export type Job = {
  id: number;
  title: string;
  company: string;
  period: string;
  /** Shown on the tile timeline strip. */
  shortPeriod: string;
  location?: string;
  /** Prose form. Use this or `bullets`, not both. */
  description?: string;
  /** Resume form, one achievement per line. */
  bullets?: string[];
  /** Key into IMAGES in src/assets/images.ts. */
  image: string;
  current?: boolean;
};

export const experience: Job[] = [
  {
    id: 1,
    title: "Software Engineer Intern",
    company: "Microsoft",
    period: "May 2026 to August 2026",
    shortPeriod: "2026",
    location: "Redmond, Washington",
    bullets: [
      "Built a C# and Python benchmarking harness in Azure ML evaluating PermutationSHAP, TreeSHAP, and MC-Oracle explainers on payment risk models for accuracy, stability, and production latency.",
      "Shipped an incident response agent with tool calling over Kusto telemetry that triages flagged payment decisions, detects model drift and false positive spikes, and routes reviewer-ready summaries, cutting reviewer triage time 84% across 500 incidents.",
      "Authored SCOPE jobs on COSMOS distributed compute, building datasets across 24M+ payment predictions.",
      "Scoped agent tool calls to each user's own data access, enforcing per-user authorization across tenants.",
      "Cut false positives 17% with stacked LightGBM ensembles; sampling cut explainer compute 62%.",
    ],
    image: "ms",
  },
  {
    id: 2,
    title: "Software Engineer Intern",
    company: "IBM",
    period: "September 2025 to April 2026",
    shortPeriod: "2025",
    description:
      "Engineered an enterprise agentic AI platform in Markham, ON using LangGraph, hybrid retrieval, and protocol-based tool routing to support 5,000+ internal users. Enabled the A2A protocol between specialized agents, allowing them to share context, delegate tasks, and coordinate multi-step workflows across enterprise systems. Built failure-mode detection, safe fallback routing, and latency tests for distributed agent workflows, reducing critical errors by 23% while improving reliability.",
    image: "ibm",
  },
  {
    id: 3,
    title: "Founding Engineer",
    company: "AdvisorScore",
    period: "March 2025 to December 2025",
    shortPeriod: "2025",
    description:
      "Built a Qdrant-powered semantic retrieval layer to normalize and match messy holding names to canonical entities, improving downstream scoring accuracy for a financial commerce product. Developed risk and benchmark comparison logic that transforms raw data into decision-ready scores and insights. Automated AWS Lambda ingestion and scoring pipelines, cutting manual work by 60% while improving throughput.",
    image: "as",
  },
  {
    id: 4,
    title: "Software Engineer Intern",
    company: "SafetyPower",
    period: "May 2025 to August 2025",
    shortPeriod: "2025",
    description:
      "Reduced project tracking time by half by launching a Django MVC system that supported more than one hundred and fifty active projects through Dockerized Linux deployments, creating a reliable and scalable foundation for operations. I also rolled out an internal LLM and RAG portal to over two hundred employees with curated indexing and access controls, which made finding the right information much faster and led to a major improvement in team decision making. This helped shorten knowledge lookup time by seventy percent and created smoother collaboration across different groups.",
    image: "sp",
  },
  {
    id: 5,
    title: "Software Engineer Intern",
    company: "STraffic America",
    period: "May 2024 to August 2024",
    shortPeriod: "2024",
    description:
      "Achieved a detection accuracy of ninety seven percent on over three hundred thousand images by training and calibrating YOLOv10X across San Francisco and Washington, D.C. camera feeds, enabling a ten million dollar revenue recovery pipeline. Iteration speed was accelerated through the orchestration of a complete vision ETL process covering ingestion, cleaning, normalization, annotation, and augmentation, which resulted in fully automated retraining workflows and faster model improvement cycles.",
    image: "st",
  },
];

export const education = {
  degree: "BASc Computer Engineering",
  school: "Queen's University",
  start: "September 2022",
  end: "June 2027",
  startYear: 2022,
  endYear: 2027,
  coursework: [
    "Data Structures & Algorithms",
    "Computer Architecture",
    "Operating Systems",
    "Object-Oriented Programming",
    "Software Development",
    "Database Systems",
    "Computer Networks",
  ],
  honors: [
    "Queen's University Excellence Scholarship",
    "OKBA Excellence Scholarship",
    "Pitch Competition Winner, QTMA McKinsey Pitch Competition",
  ],
};

export type Project = {
  id: number;
  title: string;
  /** Tile-length name, the full title is too long for a 1x1 tile. */
  short: string;
  description: string;
  tech: string[];
  link: string;
  /** Live deployment, without the protocol, when the project is hosted. */
  live?: string;
  /** Key into IMAGES in src/assets/images.ts. Featured projects need one. */
  image?: string;
  /**
   * Featured projects get the full card with a screenshot. The rest show up
   * in a compact "More projects" list under them, using `summary`.
   */
  featured?: boolean;
  /** One line for the compact list. Needed when the project isn't featured. */
  summary?: string;
};

export const projects: Project[] = [
  {
    id: 15,
    title: "Ora: Every AI Coding Agent Limit in One Ring",
    short: "Ora",
    description:
      "A native macOS menu bar app that shows how much is left of your Claude Code, Codex, Antigravity, Grok, and OpenCode limits in one ring. The ring follows each service's account with the most left, so draining several logins in turn keeps it calm, and turns amber at 20% left and red at 5%. Click it for each account's 5-hour, weekly, and monthly windows with reset times, plus a pace forecast of roughly when a window runs out, and get a notification at 20% and 5% left. It reuses each CLI's saved login, with no API key or separate account, and is read-only: it reads usage numbers, never prompt content, and never writes to the agent folders. SwiftUI, 105 tests, MIT licensed, with a signed DMG release and a live landing page.",
    tech: ["Swift", "SwiftUI", "macOS", "Swift Testing", "GitHub Actions"],
    link: "github.com/kayne-lee/ora",
    live: "ora-mac.vercel.app",
    image: "ora",
    featured: true,
  },
  {
    id: 6,
    title: "Offbeat: Local-First WHOOP 5.0 / MG Companion",
    short: "Offbeat",
    description:
      "A local-first companion that lets you keep using your WHOOP 5.0 / MG strap after the membership ends. No account, no subscription, no cloud. Syncs directly over Bluetooth (CoreBluetooth via bleak) into a local SQLite database, persisting each chunk before acknowledging it so interrupted syncs never lose data. Computes sleep, HRV, resting HR, recovery, strain, VO₂ max, Offbeat Age, physiological stress, and OLS habit-impact regressions on-device, with a personal IRLS recovery model calibrated against imported WHOOP exports and rolling 28-day MAD anomaly detection. Ships a pure-Python 3×MLP + 4-state HMM sleep-stage classifier trained on PhysioNet polysomnography (68.7% accuracy, κ = 0.477, Macro-F1 = 0.617 in 31-subject LOSO CV), a local React + TypeScript dashboard, a native SwiftUI macOS menu bar app, an MCP server for AI agents, and optional on-device Hugging Face summaries. Published to PyPI (offbeat) and npm (getoffbeat), with a live browser demo at getoffbeat.vercel.app.",
    tech: [
      "Python",
      "Bluetooth LE (bleak)",
      "SQLite",
      "React",
      "TypeScript",
      "Vite",
      "MCP",
      "Hugging Face",
      "PyTorch",
      "scikit-learn",
      "uv",
    ],
    link: "github.com/kayne-lee/offbeat",
    live: "getoffbeat.vercel.app",
    image: "offbeat",
    featured: true,
  },
  {
    id: 9,
    title: "Duet: A Coding Agent That Edits Alongside You",
    short: "Duet",
    description:
      "A coding agent that joins your editor as a Yjs peer, so you can keep typing while it works. A model takes seconds to write a patch, and by the time it lands the file has changed. Duet anchors every line with a CRDT relative position before calling the model, then rebases each search-and-replace edit onto the live document, accepting only an unambiguous match. Any edit that would touch text you changed in the meantime is dropped and reported instead of overwriting you, and undo is scoped per actor, so Ctrl-Z never rolls back the agent's work or yours. The rule that nothing you type is lost is enforced by a conflict-replay suite and 200 seeded fuzz interleavings. v0.2 adds real file editing with a request box, per-hunk receipts with retry for dropped edits, a disk guard so it never overwrites changes it did not make, and an OpenCode backend by default alongside Claude and Ollama. Includes a live in-browser demo of the rebase.",
    tech: ["TypeScript", "Yjs", "CRDT", "CodeMirror", "WebSockets", "OpenCode", "Claude API", "Ollama", "Vitest"],
    link: "github.com/kayne-lee/duet",
    live: "duet-nine-mu.vercel.app",
    image: "duet",
    featured: true,
  },
  {
    id: 11,
    title: "Huddle: Multiplayer Workspace for Agent Tasks",
    short: "Huddle",
    description:
      "A multiplayer workspace for agent tasks: someone on the team assigns a task, an agent runs it, everyone watches the run stream live, steers it mid-run, and edits and approves the draft together. Built on Next.js App Router, tRPC v11, Drizzle + Postgres, NextAuth v5 and Tailwind, with runs going through OpenCode so they use whichever provider the CLI is signed in to. Supports orgs and roles, private tasks, autosaving shared drafts with conflict detection, a visible approval signature showing who approved which draft version, retries without duplicate tasks, and org memory from recently approved work.",
    tech: ["Next.js", "tRPC", "Drizzle", "Postgres", "NextAuth", "Tailwind CSS", "OpenCode", "TypeScript"],
    link: "github.com/kayne-lee/huddle",
    live: "site-chi-mocha-49.vercel.app",
    image: "huddle",
    featured: true,
  },
  {
    id: 21,
    title: "Kayne's Factory: Sandboxed Local Agent Swarms on Apple Silicon",
    short: "Factory",
    description:
      "A local-first command center for multi-agent research, ideation and coding swarms that runs entirely on Ollama, so there are no API costs. A session starts with a short set of clarifying questions, then the Orchestrator spawns parallel subagents, waits on them, merges their branches, reads what they wrote and loops across waves on its own. Every subagent runs in its own git worktree inside a macOS Seatbelt jail that blocks reads of your home folder and writes to .git/hooks and .git/config, so a worker can't plant code that runs on your next commit. The web UI binds only to localhost with Host allowlisting, Origin and CSRF token checks and a strict CSP, sessions push only to your own private repo and refuse to push to the public one, and a pre-commit hook blocks secrets. Light mode runs a 9B model at low priority so the laptop stays usable, and Overnight mode runs a 30B model with sleep blocked. MIT licensed, with CI, UI, security and sandbox test suites and a live landing page.",
    tech: ["Python", "FastAPI", "Ollama", "macOS Seatbelt", "Git worktrees", "WebSockets", "uv", "GitHub Actions"],
    link: "github.com/kayne-lee/kaynes-factory",
    live: "kaynes-factory.vercel.app",
    image: "factory",
    featured: true,
  },
  {
    id: 7,
    title: "Year in Notes: A Wrapped-Style Recap for Obsidian",
    short: "Year in Notes",
    description:
      "An Obsidian community plugin that turns your year of notes into playful, shareable cards: words written, your longest daily-note streak, the hour you write most, your top notes and tags, a few gentle roasts, and a note personality. It reads Obsidian's own vault index and runs entirely on your machine, with no network requests and no analytics. Exported images hide note titles by default, folders like Journal/ can be excluded from every stat, and the streak follows whatever date format your Daily Notes or Periodic Notes settings use. Cards export as PNGs or a single summary collage, and work on desktop and mobile.",
    tech: ["TypeScript", "Obsidian API", "esbuild", "html-to-image", "Vitest", "Playwright"],
    link: "github.com/kayne-lee/year-in-notes",
    image: "yin",
    featured: true,
  },
  {
    id: 5,
    title: "Creator Circle: Turn Your Circle Into Brand Deals",
    short: "Creator Circle",
    description:
      "A creators-only platform that finds the local brands already paying UGC creators and the shortest path to each one. Built as a hackathon project and running live at creatorcircle.space. It maps 2,000+ independent food spots in Kingston and Toronto from OpenStreetMap, checks Instagram collabs, TikToks and paid-partnership flags to see who already works with creators, then crosses that with your TikTok followers to surface warm intros. Seven agents built on the OpenCode SDK write the brand plan, research each brand, rank intros, pick your best clips for a tailored portfolio and draft the pitch, and every pitch carries a tracked link so you know when a brand opened it. Intro ranking uses a rubric with three-pass majority consensus, and a multi-run eval suite measured it against the old ranker: Kendall's tau went from 0.78 to 0.85 and top-3 agreement from 50% to 100%. Ships as a Bun Docker image with a persistent SQLite volume behind a Cloudflare Tunnel.",
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "tRPC",
      "TanStack Query",
      "NextAuth",
      "Prisma",
      "SQLite",
      "Tailwind CSS",
      "Bun",
      "OpenCode SDK",
      "Playwright",
      "Docker",
      "Cloudflare Tunnel",
    ],
    link: "github.com/kayne-lee/creator-circle",
    live: "creatorcircle.space",
    image: "cc",
    featured: true,
  },
  {
    id: 8,
    title: "Proviso: Transactions for AI Agent Writes",
    short: "Proviso",
    description: "In progress. Holds every write an AI agent makes to Postgres, Stripe, email and SaaS APIs as one reviewable changeset, then commits or discards it as a unit.",
    summary: "In progress. Holds every write an AI agent makes to Postgres, Stripe, email and SaaS APIs as one reviewable changeset, then commits or discards it as a unit.",
    tech: ["TypeScript", "Postgres", "Neon", "MCP", "OpenAPI"],
    link: "github.com/kayne-lee/proviso",
    live: "useproviso.dev",
  },
  {
    id: 10,
    title: "Toolsmith: Self-Optimizing MCP Tool Surfaces",
    short: "Toolsmith",
    description: "A proxy that rewrites any MCP server's tool descriptions and schemas from usage data, and scores each change on a held-out task set.",
    summary: "A proxy that rewrites any MCP server's tool descriptions and schemas from usage data, and scores each change on a held-out task set.",
    tech: ["Python", "MCP", "Claude API"],
    link: "github.com/kayne-lee/toolsmith",
  },
  {
    id: 16,
    title: "SkillForge: Measured-Uplift Registry for Agent Skills",
    short: "SkillForge",
    description: "A registry for agent skills where every skill ships with a measured uplift number. Runs paired A/B evaluations against a fixed task suite, reports confidence intervals across models and harnesses, and uses Monte Carlo Shapley estimation to attribute credit inside skill bundles — including where a skill makes an agent worse.",
    summary: "A registry for agent skills that measures real uplift with paired A/B evals, confidence intervals and Shapley attribution.",
    tech: ["Python", "Postgres", "Redis", "Docker"],
    link: "github.com/kayne-lee/skillForge",
  },
  {
    id: 17,
    title: "Recall: Memory for LLM Agents",
    short: "Recall",
    description: "A memory system for LLM agents: episodic and semantic stores with consolidation, contradiction resolution, decay-based forgetting, and a benchmark that measures whether any of it beats stuffing full history into context.",
    summary: "Episodic and semantic memory for LLM agents with contradiction resolution, decay-based forgetting and a recall/cost benchmark.",
    tech: ["Python", "SQLite", "sqlite-vec", "sentence-transformers", "Anthropic API"],
    link: "github.com/kayne-lee/recall",
  },
  {
    id: 18,
    title: "Coldreach: Reviewed Cold Email for Job Search",
    short: "Coldreach",
    description: "A student job-search cold email tool: finds recruiters and founders, drafts short personal emails, shows every recipient and draft, and only sends after you confirm — with follow-ups, dedupe logging and CSV/.eml export.",
    summary: "Finds recruiters and founders, drafts short personal cold emails, and makes you review every recipient and message before sending.",
    tech: ["Python", "Hunter API", "SMTP", "uv"],
    link: "github.com/kayne-lee/coldreach",
  },
  {
    id: 19,
    title: "Walkforward: Leakage-Resistant Backtesting Engine",
    short: "Walkforward",
    description: "An event-driven backtesting engine where strategies structurally cannot see future bars, with purged K-fold cross-validation and embargo, realistic costs, and honest out-of-sample reporting.",
    summary: "An event-driven backtesting engine with purged K-fold validation, embargo and realistic execution costs.",
    tech: ["Python", "pandas", "NumPy", "Parquet", "pytest"],
    link: "github.com/kayne-lee/walkforward",
  },
  {
    id: 12,
    title: "Reelearn: Code-Animated Learning Shorts",
    short: "Reelearn",
    description: "Narrated 9:16 explainer videos where each episode is one Python file, with 3D Manim visuals and word-synced captions.",
    summary: "Narrated 9:16 explainer videos where each episode is one Python file, with 3D Manim visuals and word-synced captions.",
    tech: ["Python", "Manim", "ElevenLabs"],
    link: "github.com/kayne-lee/reelearn",
  },
  {
    id: 1,
    title: "Nucleus: The All-in-One Student Productivity Hub",
    short: "Nucleus",
    description:
      "Built by students for students. Nucleus parses syllabi to pull key dates and deliverables, auto-generates a weekly task view, lets you add custom task tiles, syncs deadlines to your calendar, and tracks grades with what-if scenarios. React frontend talks to a Spring Boot API and a Node email service, packaged with Docker and secured with JWT.",
    tech: ["React", "Spring Boot", "Java 17", "Node.js", "SMTP", "PostgreSQL", "Docker", "JWT"],
    link: "github.com/kayne-lee/team-MC",
    image: "nucleus",
    summary:
      "Syllabus parser, weekly task view and grade tracker for students. React, Spring Boot and Node, in Docker.",
  },
  {
    id: 20,
    title: "Research: Paper-to-Reproduction Agent Pipeline",
    short: "Research",
    description: "A four-stage Claude Code workflow for working through research papers: discover and rank papers, build a learning path, reproduce experiments with an honest reported-vs-reproduced writeup, and rewrite for clarity without changing findings.",
    summary: "A four-stage Claude Code workflow to discover, learn, reproduce and rewrite research papers.",
    tech: ["Claude Code", "Python", "LaTeX"],
    link: "github.com/kayne-lee/research",
  },
  {
    id: 13,
    title: "Autonomous PiCar",
    short: "Autonomous PiCar",
    description: "Self-driving PiCar-X with Dijkstra route planning, OpenCV lane detection and a YOLOv10 sign and object detector.",
    summary: "Self-driving PiCar-X with Dijkstra route planning, OpenCV lane detection and a YOLOv10 sign and object detector.",
    tech: ["Python", "OpenCV", "YOLOv10", "NetworkX", "Raspberry Pi"],
    link: "github.com/kayne-lee/autonomous-picar",
  },
  {
    id: 14,
    title: "32-bit RISC CPU in Verilog",
    short: "RISC CPU",
    description: "A 32-bit RISC CPU for a Cyclone V FPGA, with a Booth multiplier, a divider and a hardwired control unit running 27 instructions.",
    summary: "A 32-bit RISC CPU for a Cyclone V FPGA, with a Booth multiplier, a divider and a hardwired control unit running 27 instructions.",
    tech: ["Verilog", "Quartus", "FPGA"],
    link: "github.com/kayne-lee/verilog-risc-cpu",
  },
  {
    id: 2,
    title: "Computer Vision Keyboard",
    short: "CV Keyboard",
    description:
      "Developed a Python application using OpenCV and MediaPipe that enables hands-free typing by recognizing hand gestures through a webcam. Integrated a virtual keyboard with predictive text and auto-correction, achieving 95% gesture accuracy and a 30% increase in typing speed for users with limited mobility. The system supports customizable layouts, gesture sensitivity, and multiple languages for a responsive and accessible user experience.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    link: "github.com/kayne-lee/Computer-Vision-Keyboard",
    image: "cv",
    summary:
      "Hands-free typing from webcam hand gestures, with predictive text. OpenCV and MediaPipe.",
  },
  {
    id: 3,
    title: "Caption Generator",
    short: "Caption Generator",
    description:
      "Developed a Next.js application that enables user-generated video uploads, integrating Amazon S3 for efficient storage and achieving a 50% reduction in server load and 20% faster upload speeds. Implemented a dynamic captioning feature using Amazon Transcribe, allowing users to personalize captions with adjustable fonts, colors, and positioning. The system provides a smooth video-to-text conversion pipeline with customizable styling options.",
    tech: ["AWS", "Next.js", "S3", "Amazon Transcribe"],
    link: "github.com/kayne-lee/Caption-Creator",
    image: "cg",
    summary:
      "Upload a video and get styled, editable captions. Next.js, S3 and Amazon Transcribe.",
  },
  {
    id: 4,
    title: "NumerAI Model",
    short: "NumerAI Model",
    description:
      "Built a Numerai trading pipeline that ranked Top 20 in North America over 3 months, generating roughly 60% returns. Used Numerai's API to parse and organize the data, then trained a LightGBM model with era-based validation to improve robustness and reduce overfitting under shifting market regimes.",
    tech: ["Python", "LightGBM", "scikit-learn", "NumerAI"],
    link: "github.com/kayne-lee/numerAIModel",
    image: "nm",
    summary:
      "LightGBM model for the Numerai tournament that ranked Top 20 in North America over three months.",
  },
];

export type Hobby = { id: number; title: string; description: string; image: string };

export const hobbies: Hobby[] = [
  { id: 1, title: "Football", description: "Varsity High School Football Team", image: "Football" },
  {
    id: 2,
    title: "Hockey",
    description: "Guelph Gryphons AAA and Kincardine Minor Hockey.",
    image: "Hockey",
  },
  {
    id: 3,
    title: "Skating",
    description:
      "Love skateboarding and longboarding. It's a great way to stay active and cruise around the city.",
    image: "Skate",
  },
  {
    id: 4,
    title: "Shoe Collection",
    description:
      "Love collecting shoes and adding new ones to my collection. It's a great way to express my style and personality. (Air Jordan 1 Obsidian's are my favorite)",
    image: "Shoe",
  },
  {
    id: 5,
    title: "Fitness & Working Out",
    description:
      "Dedicated to maintaining a healthy lifestyle through regular gym sessions, weightlifting, and various fitness routines.",
    image: "Workout",
  },
  {
    id: 6,
    title: "Hiking",
    description:
      "Love getting outdoors and exploring trails. Hiking is a great way to disconnect, take in some scenery, and reset.",
    image: "hiking",
  },
];

/** Interests without a photo, listed under the photo grid. */
export const alsoInto = ["Running", "Piano", "Gundam builds", "Markets", "Pickleball", "Volleyball", "Poker", "Hackathons", "Competitive programming (peak top 50 in NeetCode Versus mode)", "Brawl Stars (top 100 in Canada)"];

export type Activity = {
  id: number;
  title: string;
  organization: string;
  period: string;
  /** Fits the tile, where the full range truncates. */
  shortPeriod: string;
  description: string;
  /** Key into IMAGES in src/assets/images.ts. */
  image: string;
  current?: boolean;
};

export const extracurriculars: Activity[] = [
  {
    id: 1,
    title: "Director of Developers, Senior Software Developer",
    organization: "QTMA",
    period: "March 2024 to May 2026",
    shortPeriod: "2024 to 2026",
    description:
      "Led technical execution across 4 teams, mentoring 10+ engineers and driving architecture decisions. Standardized debugging, review, and delivery practices to improve consistency and overall quality across teams.",
    image: "QTMA",
  },
  {
    id: 2,
    title: "Product Team",
    organization: "QMIND",
    period: "2023 to 2024",
    shortPeriod: "2023 to 2024",
    description:
      "Engineered the QMIND.ca website. Implemented the front end using Next.js and backend system of Supabase to allow users to sign in with JWT authentication system and submit their projects for display on the website.",
    image: "QMIND",
  },
  {
    id: 3,
    title: "iCon",
    organization: "iCons",
    period: "2023 to 2025",
    shortPeriod: "2023 to 2025",
    description:
      "Operated after ILC administration hours to keep the facility open to students, promote a positive studying and learning atmosphere, and act as a resource to undergraduate students for academic courses.",
    image: "ICONS",
  },
];

export const current = {
  projects: [
    {
      id: 1,
      title: "Ora",
      description: "Renamed Tokamak to Ora and shipped 0.2.0: a native macOS menu bar app that shows remaining AI coding agent limits across Claude Code, Codex, Antigravity, Grok and OpenCode in one ring.",
      tech: ["Swift", "SwiftUI", "macOS"],
    },
    {
      id: 2,
      title: "Duet",
      description: "Building v0.2 of the CRDT coding agent: real file editing, per-hunk receipts and retry, and an OpenCode backend.",
      tech: ["TypeScript", "Yjs", "CRDT", "OpenCode"],
    },
    {
      id: 3,
      title: "Offbeat",
      description: "Adding a native SwiftUI macOS app with sleep, recovery and strain rings to the subscription-free WHOOP companion.",
      tech: ["Python", "Swift", "SQLite"],
    },
  ],
  gymProgress: [
    { label: "Current Split", value: "Upper, Lower, Chest/Back, Shoulders/Arms, Lower, Upper, Rest" },
    { label: "Focus", value: "Progressive Overload" },
    { label: "Goal", value: "Muscle Definition" },
    { label: "Favourite Exercise", value: "Dumbbell Incline Bench Press" },
  ],
  books: [
    {
      id: 1,
      title: "Atomic Habits",
      shortTitle: "Atomic Habits",
      author: "James Clear",
      description: "Building good habits and breaking bad ones.",
      progress: 50,
      image: "ah",
    },
    {
      id: 2,
      title: "Principles of Building AI Agents",
      shortTitle: "AI Agents",
      author: "Sam Bhagwat",
      description:
        "2nd edition by Sam Bhagwat, cofounder and CEO of Mastra.ai. Deep dive into AI agent development.",
      progress: 40,
      image: "aia",
    },
  ],
  music: [
    { title: "crushing", artist: "Sombr", link: "https://open.spotify.com/search/crushing%20sombr" },
    { title: "Crazy", artist: "BUNT. and Myles Lloyd", link: "https://open.spotify.com/search/crazy%20bunt" },
  ],
  focusAreas: [
    "Diving into Quantt",
    "Finding new spots in Toronto",
    "Experimenting with AI/ML tools",
    "Building AI agents",
  ],
};

/**
 * What Kayne is looking for right now. Not shown on the site; the MCP server's
 * get_status tool returns it. Update `updated` whenever you change it.
 */
export const status = {
  updated: "2026-12-14",
  summary: "Final-year Computer Engineering student at Queen's University, graduating June 2027.",
  lookingFor: "Full-time software engineering roles starting after graduation in 2027.",
  interests: ["AI agents", "ML systems", "Backend and infrastructure"],
};

export type Post = {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  url: string;
  featured?: boolean;
};

/** Newest first. The first post marked featured becomes the lead card. */
export const writing: { substackUrl: string; posts: Post[] } = {
  substackUrl: "https://kaynelee.substack.com/",
  posts: [
    {
      title: "I built my own WHOOP app because $260 a year was too much",
      excerpt:
        "Offbeat keeps a WHOOP 5.0 / MG strap working after the membership ends, with local Bluetooth sync and no cloud account.",
      date: "Dec 2026",
      readTime: "9 min read",
      url: "https://kaynelee.substack.com/p/i-built-my-own-whoop-app-because",
      featured: true,
    },
  ],
};

/**
 * Questions people (and their assistants) tend to ask. Returned by the MCP
 * server's faq tool. Answers are in Kayne's own voice.
 */
export const faq: { question: string; answer: string }[] = [
  {
    question: "Where do you go to school and when do you graduate?",
    answer: "I'm doing a BASc in Computer Engineering at Queen's University, graduating in June 2027.",
  },
  {
    question: "Where have you worked?",
    answer:
      "Most recently I was a Software Engineer Intern at Microsoft (summer 2026) and before that at IBM. I've also been a founding engineer at AdvisorScore and interned at SafetyPower and STraffic America.",
  },
  {
    question: "What are you focused on right now?",
    answer: "Building developer tools for AI coding agents — Ora, Duet and Offbeat — and going deeper on machine learning, while looking for full-time software engineering roles starting in 2027.",
  },
  {
    question: "What's the best way to reach you?",
    answer:
      "Email me at kayne.lee2@outlook.com or message me on LinkedIn (linkedin.com/in/kaynelee).",
  },
];
