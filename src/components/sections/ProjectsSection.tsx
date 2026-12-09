import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";

export const ProjectsSection = () => (
  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
    {projects.map((project) => {
      const primaryUrl = project.live ? `https://${project.live}` : `https://${project.link}`;
      return (
        <article key={project.id} className="surface-card flex flex-col overflow-hidden">
          <a
            href={primaryUrl}
            target="_blank"
            rel="noreferrer"
            className="block aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface-2"
            aria-label={`Open ${project.short}`}
          >
            <img
              src={project.image.img.src}
              srcSet={project.image.sources.webp}
              sizes="(min-width: 768px) 520px, 94vw"
              width={project.image.img.w}
              height={project.image.img.h}
              alt={`Screenshot of ${project.short}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </a>

          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-[1.1875rem] font-medium leading-[1.3] tracking-[-0.015em] text-ink">
              {project.title}
            </h3>

            <p className="mt-3 text-[0.95rem] leading-[1.6] text-ink-2">{project.description}</p>

            <p className="mt-4 font-mono text-[0.78125rem] leading-[1.6] text-ink-3">
              {project.tech.join(" · ")}
            </p>

            <div className="mt-auto flex flex-wrap items-center gap-5 pt-5">
              {project.live && (
                <a
                  href={`https://${project.live}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link text-[0.9375rem]"
                >
                  Try live
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              )}
              <a
                href={`https://${project.link}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[0.9375rem] font-medium text-ink-2 transition-colors hover:text-ink"
              >
                Source
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </div>
        </article>
      );
    })}
  </div>
);
