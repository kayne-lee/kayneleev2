import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SECTIONS, type SectionId } from "./sections";

/**
 * One section: clear display heading and a short note, inside the 1080px column.
 * Fades up once as it scrolls into view.
 */
export const Section = ({ id, children }: { id: SectionId; children: ReactNode }) => {
  const section = SECTIONS.find((entry) => entry.id === id)!;
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (node.getBoundingClientRect().top < window.innerHeight) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby={`${id}-title`}
      className={cn("reveal page-wrap pt-24 sm:pt-32", shown && "is-in")}
    >
      <header className="max-w-2xl">
        <h2
          id={`${id}-title`}
          className="text-[1.875rem] font-normal leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.5rem]"
        >
          {section.title}
        </h2>
        <p className="mt-2.5 text-[1.0625rem] leading-[1.55] text-ink-3">{section.note}</p>
      </header>

      <div className="mt-10">{children}</div>
    </section>
  );
};
