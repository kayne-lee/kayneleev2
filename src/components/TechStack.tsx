import { useRef } from "react";
import { Atom, Cog, Croissant, Database, Link, Network, Plug, RefreshCw, Sparkles, Wind, Workflow, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { iconUrl } from "@/assets/icons";
import { useScrollIn } from "@/hooks/use-scroll";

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

/** Ease out so scroll-linked motion settles instead of stopping dead. */
const settle = (p: number) => 1 - (1 - p) ** 3;

/** A tool set as type: its logo at cap height beside its name. */
const TechItem = ({ skill, last }: { skill: Skill; last: boolean }) => {
  const Fallback = skill.fallback;
  return (
    <li className="inline">
      <span className="inline-flex items-baseline gap-[0.28em] whitespace-nowrap">
        <span className="inline-flex h-[0.72em] w-[0.72em] translate-y-[0.04em] items-center justify-center self-center">
          {skill.icon ? (
            <img
              src={iconUrl(skill.icon)}
              alt=""
              width={32}
              height={32}
              loading="lazy"
              decoding="async"
              className="logo h-full w-full object-contain"
            />
          ) : Fallback ? (
            <Fallback className="h-full w-full text-ink-3" strokeWidth={2} aria-hidden />
          ) : null}
        </span>
        {skill.name}
      </span>
      {!last && (
        <span className="px-[0.3em] font-normal text-ink-3" aria-hidden>
          /
        </span>
      )}
    </li>
  );
};

/**
 * One group as a band: its name and count on the left, its tools set as one
 * run of large Archivo on the right. As the band scrolls up the tools stretch
 * from condensed to full width, the same motion as the hero name.
 */
const Band = ({ category }: { category: Category }) => {
  const ref = useRef<HTMLElement>(null);
  const e = settle(useScrollIn(ref, 1, 0.6));
  return (
    <section
      ref={ref}
      className="grid grid-cols-1 gap-3 border-t border-line py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-10 md:py-9"
    >
      <div className="flex items-baseline gap-3 md:block">
        <h3 className="type-heading text-[1.125rem]">{category.title}</h3>
        <p className="text-[0.9375rem] tabular-nums text-ink-3 md:mt-1">{category.skills.length} tools</p>
      </div>
      <ul
        className="font-wide text-[clamp(1.625rem,3.4vw,2.75rem)] font-bold leading-[1.2] tracking-[-0.025em] text-ink"
        style={{ fontVariationSettings: `"wdth" ${66 + 34 * e}`, opacity: 0.3 + 0.7 * e }}
      >
        {category.skills.map((skill, i) => (
          <TechItem key={skill.name} skill={skill} last={i === category.skills.length - 1} />
        ))}
      </ul>
    </section>
  );
};

const TechStack = () => (
  <div className="border-b border-line">
    {categories.map((category) => (
      <Band key={category.title} category={category} />
    ))}
  </div>
);

export default TechStack;
