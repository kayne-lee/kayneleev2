# Glass Rebrand Design

**Date:** 2026-12-14
**Status:** Approved by Kayne

## Intent

Replace the current bold editorial look on the portfolio with a minimal Apple-style glass UI inspired by the Tokamak landing page (`~/repos/tokamak/web`) and the supplied reference image (`~/Downloads/testimonial-backdrop.jpg`). The site should feel calm, native macOS-like, and keep the existing content, sections, data, links, MCP behavior, and periodic-table tech stack.

## Goals

- Fixed grainy blue-green photo wallpaper (`src/assets/img/backdrop.jpg`, taken from the supplied reference image) under a dark scrim, with a subtle film-grain overlay.
- One translucent glass material across header, cards, tiles, buttons, and chips: translucent fill, crisp light hairline, `backdrop-filter: blur(28px) saturate(1.5)`, soft blue-black shadow, large radii.
- Apple system typography: SF Pro system stack, tight-tracked 600-weight headings, small uppercase/quiet metadata; no Google Fonts.
- Apple blue (`#007aff`) as the single accent; replace the previous gold accent.
- Calm motion: keep gentle fade/rise, remove headline width-axis stretching, dramatic image clip/zoom, and periodic-table symbol width stretching.
- Keep the periodic table theme for the tech stack: same categories, element numbers, two-letter symbols, and grid; only restyle the tiles and calm the motion.
- Support automatic light/dark mode (`prefers-color-scheme`) with matching wallpaper and dark glass tokens.

## Non-goals

- No content, navigation, route, or data changes; only section order changes so Extracurriculars sits directly after Projects.
- No MCP server changes.
- No new dependencies.
- No layout restructure of projects, hobbies, education, experience, now, or contact sections.

## Approaches considered

1. **Token-level reskin only** — rewrite CSS variables and `.surface-card`/`.glass-bar`. Fastest, but leaves Archivo width-axis motion and per-section hardcoded opaque surfaces, so it would not read as the calm Apple glass direction. Rejected.
2. **Full visual-system replacement plus per-section cleanup (chosen)** — rewrite global tokens/typography/glass in `src/index.css`, update Tailwind font stacks and HTML meta, then mechanically convert each section to the shared glass material and remove width-axis/scroll-hero motion while preserving the periodic table. Matches Tokamak web and the reference image; manageable scope.
3. **Component-library rebuild** — replace the page with new shadcn/Radix primitives. Too much risk and churn for a visual rebrand. Rejected.

## Design decisions

- **Wallpaper:** fixed photo backdrop from the supplied reference image (`src/assets/img/backdrop.jpg`), covered by a dark scrim so raw-wallpaper text is light and readable; a fixed SVG noise layer adds fine grain. Dark mode uses the same photo with a deeper scrim.
- **Glass tokens:** light glass fill `rgba(255,255,255,0.55)`, strong `0.74`, border `rgba(255,255,255,0.68)`, highlight `rgba(255,255,255,0.5)`; dark glass uses dark translucent fills and `rgba(255,255,255,0.14)` borders. Emphasis via `saturate()` with blur.
- **Text colors:** light ink on the raw photo wallpaper; light mode overrides ink tokens to dark slate inside `.glass-bar`, `.surface-card`, and `.btn-ghost` so frosted white cards keep contrast. Dark mode keeps light ink on dark glass.
- **Typography:** `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", sans-serif`; mono `ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace`. `.type-display` = 600 weight, `letter-spacing: -0.04em`, `line-height: 1.05`; `.type-heading` = 600 weight, `letter-spacing: -0.02em`.
- **Accent:** add `--accent: 211 100% 50%` (`#007aff`); use it for primary buttons, links, progress fills, element numbers, and focus rings. Remove `--gold`.
- **Buttons:** primary = Apple blue with white text and blue-tinted glow, `12px` radius, press `scale(0.98)`; secondary = glass button with light border. Hover transitions `0.15s ease`.
- **Radii:** containers/cards `20px`–`24px`, nested tiles `14px`–`16px`, controls/buttons `10px`–`12px`, pills `9999px`.
- **Motion:** remove all Archivo `fontVariationSettings` and `useFitWidth` width-axis fitting; replace overflowing company/school names with responsive system-font sizes. Remove project/hobby image clip/scale and periodic-table symbol width stretch. Keep gentle opacity/translate reveal and section fade; respect `prefers-reduced-motion`.

## Constraints

- Preserve all content in `src/data/content.ts` and `src/data/portfolio.ts`.
- Keep periodic table structure in `src/components/TechStack.tsx`.
- Keep existing routes, scroll-spy, section IDs, and copy/share behavior.
- Keep build passing (`npm run build`) and automatic dark mode working.
- No new packages.

## Reviewer check

A short review against this spec after implementation plus a build and local visual check in light/dark mode. No automated UI tests exist in this repo; verification is build + rendered-page inspection.
