import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { identity } from "@/data/portfolio";
import { settle, useScrollIn } from "@/hooks/use-scroll";
import { Rise } from "./Rise";

/** Grounded closing section with direct links. */
export const Contact = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const stretch = settle(useScrollIn(titleRef, 1, 0.6));
  return (
  <footer aria-labelledby="contact-title" className="page-wrap mt-28 border-t border-line py-20 sm:mt-36 sm:py-24">
    <h2
      id="contact-title"
      ref={titleRef}
      className="type-display text-[2.5rem] sm:text-[3.5rem]"
      style={{ fontVariationSettings: `"wdth" ${70 + 42 * stretch}` }}
    >
      Get in touch
    </h2>
    <p className="mt-3.5 max-w-lg text-[1.0625rem] leading-[1.55] text-ink-3">
      The fastest way to reach me is email.
    </p>

    <Rise>
    <ul className="mt-7 flex flex-wrap gap-3">
      {identity.links.map((link, index) => {
        const isExternal = link.href.startsWith("http");
        return (
          <li key={link.href}>
            <a
              href={link.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer" : undefined}
              className={index === 0 ? "btn" : "btn btn-ghost"}
            >
              {link.displayName}
              <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
    </Rise>

    <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm text-ink-3">
      <span>
        © {new Date().getFullYear()} {identity.name}
      </span>
      <a href="mailto:kayne.lee2@outlook.com" className="font-mono text-xs text-ink-2 hover:text-ink">
        kayne.lee2@outlook.com
      </a>
    </div>
  </footer>
  );
};
