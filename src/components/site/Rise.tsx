import { useRef, type ReactNode } from "react";
import { settle, useScrollIn } from "@/hooks/use-scroll";

/**
 * Rises into place as it scrolls up into view, tied to scroll position so it
 * plays backwards on the way up. `step` staggers siblings: each step starts a
 * little lower on the screen. Still under reduced motion.
 */
export const Rise = ({
  children,
  className,
  step = 0,
  distance = 48,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  step?: number;
  distance?: number;
  as?: "div" | "li" | "section" | "article";
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shift = Math.min(step, 4) * 0.05;
  const e = settle(useScrollIn(ref, 1 + shift, 0.72 + shift));
  return (
    <Tag
      // The tag varies, the ref is only read for its position.
      ref={ref as never}
      className={className}
      style={{ transform: `translateY(${(1 - e) * distance}px)`, opacity: 0.15 + 0.85 * e }}
    >
      {children}
    </Tag>
  );
};
