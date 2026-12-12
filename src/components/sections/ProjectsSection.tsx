import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useScrollIn } from "@/hooks/use-scroll";
import { projects, type Project } from "@/data/portfolio";

type Featured = Project & { image: NonNullable<Project["image"]> };

const featured = projects.filter((p): p is Featured =>
  Boolean(p.featured && p.image),
);
const more = projects.filter((p) => !p.featured);

const href = (path: string) => `https://${path}`;

/** Ease out so scroll-linked motion settles instead of stopping dead. */
const settle = (p: number) => 1 - (1 - p) ** 3;

const Links = ({ project }: { project: Project }) => (
  <div className="flex flex-wrap items-center gap-5">
    {project.live && (
      <a
        href={href(project.live)}
        target="_blank"
        rel="noreferrer"
        className="text-link text-[0.9375rem]"
      >
        Try live
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
      </a>
    )}
    <a
      href={href(project.link)}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-[0.9375rem] font-medium text-ink-2 transition-colors hover:text-ink"
    >
      Source
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
    </a>
  </div>
);

/**
 * The lead project spans both columns, with the screenshot beside the text on
 * wide screens, so the strongest work is the first thing anyone sees.
 *
 * As a card scrolls up into view it rises into place, its screenshot opens
 * from the bottom and settles from a slight zoom, and the title stretches out
 * on the width axis like the hero name. All of it is tied to scroll position,
 * so it plays backwards on the way up, and stays still under reduced motion.
 */
const FeaturedCard = ({
  project,
  lead,
}: {
  project: Featured;
  lead: boolean;
}) => {
  const ref = useRef<HTMLElement>(null);
  const e = settle(useScrollIn(ref, 1, 0.55));
  return (
    <article
      ref={ref}
      className={`surface-card flex flex-col overflow-hidden ${lead ? "md:col-span-2 md:grid md:grid-cols-[1.15fr_1fr]" : ""}`}
      style={{
        transform: `translateY(${(1 - e) * 64}px)`,
        opacity: 0.35 + 0.65 * e,
      }}
    >
      <a
        href={href(project.live ?? project.link)}
        target="_blank"
        rel="noreferrer"
        className={`block aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface-2 ${lead ? "md:aspect-auto md:h-full md:border-b-0 md:border-r" : ""}`}
        aria-label={`Open ${project.short}`}
        style={{ clipPath: `inset(${(1 - e) * 28}% 0 0 0)` }}
      >
        <img
          src={project.image.img.src}
          srcSet={project.image.sources.webp}
          sizes={
            lead
              ? "(min-width: 768px) 600px, 94vw"
              : "(min-width: 768px) 520px, 94vw"
          }
          width={project.image.img.w}
          height={project.image.img.h}
          alt={`Screenshot of ${project.short}`}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${lead ? "object-center" : "object-top"}`}
          style={{
            transform: `scale(${1.14 - 0.14 * e})`,
            transformOrigin: "50% 100%",
          }}
        />
      </a>

      <div className="flex flex-1 flex-col p-6">
        <h3
          className="type-heading text-[1.3125rem] leading-[1.2]"
          style={{ fontVariationSettings: `"wdth" ${74 + 32 * e}` }}
        >
          {project.title}
        </h3>
        <p className="mt-3 text-[0.95rem] leading-[1.6] text-ink-2">
          {project.description}
        </p>
        <p className="mt-4 font-mono text-[0.78125rem] leading-[1.6] text-ink-3">
          {project.tech.join(" · ")}
        </p>
        <div className="mt-auto pt-5">
          <Links project={project} />
        </div>
      </div>
    </article>
  );
};

/** A row of the compact list: slides in from the left as it scrolls up. */
const MoreRow = ({ project }: { project: Project }) => {
  const ref = useRef<HTMLLIElement>(null);
  const e = settle(useScrollIn(ref, 1, 0.8));
  return (
    <li
      ref={ref}
      style={{
        transform: `translateX(${(1 - e) * -40}px)`,
        opacity: 0.2 + 0.8 * e,
      }}
    >
      <a
        href={href(project.live ?? project.link)}
        target="_blank"
        rel="noreferrer"
        className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-4"
      >
        <span className="type-heading shrink-0 sm:w-40 group-hover:underline">
          {project.short}
        </span>
        <span className="flex-1 text-[0.9375rem] leading-[1.55] text-ink-2">
          {project.summary ?? project.description}
        </span>
        <ArrowUpRight
          className="hidden h-3.5 w-3.5 shrink-0 self-center text-ink-3 sm:block transition-colors group-hover:text-ink"
          aria-hidden
        />
      </a>
    </li>
  );
};

export const ProjectsSection = () => (
  <div>
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {featured.map((project, i) => {
        // The lead spans both columns. If the rest don't pair up evenly, the
        // last one spans too, so no card sits alone in a half-empty row.
        const last = i === featured.length - 1;
        const unpaired = (featured.length - 1) % 2 === 1;
        return (
          <FeaturedCard
            key={project.id}
            project={project}
            lead={i === 0 || (last && unpaired)}
          />
        );
      })}
    </div>

    {more.length > 0 && (
      <div className="mt-14">
        <h3 className="type-heading text-[1.5rem]">More projects</h3>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {more.map((project) => (
            <MoreRow key={project.id} project={project} />
          ))}
        </ul>
      </div>
    )}
  </div>
);
