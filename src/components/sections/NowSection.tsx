import { ArrowUpRight } from "lucide-react";
import { Mark } from "@/components/site/Mark";
import { current } from "@/data/portfolio";

const PANEL = "p-6 sm:p-8";
const RULE = "border-[hsl(var(--ink-1)/0.12)]";

export const NowSection = () => (
  <div className="surface-card overflow-hidden">
    <div className="grid grid-cols-1 md:grid-cols-2">
      <section className={`${PANEL} border-b ${RULE} md:border-r`}>
        <h3 className="type-heading text-[1.0625rem]">Building</h3>
        <ul className="mt-4 space-y-5">
          {current.projects.map((project) => (
            <li key={project.id}>
              <p className="font-medium text-ink">{project.title}</p>
              <p className="mt-1 text-[0.9375rem] leading-[1.6] text-ink-2">{project.description}</p>
              <p className="mt-1.5 font-mono text-xs text-ink-3">{project.tech.join(" · ")}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${PANEL} border-b ${RULE}`}>
        <h3 className="type-heading text-[1.0625rem]">Reading</h3>
        <ul className="mt-4 space-y-5">
          {current.books.map((book) => (
            <li key={book.id} className="flex items-start gap-4">
              <Mark image={book.image} alt={book.title} cover sizes="52px" className="h-[74px] w-[50px] shrink-0 !rounded-md" />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-medium leading-snug text-ink">{book.title}</p>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-ink-3">{book.progress}%</span>
                </div>
                <p className="mt-0.5 text-sm text-ink-3">{book.author}</p>
                <div
                  className="meter mt-3"
                  role="progressbar"
                  aria-label={`Progress through ${book.shortTitle}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={book.progress}
                >
                  <span style={{ width: `${book.progress}%` }} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${PANEL} border-b ${RULE} md:border-b-0 md:border-r`}>
        <h3 className="type-heading text-[1.0625rem]">Training</h3>
        <dl className={`mt-4 divide-y ${RULE}`}>
          {current.gymProgress.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-0.5 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-6">
              <dt className="text-sm text-ink-3">{stat.label}</dt>
              <dd className="text-[0.9375rem] text-ink sm:text-right">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={PANEL}>
        <h3 className="type-heading text-[1.0625rem]">On repeat</h3>
        <ul className={`mt-4 divide-y ${RULE}`}>
          {current.music.map((song) => (
            <li key={song.title} className="py-2.5 first:pt-0 last:pb-0">
              <a
                href={song.link}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-[0.9375rem] font-medium text-ink group-hover:underline group-hover:underline-offset-4">
                    {song.title}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-3">{song.artist}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-3 transition-colors group-hover:text-ink" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>

    <div className={`border-t ${RULE} px-6 py-5 sm:px-8`}>
      <p className="text-[0.9375rem] leading-relaxed text-ink-2">
        <span className="font-medium text-ink">Also on my mind:</span> {current.focusAreas.join(" · ")}
      </p>
    </div>
  </div>
);
