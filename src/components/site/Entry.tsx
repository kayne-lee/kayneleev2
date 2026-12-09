import type { ReactNode } from "react";
import type { Picture } from "@/assets/images";
import { Mark } from "./Mark";

interface EntryProps {
  image?: Picture;
  title: string;
  /** Company or organization. */
  subtitle?: string;
  /** City, shown after the organization. */
  location?: string;
  /** Date range. */
  meta?: string;
  /** Prose form. Use this or `bullets`, not both. */
  body?: string;
  /** Resume form — one achievement per line. */
  bullets?: string[];
  current?: boolean;
  children?: ReactNode;
}

/** One dated record — a job or an activity — with a prominent company mark and clean two-column rhythm. */
export const Entry = ({ image, title, subtitle, location, meta, body, bullets, current, children }: EntryProps) => (
  <article className="grid grid-cols-1 gap-5 border-t border-line py-9 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[270px_minmax(0,1fr)] md:gap-10">
    <div className="flex items-start gap-4">
      {image && (
        <Mark
          image={image}
          alt={subtitle ?? title}
          sizes="52px"
          className="h-[52px] w-[52px] shrink-0"
        />
      )}
      <div className="min-w-0">
        <h3 className="text-[1.125rem] font-medium leading-snug tracking-[-0.015em] text-ink">
          {subtitle ?? title}
        </h3>
        {meta && <p className="mt-1 font-mono text-xs text-ink-3">{meta}</p>}
        {location && <p className="mt-0.5 text-[0.875rem] text-ink-3">{location}</p>}
      </div>
    </div>

    <div className="min-w-0">
      {subtitle && (
        <p className="text-[1.0625rem] font-medium leading-snug text-ink">
          {title}
          {current && (
            <span className="ml-2 inline-flex items-center rounded-full bg-surface-2 px-2.5 py-0.5 font-mono text-[0.7rem] font-normal text-ink-2">
              Current
            </span>
          )}
        </p>
      )}

      {body && <p className="mt-3 max-w-[65ch] text-[0.96875rem] leading-[1.65] text-ink-2">{body}</p>}

      {bullets && (
        <ul className="mt-3.5 max-w-[65ch] space-y-2.5">
          {bullets.map((point) => (
            <li key={point} className="flex gap-3 text-[0.96875rem] leading-[1.6] text-ink-2">
              <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink-3/70" aria-hidden />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}

      {children}
    </div>
  </article>
);
