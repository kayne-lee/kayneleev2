import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/site/Mark";
import { experience, type Job } from "@/data/portfolio";
import { useScrollAcross } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";

/**
 * Wraps rather than being fitted on a width axis, so the size is capped where
 * the longest one-word name still fills under 90% of the 5fr stage column.
 */
const CompanyName = ({ job, className }: { job: Job; className?: string }) => (
  <div className="min-w-0">
    <h3 className={cn("type-display", className)}>{job.company}</h3>
  </div>
);

const Meta = ({ job }: { job: Job }) => (
  <div className="flex items-center gap-5">
    <Mark image={job.image} alt="" sizes="(min-width: 1024px) 128px, (min-width: 768px) 104px, 84px" className="h-[84px] w-[84px] shrink-0 rounded-[1.25rem] bg-white/85 md:h-[104px] md:w-[104px] md:rounded-[1.5rem] lg:h-32 lg:w-32 lg:rounded-[1.75rem]" />
    <div className="min-w-0">
      <p className="text-[1rem] font-medium leading-snug text-ink">{job.title}</p>
      <p className="text-[0.875rem] leading-snug text-ink-3">
        {job.period}
        {job.location && <span className="block">{job.location}</span>}
      </p>
    </div>
  </div>
);

const Body = ({ job }: { job: Job }) => (
  <>
    {job.description && <p className="max-w-[62ch] text-[1.0625rem] leading-[1.7] text-ink-2">{job.description}</p>}
    {job.bullets && (
      <ul className="max-w-[62ch] space-y-3">
        {job.bullets.map((point) => (
          <li key={point} className="flex gap-3 text-[1.0625rem] leading-[1.65] text-ink-2">
            <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink-3/70" aria-hidden />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    )}
  </>
);

/**
 * On wide screens: a pinned stage on the left names the company being read,
 * in large type, with a blue line that fills as you scroll through the jobs.
 * The full text for each job scrolls by on the right. On phones it is a plain
 * stack with the same type.
 */
export const ExperienceSection = () => {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const progress = useScrollAcross(listRef);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    itemRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const job = experience[active];

  return (
    <div className="md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14">
      <div className="hidden md:block">
        <div className="sticky top-[18vh]">
          <div key={job.id} className="stage-swap">
            <CompanyName job={job} className="text-[clamp(2.5rem,5.5vw,4.25rem)]" />
            <div className="mt-6">
              <Meta job={job} />
            </div>
          </div>

          {/* The jobs in order, with a blue line for how far you've read. */}
          <ol className="relative mt-12 space-y-2.5 pl-5">
            <span className="absolute inset-y-1 left-0 w-px bg-line" aria-hidden />
            <span
              className="absolute left-0 top-1 w-px bg-accent"
              style={{ height: `calc(${progress} * (100% - 0.5rem))` }}
              aria-hidden
            />
            {experience.map((entry, i) => (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => itemRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" })}
                  className={cn(
                    "text-left text-[0.9375rem] transition-colors",
                    i === active ? "font-medium text-ink" : "text-ink-3 hover:text-ink-2",
                  )}
                  aria-current={i === active ? "step" : undefined}
                >
                  {entry.company}
                  <span className="ml-2 text-ink-3">{entry.shortPeriod}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div ref={listRef}>
        {experience.map((entry, i) => (
          <article
            key={entry.id}
            ref={(node) => (itemRefs.current[i] = node)}
            data-index={i}
            aria-label={`${entry.title} at ${entry.company}`}
            className={cn(
              "border-t border-line py-10 transition-[filter,opacity] duration-300 ease-out first:border-t-0 first:pt-0 md:flex md:min-h-[50vh] md:flex-col md:justify-center md:border-t-0 md:py-[8vh] md:first:pt-0",
              i === active ? "opacity-100" : "blur-[2.5px] opacity-45",
            )}
          >
            <div className="mb-6 md:hidden">
              <CompanyName job={entry} className="text-[clamp(2.5rem,13vw,4.25rem)]" />
              <div className="mt-5">
                <Meta job={entry} />
              </div>
            </div>
            <Body job={entry} />
          </article>
        ))}
      </div>
    </div>
  );
};
