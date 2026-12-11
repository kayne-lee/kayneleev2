import { education } from "@/data/portfolio";

const START = new Date(education.startYear, 8).getTime(); // September
const END = new Date(education.endYear, 5).getTime(); // June

/** Where a date falls along the degree, 0 to 100. */
const along = (time: number) => Math.min(100, Math.max(0, ((time - START) / (END - START)) * 100));

export const EducationSection = () => {
  const now = along(Date.now());
  const progress = Math.round(now);

  return (
    <div className="border-t border-line pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="text-[1.25rem] font-medium tracking-[-0.02em] text-ink">{education.degree}</h3>
          <p className="mt-1 text-[0.96875rem] text-ink-2">{education.school}</p>
        </div>
        <p className="font-mono text-xs text-ink-3">
          {education.start} to {education.end}
        </p>
      </div>

      <div className="mt-6 max-w-xl" role="img" aria-label={`${education.start} to ${education.end}, ${progress}% complete`}>
        <div className="meter">
          <span style={{ width: `${now}%` }} />
        </div>
        <p className="mt-2 font-mono text-xs tabular-nums text-ink-3">{progress}% complete</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 border-t border-line pt-8 md:grid-cols-2">
        <section>
          <h3 className="text-[1.0625rem] font-medium text-ink">Coursework</h3>
          <ul className="mt-3 space-y-1.5 text-[0.95rem] text-ink-2">
            {education.coursework.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="text-[1.0625rem] font-medium text-ink">Honors &amp; awards</h3>
          <ul className="mt-3 space-y-1.5 text-[0.95rem] text-ink-2">
            {education.honors.map((honor) => (
              <li key={honor}>{honor}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
