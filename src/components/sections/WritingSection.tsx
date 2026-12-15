import { ArrowUpRight } from "lucide-react";
import { writing } from "@/data/portfolio";

export const WritingSection = () => {
  if (writing.posts.length === 0) return null;

  const featured = writing.posts.find((post) => post.featured) ?? writing.posts[0];
  const rest = writing.posts.filter((post) => post !== featured);

  return (
    <div>
      <a
        href={featured.url}
        target="_blank"
        rel="noreferrer"
        className="surface-card group block p-6 sm:p-8"
      >
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-3">
          {`Featured · ${featured.date} · ${featured.readTime}`}
        </p>
        <h3 className="type-heading mt-3 text-[1.5rem] leading-[1.2] group-hover:underline group-hover:underline-offset-4 sm:text-[2rem]">
          {featured.title}
        </h3>
        <p className="mt-3 max-w-2xl text-[0.95rem] leading-[1.6] text-ink-2">
          {featured.excerpt}
        </p>
        <span className="text-link mt-5 text-[0.9375rem]">
          Read on Substack
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </span>
      </a>

      {rest.length > 0 && (
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {rest.map((post) => (
            <li key={post.url}>
              <a
                href={post.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="type-heading text-[1.0625rem] leading-snug group-hover:underline group-hover:underline-offset-4">
                  {post.title}
                </span>
                <span className="flex shrink-0 items-center gap-3 font-mono text-xs text-ink-3">
                  {`${post.date} · ${post.readTime}`}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-colors group-hover:text-ink"
                    aria-hidden
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6">
        <a
          href={writing.substackUrl}
          target="_blank"
          rel="noreferrer"
          className="text-link text-[0.9375rem]"
        >
          All writing on Substack
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    </div>
  );
};
