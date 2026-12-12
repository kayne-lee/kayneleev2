import { useRef } from "react";
import { Atom, Cog, Croissant, Database, Link, Network, Plug, RefreshCw, Sparkles, Wind, Workflow, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { iconUrl } from "@/assets/icons";
import { settle, useScrollIn } from "@/hooks/use-scroll";

type Skill = {
  name: string;
  /** Iconify slug, e.g. "logos:python". Omit when no clean logo exists. */
  icon?: string;
  /** Fallback lucide glyph for skills without a logo. */
  fallback?: LucideIcon;
};

type Category = {
  title: string;
  skills: Skill[];
};

/* Groups and order mirror the stack on the GitHub profile README. */
const categories: Category[] = [
  {
    title: "Languages",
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
   a number, and its name, grouped in rows by category. */
const SYMBOLS: Record<string, string> = {
  TypeScript: "Ts", JavaScript: "Js", "C++": "C++", "C#": "C#", Java: "Jv", SQL: "Sq",
  "Next.js": "Nx", "Tailwind CSS": "Tw", Redux: "Rx", FastAPI: "Fa", "Node.js": "No", tRPC: "Tr",
  PostgreSQL: "Pg", MongoDB: "Mg", Supabase: "Sb", SQLite: "Sl", LangGraph: "Lg", LangChain: "Lc",
  MCP: "Mc", "Hugging Face": "Hf", PyTorch: "Pt", AWS: "Aw", Azure: "Az", Kubernetes: "K8", "CI/CD": "Ci",
};
const symbol = (name: string) => SYMBOLS[name] ?? name.slice(0, 2);

const Element = ({ skill, n, step }: { skill: Skill; n: number; step: number }) => {
  const ref = useRef<HTMLLIElement>(null);
  const shift = (step % 8) * 0.02;
  const e = settle(useScrollIn(ref, 1 + shift, 0.75 + shift));
  return (
    <li
      ref={ref}
      className="relative flex aspect-[4/5] flex-col justify-between rounded-xl border border-line bg-surface p-2.5 sm:p-3"
      style={{ transform: `translateY(${(1 - e) * 36}px)`, opacity: 0.15 + 0.85 * e }}
    >
      <div className="flex items-start justify-between">
        <span className="text-[0.75rem] font-semibold tabular-nums text-[hsl(var(--gold))]">{n}</span>
        <SkillIcon skill={skill} className="h-4 w-4 opacity-80" />
      </div>
      <span
        className="font-wide text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold leading-none tracking-[-0.04em] text-ink"
        style={{ fontVariationSettings: `"wdth" ${70 + 40 * e}` }}
      >
        {symbol(skill.name)}
      </span>
      <span className="truncate text-[0.75rem] text-ink-2 sm:text-[0.8125rem]">{skill.name}</span>
    </li>
  );
};

/**
 * Groups run as rows of elements, numbered straight through like a real table.
 * As each tile scrolls in it rises and its symbol stretches out on the width
 * axis, the same motion as the hero name.
 */
const Periodic = () => {
  let n = 0;
  return (
    <div className="space-y-7">
      {categories.map((category) => (
        <section key={category.title} className="grid grid-cols-1 gap-3 md:grid-cols-[140px_minmax(0,1fr)] md:items-start md:gap-6">
          <h3 className="type-heading text-[1rem] text-ink-2 md:pt-2">{category.title}</h3>
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-8">
            {category.skills.map((skill, i) => (
              <Element key={skill.name} skill={skill} n={++n} step={i} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};

export default Periodic;
