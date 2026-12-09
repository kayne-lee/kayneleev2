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

/** One tool row: crisp monochrome icon beside its name. */
const TechItem = ({ skill }: { skill: Skill }) => {
  const Fallback = skill.fallback;
  return (
    <li className="flex items-center gap-2.5 text-[0.95rem] text-ink-2">
      <span className="flex h-4 w-4 shrink-0 items-center justify-center">
        {skill.icon ? (
          <img
            src={iconUrl(skill.icon)}
            alt=""
            width={16}
            height={16}
            loading="lazy"
            decoding="async"
            className="logo h-4 w-4 object-contain"
          />
        ) : Fallback ? (
          <Fallback className="h-3.5 w-3.5 text-ink-3" strokeWidth={1.75} aria-hidden />
        ) : null}
      </span>
      <span className="text-ink">{skill.name}</span>
    </li>
  );
};

/** Three-column top-bordered grid of tool groups. */
const TechStack = () => (
  <div className="grid grid-cols-2 gap-x-10 gap-y-10 lg:grid-cols-3">
    {categories.map((category) => (
      <section key={category.title} className="border-t border-line pt-5">
        <h3 className="text-[1.0625rem] font-medium tracking-[-0.01em] text-ink">{category.title}</h3>
        <ul className="mt-4 space-y-2.5">
          {category.skills.map((skill) => (
            <TechItem key={skill.name} skill={skill} />
          ))}
        </ul>
      </section>
    ))}
  </div>
);

export default TechStack;
