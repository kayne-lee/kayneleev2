# Writing Section Design

**Date:** 2026-12-15
**Status:** Approved by Kayne

## Intent

Surface Kayne's Substack writing on the portfolio as a clean, editorial index in the existing glass system. The site shows post metadata and links out to Substack; Substack remains the single publishing platform.

## Goals

- Add a `Writing` section between `Projects` and `Extracurriculars`, with `Writing` in the header nav (between `Projects` and `Stack`).
- Layout option B (selected via visual companion): one featured post card followed by compact recent-post rows and an "All writing on Substack" link.
- Reuse `Section`, `.surface-card`, existing glass tokens, type styles, and dark-mode behavior.
- Keep all post data in `src/data/content.ts` so it stays importable from plain Node for the API build.
- Post links open Substack in a new tab with `rel="noreferrer"`.

## Non-goals

- No full article pages hosted on this site.
- No Substack API/RSS fetching or build-time network dependency; posts are a curated list in `content.ts`.
- No MCP changes, comments, newsletter form, tags, search, pagination, or new dependencies.
- No changes to other sections' content or layout.

## Approach

1. **Homepage strip with cards** — simple, but card grid adds visual weight and no new nav entry. Rejected after visual review.
2. **Editorial index (chosen)** — featured glass card plus hairline-divided rows; text-first and calm, puts Writing in the nav, fits the glass system with minimal new code.
3. **Dedicated `/writing` page** — better for a large archive later, but adds a second page, route, and layout now. Deferred.

## Design decisions

- **Data shape:** add `Post` type and `writing` export in `src/data/content.ts`:
  `{ substackUrl, posts: { title, excerpt, date, readTime, url, featured? }[] }`.
  Strings like `date` and `readTime` stay display strings, matching how other dates are stored.
- **Featured post:** first post with `featured: true`, or first post if none is marked. Rendered as a `.surface-card` with quiet meta line, title, excerpt, and "Read on Substack ↗".
- **Recent list:** remaining posts as full-width anchor rows with title on the left, date + read time + arrow on the right, separated by `border-[hsl(var(--glass-border))]` hairlines; hover brightens ink and arrow.
- **Empty state:** when `writing.posts` is empty, hide the Writing section/nav entirely (no dead links while the Substack publication is not live). Populate entries once posts exist.
- **Header fit:** adding a sixth nav item may be tight at the `md` breakpoint; tighten nav spacing slightly or adjust the breakpoint if needed, verifying no overflow at 768px.
- **Routes/scroll-spy:** adding `writing` to `SECTIONS` and `BODIES` automatically gives `/writing` routing and scroll-spy; add `writing` to `NAV_IDS`.
- **Section copy:** title `Writing`, note `Long-form notes on systems, agents, and shipping.`

## Constraints

- Keep `src/data/content.ts` free of asset imports and `@/` aliases.
- Preserve all existing section order apart from inserting Writing, and preserve current terminal `Contact` flow.
- Light and dark mode must both remain legible over the wallpaper and glass surfaces.
- `npm run build` must pass. No automated UI tests exist; verify with build + browser inspection at desktop/mobile and light/dark.

## Platform

- Publishing platform: **Substack** at `https://substack.com/@kaynelee`.
