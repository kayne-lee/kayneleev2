import { ArrowUpRight } from "lucide-react";
import { Mark } from "@/components/site/Mark";
import { Rise } from "@/components/site/Rise";
import { current } from "@/data/portfolio";

export const NowSection = () => (
  <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
    <Rise as="section" step={0} className="border-t border-line pt-6">
      <h3 className="type-heading text-[1.125rem]">Building</h3>
      <ul className="mt-4 space-y-5">
        {current.projects.map((project) => (
          <li key={project.id}>
            <p className="font-medium text-ink">{project.title}</p>
            <p className="mt-1 text-[0.95rem] leading-[1.6] text-ink-2">{project.description}</p>
            <p className="mt-1.5 font-mono text-xs text-ink-3">{project.tech.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </Rise>

    <Rise as="section" step={1} className="border-t border-line pt-6">
      <h3 className="type-heading text-[1.125rem]">Reading</h3>
      <ul className="mt-4 space-y-5">
        {current.books.map((book) => (
          <li key={book.id} className="flex items-start gap-4">
            <Mark image={book.image} alt={book.title} cover sizes="52px" className="h-[74px] w-[50px] !rounded-md" />
            <div className="min-w-0 flex-1">
              <p className="font-medium leading-snug text-ink">{book.title}</p>
              <p className="mt-0.5 text-sm text-ink-3">{book.author}</p>
              <div className="mt-3 flex items-center gap-3">
                <div
                  className="meter flex-1"
                  role="progressbar"
                  aria-label={`Progress through ${book.shortTitle}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={book.progress}
                >
                  <span style={{ width: `${book.progress}%` }} />
                </div>
                <span className="font-mono text-xs tabular-nums text-ink-3">{book.progress}%</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Rise>

    <Rise as="section" step={0} className="border-t border-line pt-6">
      <h3 className="type-heading text-[1.125rem]">Training</h3>
      <dl className="mt-4 divide-y divide-line">
        {current.gymProgress.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-0.5 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-6">
            <dt className="text-sm text-ink-3">{stat.label}</dt>
            <dd className="text-[0.95rem] text-ink sm:text-right">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </Rise>

    <Rise as="section" step={1} className="border-t border-line pt-6">
      <h3 className="type-heading text-[1.125rem]">On repeat</h3>
      <ul className="mt-4 divide-y divide-line">
        {current.music.map((song) => (
          <li key={song.title} className="py-2.5 first:pt-0 last:pb-0">
            <a
              href={song.link}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-[0.95rem] font-medium text-ink group-hover:underline group-hover:underline-offset-4">
                  {song.title}
                </p>
                <p className="text-sm text-ink-3">{song.artist}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-3 group-hover:text-ink" aria-hidden />
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-6 border-t border-line pt-5">
        <h3 className="type-heading text-[1.125rem]">Also on my mind</h3>
        <p className="mt-2 text-[0.95rem] text-ink-2">{current.focusAreas.join(" · ")}</p>
      </div>
    </Rise>
  </div>
);
