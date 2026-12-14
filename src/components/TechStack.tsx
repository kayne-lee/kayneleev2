import { Fragment, type CSSProperties } from "react";
import { Atom, Cog, Croissant, Database, Link, Network, Plug, RefreshCw, Sparkles, Wind, Workflow, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { iconUrl } from "@/assets/icons";

type Skill = {
  name: string;
  /** Iconify slug, e.g. "logos:python". Omit when no clean logo exists. */
  icon?: string;
  /** Fallback lucide glyph for skills without a logo. */
  fallback?: LucideIcon;
};

type Category = {
  title: string;
  /** CSS variable holding this family's tint. */
  tint: string;
  skills: Skill[];
};

/* Groups and order mirror the stack on the GitHub profile README. */
const categories: Category[] = [
  {
    title: "Languages",
    tint: "--cat-language",
    skills: [
      { name: "Python", icon: "logos:python" },
      { name: "TypeScript", icon: "logos:typescript-icon" },
      { name: "JavaScript", icon: "logos:javascript" },
      { name: "Rust", fallback: Cog },
      { name: "C++", icon: "logos:c-plusplus" },
      { name: "C#", icon: "logos:c-sharp" },
      { name: "Java", icon: "logos:java" },
      { name: "SQL", fallback: Database },
    ],
  },
  {
    title: "Frontend",
    tint: "--cat-frontend",
    skills: [
      { name: "React", icon: "logos:react" },
      { name: "Next.js", icon: "logos:nextjs-icon" },
      { name: "Tailwind CSS", fallback: Wind },
      { name: "Redux", fallback: Atom },
      { name: "Vite", fallback: Zap },
    ],
  },
  {
    title: "Backend",
    tint: "--cat-backend",
    skills: [
      { name: "FastAPI", icon: "logos:fastapi-icon" },
      { name: "Django", icon: "logos:django-icon" },
      { name: "Node.js", icon: "logos:nodejs-icon" },
      { name: "tRPC", fallback: Network },
      { name: "Bun", fallback: Croissant },
    ],
  },
  {
    title: "Databases",
    tint: "--cat-databases",
    skills: [
      { name: "PostgreSQL", icon: "logos:postgresql" },
      { name: "MongoDB", icon: "logos:mongodb-icon" },
      { name: "Supabase", fallback: Database },
      { name: "Prisma", fallback: Database },
      { name: "SQLite", fallback: Database },
    ],
  },
  {
    title: "Agents & ML",
    tint: "--cat-agents",
    skills: [
      { name: "LangGraph", fallback: Workflow },
      { name: "LangChain", fallback: Link },
      { name: "MCP", fallback: Plug },
      { name: "Hugging Face", fallback: Sparkles },
      { name: "PyTorch", icon: "logos:pytorch-icon" },
    ],
  },
  {
    title: "Infra",
    tint: "--cat-infra",
    skills: [
      { name: "AWS", icon: "logos:aws" },
      { name: "Azure", icon: "logos:azure-icon" },
      { name: "Docker", icon: "logos:docker-icon" },
      { name: "Kubernetes", icon: "logos:kubernetes" },
      { name: "CI/CD", fallback: RefreshCw },
    ],
  },
];

const SkillIcon = ({ skill, className }: { skill: Skill; className: string }) => {
  const Fallback = skill.fallback;
  return skill.icon ? (
    <img src={iconUrl(skill.icon)} alt="" width={64} height={64} loading="lazy" decoding="async" className={`logo object-contain ${className}`} />
  ) : Fallback ? (
    <Fallback className={`text-ink-2 ${className}`} strokeWidth={1.75} aria-hidden />
  ) : null;
};

/* The stack as a periodic table. Each tool is an element: a big two letter symbol,
   a number, and its name, laid out across four periods like the real thing. */
const SYMBOLS: Record<string, string> = {
  TypeScript: "Ts", JavaScript: "Js", "C++": "C++", "C#": "C#", Java: "Jv", SQL: "Sq",
  "Next.js": "Nx", "Tailwind CSS": "Tw", Redux: "Rx", FastAPI: "Fa", "Node.js": "No", tRPC: "Tr",
  PostgreSQL: "Pg", MongoDB: "Mg", Supabase: "Sb", SQLite: "Sl", LangGraph: "Lg", LangChain: "Lc",
  MCP: "Mc", "Hugging Face": "Hf", PyTorch: "Pt", AWS: "Aw", Azure: "Az", Kubernetes: "K8", "CI/CD": "Ci",
};
const symbol = (name: string) => SYMBOLS[name] ?? name.slice(0, 2);

/* Classic short-form shape: period 1 has 2 cells, periods 2-3 have 8, period 4 has 18.
   The 33 tools fill 33 of the 36 slots, leaving 3 dashed "undiscovered" cells. */
const PERIODS = [
  { period: 1, cols: [1, 18] },
  { period: 2, cols: [1, 2, 13, 14, 15, 16, 17, 18] },
  { period: 3, cols: [1, 2, 13, 14, 15, 16, 17, 18] },
  { period: 4, cols: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] },
];

const flat = categories.flatMap((category) => category.skills.map((skill) => ({ skill, category })));
let next = 0;
const CELLS = new Map<string, { skill: Skill; tint: string; n: number }>();
for (const { period, cols } of PERIODS) {
  for (const col of cols) {
    const item = flat[next];
    if (item) {
      next += 1;
      CELLS.set(`${period}-${col}`, { ...item, n: next });
    }
  }
}

const Element = ({ skill, tint, n }: { skill: Skill; tint: string; n: number }) => (
  <li
    title={skill.name}
    className="surface-card relative flex aspect-[5/6] min-w-0 flex-col items-center justify-between rounded-[10px] p-1.5 transition duration-200 hover:border-[hsl(var(--ink-1)/0.28)] motion-safe:hover:-translate-y-0.5 sm:rounded-xl sm:p-2"
    style={{ "--cat": `hsl(var(${tint}))` } as CSSProperties}
  >
    <div className="flex w-full items-center justify-between px-0.5">
      <span className="text-[0.58rem] font-semibold leading-none tabular-nums sm:text-[0.65rem]" style={{ color: "var(--cat)" }}>
        {n}
      </span>
      <SkillIcon skill={skill} className="h-2.5 w-2.5 opacity-75 sm:h-3 sm:w-3 xl:h-3.5 xl:w-3.5" />
    </div>
    <span className="font-sans text-[1.15rem] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[1.45rem] xl:text-[1.7rem]">
      {symbol(skill.name)}
    </span>
    <span className="w-full truncate text-center text-[0.58rem] leading-tight text-ink-2 sm:text-[0.65rem] xl:text-[0.7rem]" title={skill.name}>
      {skill.name}
    </span>
  </li>
);

const Empty = () => (
  <li className="flex aspect-[5/6] items-center justify-center rounded-[10px] border border-dashed border-[hsl(var(--ink-1)/0.18)] sm:rounded-xl" aria-hidden>
    <span className="text-[0.7rem] font-mono text-ink-3/50">?</span>
  </li>
);

/**
 * A compact periodic table: group numbers across the top, period numbers down
 * the left, color-coded families, and skills numbered straight through.
 * The table scrolls horizontally on narrow screens so each element stays readable.
 */
const Periodic = () => (
  <div>
    <div className="overflow-x-auto pb-2 xl:relative xl:left-1/2 xl:w-[min(1280px,calc(100vw-4rem))] xl:-translate-x-1/2">
      <div className="grid min-w-[1000px] grid-cols-[1.1rem_repeat(18,minmax(0,1fr))] gap-1 sm:gap-1.5 xl:gap-2">
        <span aria-hidden />
        {Array.from({ length: 18 }, (_, i) => (
          <span key={`group-${i + 1}`} className="pb-1 text-center font-mono text-[0.55rem] tabular-nums text-ink-3/75 xl:text-[0.62rem]">
            {i + 1}
          </span>
        ))}

        {PERIODS.map(({ period, cols }) => (
          <Fragment key={period}>
            <span className="flex items-center justify-center font-mono text-[0.55rem] tabular-nums text-ink-3/75 xl:text-[0.62rem]">
              {period}
            </span>
            {Array.from({ length: 18 }, (_, i) => {
              const col = i + 1;
              if (!cols.includes(col)) return <span key={`${period}-${col}`} aria-hidden />;
              const cell = CELLS.get(`${period}-${col}`);
              return cell ? (
                <Element key={`${period}-${col}`} skill={cell.skill} tint={cell.tint} n={cell.n} />
              ) : (
                <Empty key={`${period}-${col}`} />
              );
            })}
          </Fragment>
        ))}
      </div>
    </div>

    <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8125rem] text-ink-2">
      {categories.map((category) => (
        <li key={category.title} className="inline-flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: `hsl(var(${category.tint}))` }}
            aria-hidden
          />
          {category.title}
        </li>
      ))}
    </ul>
  </div>
);

export default Periodic;
