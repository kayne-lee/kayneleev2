import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { identity } from "@/data/portfolio";
import { useScrollThrough } from "@/hooks/use-scroll";

const delay = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

const [first, last] = identity.name.split(" ");

/** One word of the name, each letter stretching out in turn on load. */
const Word = ({ text, start, style }: { text: string; start: number; style: CSSProperties }) => (
  <span className="block whitespace-nowrap" style={style} aria-hidden>
    {[...text].map((letter, i) => (
      <span key={i} className="stretch-in" style={delay(start + i * 70)}>
        {letter}
      </span>
    ))}
  </span>
);

/**
 * The landing screen. The name is the graphic: "Kayne" flush left and "Lee"
 * flush right, filling the column. As the visitor scrolls away the two words
 * slide apart and condense on Archivo's width axis.
 */
export const Hero = () => {
  const [copiedHref, setCopiedHref] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const p = useScrollThrough(heroRef);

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

  // Scroll-linked: words part and condense, and the whole name fades late.
  const width = 125 - 63 * p;
  const word = (direction: -1 | 1): CSSProperties => ({
    fontVariationSettings: `"wdth" ${width}`,
    transform: `translateX(${direction * p * 14}%)`,
  });

  return (
    <section ref={heroRef} aria-label="Introduction" className="page-wrap pt-10 pb-6 sm:pt-16">
      <h1
        aria-label={identity.name}
        className="font-wide text-[clamp(4.5rem,20.5vw,14.5rem)] font-extrabold leading-[0.82] tracking-[-0.045em] text-ink"
        style={{ opacity: 1 - Math.max(0, p - 0.5) * 2 }}
      >
        <Word text={first} start={0} style={word(-1)} />
      </h1>

      <div className="mt-2 grid grid-cols-1 items-end gap-6 sm:mt-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-10">
        <div className="order-2 flex items-end gap-4 sm:order-1 sm:pb-[0.6rem]">
          {/* The LCP candidate. */}
          <img
            src={identity.headshot.img.src}
            srcSet={identity.headshot.sources.webp}
            sizes="(min-width: 640px) 104px, 80px"
            width={identity.headshot.img.w}
            height={identity.headshot.img.h}
            alt={`Portrait of ${identity.name}`}
            fetchPriority="high"
            decoding="async"
            className="rise block h-20 w-20 shrink-0 rounded-[1.4rem] object-cover object-[50%_28%] sm:h-[104px] sm:w-[104px]"
            style={delay(420)}
          />
          <p
            className="rise max-w-[30ch] text-[1rem] leading-[1.5] text-ink-2 sm:text-[1.0625rem]"
            style={delay(520)}
          >
            {identity.headline}
            <br />
            {identity.previously}
          </p>
        </div>

        <p
          aria-hidden
          className="order-1 text-right font-wide text-[clamp(4.5rem,20.5vw,14.5rem)] font-extrabold leading-[0.82] tracking-[-0.045em] text-ink sm:order-2"
          style={{ opacity: 1 - Math.max(0, p - 0.5) * 2 }}
        >
          <Word text={last} start={280} style={word(1)} />
        </p>
      </div>

      {/* Copyable social handles: a quiet list, so the name stays the loud thing. */}
      <nav
        aria-label="Social handles"
        className="rise mt-12 grid grid-cols-1 border-t border-line sm:grid-cols-2 sm:gap-x-10"
        style={delay(640)}
      >
        {identity.links.map((link) => {
          const isExternal = link.href.startsWith("http");
          const isCopied = copiedHref === link.href;

          return (
            <div key={link.href} className="flex min-w-0 items-center gap-3 border-b border-line py-3">
              <a
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="inline-flex w-24 shrink-0 items-center gap-1 text-[0.875rem] font-medium text-ink-2 transition-colors hover:text-ink"
              >
                {link.displayName}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
              </a>
              <button
                type="button"
                onClick={() => copyHandle(link.href, link.handle)}
                aria-label={`Copy ${link.displayName} handle ${link.handle}`}
                title={isCopied ? "Copied!" : `Copy ${link.handle}`}
                className="group/copy flex min-w-0 flex-1 items-center justify-between gap-2 text-left font-mono text-[0.8125rem]"
              >
                <span className="truncate">
                  <span className="text-ink-3">{link.prefix}</span>
                  <span className="text-ink">{link.handle}</span>
                </span>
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
          );
        })}
        <span className="sr-only" role="status" aria-live="polite">
          {copiedHref ? "Handle copied to clipboard" : ""}
        </span>
      </nav>
    </section>
  );
};
