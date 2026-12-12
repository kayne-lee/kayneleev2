import { useEffect, useState, type RefObject } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * How far the page has scrolled through an element, from 0 (its top at the
 * top of the viewport) to 1 (its bottom at the top). Updates once per frame.
 * Always 0 when the visitor asks for reduced motion, so scroll-linked effects
 * stay still.
 */
export const useScrollThrough = (ref: RefObject<HTMLElement>) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const node = ref.current;
      if (!node) return;
      const { top, height } = node.getBoundingClientRect();
      setProgress(Math.min(1, Math.max(0, -top / height)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);

  return progress;
};

/**
 * How far an element has travelled through a band across the middle of the
 * viewport: 0 before its top reaches the band, 1 once its bottom has left it.
 * Used for the experience timeline's progress line.
 */
export const useScrollAcross = (ref: RefObject<HTMLElement>, band = 0.5) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const node = ref.current;
      if (!node) return;
      const { top, height } = node.getBoundingClientRect();
      const line = window.innerHeight * band;
      setProgress(Math.min(1, Math.max(0, (line - top) / height)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, band]);

  return progress;
};

/**
 * How far an element has risen up the screen: 0 while its top is below
 * `from` (a fraction of the viewport height), 1 once it reaches `to`. For
 * effects that play out as a short element scrolls into view. Always 1 when
 * the visitor asks for reduced motion.
 */
export const useScrollIn = (ref: RefObject<HTMLElement>, from = 0.95, to = 0.55) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion()) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const node = ref.current;
      if (!node) return;
      const top = node.getBoundingClientRect().top / window.innerHeight;
      setProgress(Math.min(1, Math.max(0, (from - top) / (from - to))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, from, to]);

  return progress;
};

/** Ease out so scroll-linked motion settles instead of stopping dead. */
export const settle = (p: number) => 1 - (1 - p) ** 3;
