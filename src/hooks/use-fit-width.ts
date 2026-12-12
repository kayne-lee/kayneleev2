import { useLayoutEffect, useRef, useState } from "react";

/**
 * Fit a heading to one line on Archivo's width axis: a long name like
 * "STraffic America" runs condensed instead of shrinking, and a short one
 * stretches wide and, if it still has room, grows a little.
 */
export const useFitWidth = (text: string) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [wdth, setWdth] = useState(125);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const fit = () => {
      const available = node.parentElement?.clientWidth ?? node.clientWidth;
      node.style.fontSize = "";
      let lo = 62;
      let hi = 125;
      for (let i = 0; i < 7; i++) {
        const mid = (lo + hi) / 2;
        node.style.fontVariationSettings = `"wdth" ${mid}`;
        if (node.scrollWidth <= available) lo = mid;
        else hi = mid;
      }
      // Write the result straight to the node: if it matches the last value,
      // React skips the re-render and would leave the probe value in place.
      const settled = Math.floor(lo);
      node.style.fontVariationSettings = `"wdth" ${settled}`;
      // A short name like "IBM" still leaves room at full width: scale it up,
      // within reason, so every company lands with the same weight.
      if (settled >= 124 && node.scrollWidth < available) {
        const base = parseFloat(getComputedStyle(node).fontSize);
        const scale = Math.min(1.7, (available / node.scrollWidth) * 0.98);
        node.style.fontSize = `${base * scale}px`;
      }
      setWdth(settled);
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    if (node.parentElement) observer.observe(node.parentElement);
    return () => observer.disconnect();
  }, [text]);

  return { ref, wdth };
};
