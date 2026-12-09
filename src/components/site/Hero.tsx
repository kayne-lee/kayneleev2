import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { identity } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const delay = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

/** The landing screen: portrait, concise intro, and copyable social handles. */
export const Hero = () => {
  const [copiedHref, setCopiedHref] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const copyHandle = async (href: string, handle: string) => {
    try {
      await navigator.clipboard.writeText(handle);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = handle;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopiedHref(href);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedHref(null), 1600);
  };

  return (
    <section aria-label="Introduction" className="page-wrap pt-16 pb-4 sm:pt-24">
      <div className="max-w-3xl">
        {/* The LCP candidate. */}
        <img
          src={identity.headshot.img.src}
          srcSet={identity.headshot.sources.webp}
          sizes="64px"
          width={identity.headshot.img.w}
          height={identity.headshot.img.h}
          alt={`Portrait of ${identity.name}`}
          fetchPriority="high"
          decoding="async"
          className="rise block h-16 w-16 rounded-2xl object-cover object-[50%_28%] ring-1 ring-line"
        />

        <h1
          className="rise mt-7 text-[2.25rem] font-normal leading-[1.08] tracking-[-0.035em] text-ink sm:text-[3.25rem]"
          style={delay(60)}
        >
          {identity.name}
        </h1>

        <p
          className="rise mt-4 max-w-2xl text-[1.0625rem] leading-[1.6] text-ink-2 sm:text-[1.1875rem]"
          style={delay(120)}
        >
          {identity.headline}
          <br />
          {identity.previously}
        </p>
      </div>

      {/* Copyable social handles grid */}
      <nav
        aria-label="Social handles"
        className="rise mt-10 grid max-w-2xl grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2"
        style={delay(180)}
      >
        {identity.links.map((link, index) => {
          const isExternal = link.href.startsWith("http");
          const isCopied = copiedHref === link.href;
          const isFullWidth = identity.links.length % 2 === 1 && index === 0;

          return (
            <div key={link.href} className={cn("min-w-0", isFullWidth && "sm:col-span-2")}>
              <a
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-ink-3 transition-colors hover:text-ink"
              >
                <span>{link.displayName}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
              </a>

              <div className="mt-1.5 flex items-stretch overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-ink-3">
                <span className="flex shrink-0 select-none items-center border-r border-line bg-surface-2 px-3 py-2.5 font-mono text-[0.8125rem] leading-none text-ink-3">
                  {link.prefix}
                </span>
                <button
                  type="button"
                  onClick={() => copyHandle(link.href, link.handle)}
                  aria-label={`Copy ${link.displayName} handle ${link.handle}`}
                  title={isCopied ? "Copied!" : `Copy ${link.handle}`}
                  className="group/copy flex min-w-0 flex-1 items-center justify-between gap-2 px-3 py-2.5 text-left font-mono text-[0.8125rem] leading-none transition-colors hover:bg-surface-2/60"
                >
                  <span className="truncate text-ink">{link.handle}</span>
                  {isCopied ? (
                    <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-medium text-ink">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                      Copied
                    </span>
                  ) : (
                    <Copy
                      className="h-3.5 w-3.5 shrink-0 text-ink-3 opacity-60 transition-opacity group-hover/copy:text-ink group-hover/copy:opacity-100"
                      aria-hidden
                    />
                  )}
                </button>
              </div>
            </div>
          );
        })}
        <span className="sr-only" role="status" aria-live="polite">
          {copiedHref ? "Handle copied to clipboard" : ""}
        </span>
      </nav>
    </section>
  );
};
