import { useRef } from "react";
import { education } from "@/data/portfolio";
import { useScrollIn } from "@/hooks/use-scroll";

const START = new Date(education.startYear, 8).getTime(); // September
const END = new Date(education.endYear, 5).getTime(); // June

/** Where a date falls along the degree, 0 to 100. */
const along = (time: number) => Math.min(100, Math.max(0, ((time - START) / (END - START)) * 100));

/**
 * The ends are labelled with their months, and each calendar year in between
 * gets a tick at January 1st, so the 2027 tick sits short of the June finish.
 */
const TICKS = [
  { label: `Sep ${education.startYear}`, at: 0 },
  ...Array.from({ length: education.endYear - education.startYear }, (_, i) => ({
    label: String(education.startYear + 1 + i),
    at: along(new Date(education.startYear + 1 + i, 0).getTime()),
  })),
  { label: `June ${education.endYear}`, at: 100 },
];

/**
 * The school name runs the full width, wrapping on phones. Under it the degree
 * is a timeline from first September to the June finish, and the blue fill
 * grows to today as the section scrolls into view. Coursework is set as one
 * large run of type.
 */
export const EducationSection = () => {
  const now = along(Date.now());
  const progress = Math.round(now);
  const timelineRef = useRef<HTMLDivElement>(null);
  // Fill to today as the timeline rises from the bottom of the screen to
  // just above the middle, eased so it settles rather than stops.
  const reveal = useScrollIn(timelineRef);
  const filled = now * (1 - (1 - reveal) ** 3);

  return (
    <div className="border-t border-line pt-8">
      <h3 className="type-display text-[clamp(3rem,7.5vw,6.5rem)]">{education.school}</h3>

      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="type-heading text-[1.375rem] sm:text-[1.625rem]">{education.degree}</p>
        <p className="text-[0.9375rem] text-ink-3">
          {education.start} to {education.end}
        </p>
      </div>

      {/* The degree as a timeline, filled to today. */}
      <div
        ref={timelineRef}
        className="mt-10"
        role="img"
        aria-label={`${education.start} to ${education.end}, ${progress}% complete`}
      >
        <div className="relative h-3 rounded-full bg-surface-2">
          <span
            className="absolute inset-y-0 left-0 rounded-full bg-accent"
            style={{ width: `${filled}%` }}
          />
          <span
            className="absolute top-1/2 h-7 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink"
            style={{ left: `${filled}%`, opacity: filled > 0.5 ? 1 : 0 }}
            aria-hidden
          />
        </div>
        <div className="relative mt-3 h-5">
          {TICKS.map((tick, i) => (
            <span
              key={tick.label}
              // The first and last Januarys sit close to the start and finish,
              // so their labels are hidden at every width to avoid collisions.
              className={`absolute whitespace-nowrap text-[0.8125rem] tabular-nums text-ink-3 ${i === 1 || i === TICKS.length - 2 ? "hidden" : ""}`}
              style={{
                left: `${tick.at}%`,
                transform: i === 0 ? "none" : i === TICKS.length - 1 ? "translateX(-100%)" : "translateX(-50%)",
              }}
            >
              {tick.label}
            </span>
          ))}
        </div>
        <p className="mt-4 text-[1.125rem] font-bold tabular-nums text-ink">{progress}% complete</p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-12 border-t border-line pt-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
        <section>
          <h3 className="type-heading text-[1.125rem]">Coursework</h3>
          <ul className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {education.coursework.map((course) => (
              <li
                key={course}
                className="flex items-center gap-3 border-b border-[hsl(var(--ink-1)/0.14)] py-3 text-[1.0625rem] leading-snug text-ink"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--accent-text))]" aria-hidden />
                {course}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="type-heading text-[1.125rem]">Honors &amp; awards</h3>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {education.honors.map((honor) => (
              <li key={honor} className="py-4 text-[1.0625rem] leading-[1.45] text-ink">
                {honor}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
