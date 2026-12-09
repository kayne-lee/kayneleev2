import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { identity } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const delay = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

/** The landing screen: a small portrait and a few lines, centred in the window, text left-aligned. */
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
    <section
      aria-label="Introduction"
      className="mx-auto flex min-h-svh max-w-xl flex-col justify-center px-6 py-20"
    >
      {/* The LCP candidate. */}
      <img
        src={identity.headshot.img.src}
        srcSet={identity.headshot.sources.webp}
        sizes="40px"
        width={identity.headshot.img.w}
        height={identity.headshot.img.h}
        alt={`Portrait of ${identity.name}`}
        fetchPriority="high"
        decoding="async"
        className="rise block h-10 w-10 rounded-full object-cover object-[50%_28%]"
      />

      <h1 className="rise mt-5" style={delay(100)}>
        {identity.name}
      </h1>
      <p className="rise" style={delay(160)}>
        Software engineer building <strong>agentic systems</strong> and the software that runs them.
      </p>
      <p className="rise em" style={delay(220)}>
        {identity.headline}
        <br />
        {identity.previously}
      </p>

      <nav
        aria-label="Contact"
        className="rise mt-8 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2"
        style={delay(300)}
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
                className="group/label inline-flex items-center gap-1 text-[0.8125rem] font-medium text-ink-3 transition-colors hover:text-ink"
              >
                <span>{link.displayName}</span>
                <ArrowUpRight
                  className="h-3 w-3 opacity-50 transition-transform duration-200 group-hover/label:-translate-y-0.5 group-hover/label:translate-x-0.5 group-hover/label:opacity-100"
                  aria-hidden
                />
              </a>

              <div className="mt-1.5 flex items-stretch overflow-hidden rounded-lg border border-line bg-paper transition-colors hover:border-ink-3">
                <span className="flex shrink-0 select-none items-center border-r border-line bg-surface/60 px-2.5 py-2 text-[0.8125rem] leading-none text-ink-3">
                  {link.prefix}
                </span>
                <button
                  type="button"
                  onClick={() => copyHandle(link.href, link.handle)}
                  aria-label={`Copy ${link.displayName} handle ${link.handle}`}
                  title={isCopied ? "Copied!" : `Copy ${link.handle}`}
                  className="group/copy flex min-w-0 flex-1 items-center justify-between gap-2 px-2.5 py-2 text-left text-[0.8125rem] leading-none transition-colors hover:bg-surface/40"
                >
                  <span className="truncate text-ink">{link.handle}</span>
                  {isCopied ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-ink" aria-hidden />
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
