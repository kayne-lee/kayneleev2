# Writing Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an editorial `Writing` section that surfaces curated Substack posts on the portfolio, with a featured glass card, compact recent-post rows, and a `Writing` nav entry.

**Architecture:** Post metadata lives as plain data in `src/data/content.ts`. A focused `WritingSection` component renders inside the existing `Section` wrapper and links out to Substack. `sections.ts` conditionally includes the `writing` entry only when posts exist, so the nav item, scroll-spy route, and section all disappear while the list is empty.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS v3, existing glass tokens/components.

**Spec:** `docs/superpowers/specs/2026-12-15-writing-section-design.md`

## Global Constraints

- No new dependencies (`package.json`/lockfile unchanged).
- `src/data/content.ts` must stay importable from plain Node: no asset imports, no `@/` aliases.
- Writing section sits between Projects and Extracurriculars; header nav item sits between Projects and Stack.
- All Substack links use `target="_blank"` and `rel="noreferrer"`.
- No RSS/API fetching, no full article pages, no comments, no MCP changes.
- Hide section and nav item entirely when `writing.posts` is empty.
- Publishing URL: `https://substack.com/@kaynelee`.
- Use `Section`, `.surface-card`, `type-heading`, `text-link`, `ink`/`line` tokens; verify light and dark mode.
- `npm run build` must pass. Baseline `tsc -p tsconfig.app.json` already fails for unrelated image-import and TechStack types; do not use it as a gate.

## Review Focus

- Empty `writing.posts`: no Writing section, no nav item, and `/writing` falls through to the NotFound route without errors.
- No post marked `featured`: first post becomes the featured card; multiple marked posts: only the first marked one is featured.
- Single post: featured card renders and no empty/broken rows list appears; bottom `All writing on Substack` link remains.
- Six nav items at the `md` (768px) breakpoint: no wrapping/crowding/overflow in the glass header bar.
- Long titles/excerpts on narrow mobile: text wraps cleanly, no horizontal overflow, readable contrast in light and dark modes.

---

### Task 1: Add the writing content model

**Files:**
- Modify: `src/data/content.ts`
- Modify: `src/data/portfolio.ts`

**Interfaces:**
- Produces `Post` type and `writing: { substackUrl: string; posts: Post[] }` in `src/data/content.ts`; `writing` re-exported from `src/data/portfolio.ts`.

- [ ] **Step 1: Add `Post` and `writing` to `src/data/content.ts`**

Append near the end of the file (before or after `status`/`faq`, top-level):

```ts
export type Post = {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  url: string;
  featured?: boolean;
};

/** Newest first. The first post marked featured becomes the lead card. */
export const writing: { substackUrl: string; posts: Post[] } = {
  substackUrl: "https://substack.com/@kaynelee",
  posts: [],
};
```

- [ ] **Step 2: Re-export in `src/data/portfolio.ts`**

Add `export const writing = content.writing;` beside the other re-exports.

- [ ] **Step 3: Verify the data file still compiles for the API build**

Run: `npx tsc -p api/tsconfig.json --noEmit`
Expected: exit 0, no output.

- [ ] **Step 4: Commit**

```bash
git add src/data/content.ts src/data/portfolio.ts
git commit -m "Add writing content model for Substack posts"
```

---

### Task 2: Build the `WritingSection` component

**Files:**
- Create: `src/components/sections/WritingSection.tsx`

**Interfaces:**
- Consumes: `writing` from `@/data/portfolio` (`{ substackUrl: string; posts: Post[] }`).
- Produces: `export const WritingSection: () => JSX.Element | null`.

- [ ] **Step 1: Create `WritingSection.tsx`**

Requirements:
- If `writing.posts.length === 0`, return `null`.
- `featured = posts.find((post) => post.featured) ?? posts[0]`; `rest = posts.filter((post) => post !== featured)`.
- Featured lead: one `<a>` with class `surface-card group block p-6 sm:p-8`, linking to `featured.url`, target/rel as constrained. Inside:
  - meta line: `font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-3`, text `Featured · ${date} · ${readTime}`
  - title `h3` with `type-heading mt-3 text-[1.5rem] leading-[1.2] group-hover:underline group-hover:underline-offset-4 sm:text-[2rem]`
  - excerpt `mt-3 max-w-2xl text-[0.95rem] leading-[1.6] text-ink-2`
  - `span` using `text-link` with `Read on Substack` and `<ArrowUpRight className="h-3.5 w-3.5" aria-hidden />`.
- Recent rows when `rest.length > 0`: `<ul className="mt-8 divide-y divide-line border-y border-line">`. Each row is a full-width `<a>` inside `<li key={post.url}>` with `group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6`:
  - left title span `type-heading text-[1.0625rem] leading-snug group-hover:underline group-hover:underline-offset-4`
  - right meta span `flex shrink-0 items-center gap-3 font-mono text-xs text-ink-3` containing `${date} · ${readTime}` and `<ArrowUpRight className="h-3.5 w-3.5 transition-colors group-hover:text-ink" aria-hidden />`.
- Bottom link wrapped in `<div className="mt-6">`, `<a>` with `text-link text-[0.9375rem]`, href `substackUrl`, text `All writing on Substack`, plus arrow icon.

- [ ] **Step 2: Verify with temporary sample posts**

Temporarily set `posts` to four sample entries (one `featured: true`, three others, all using `https://substack.com/@kaynelee` as URL). Run `npm run build`.
Expected: build succeeds; generated bundle includes the section code. Reset `posts` to `[]` before committing.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/WritingSection.tsx
git commit -m "Add WritingSection editorial post index"
```

---

### Task 3: Wire the section, nav item, route, and header fit

**Files:**
- Modify: `src/components/site/sections.ts`
- Modify: `src/components/site/Header.tsx`
- Modify: `src/pages/Index.tsx`

**Interfaces:**
- Consumes: `WritingSection` (Task 2) and `writing` from `@/data/content` (Task 1).
- Produces: `writing` section route/nav/scroll-spy when `writing.posts.length > 0`.

- [ ] **Step 1: Make `writing` section conditional in `src/components/site/sections.ts`**

Import `{ writing } from "@/data/content"`. Rename the current tuple to `ALL_SECTIONS` and insert the writing entry immediately after `projects`:

```ts
{
  id: "writing",
  nav: "Writing",
  title: "Writing",
  note: "Long-form notes on systems, agents, and shipping.",
},
```

Then:
```ts
export type SectionId = (typeof ALL_SECTIONS)[number]["id"];

export const SECTIONS = ALL_SECTIONS.filter(
  (section) => section.id !== "writing" || writing.posts.length > 0,
);
```

Keep `VIEWS` and `viewIndex` derived from `SECTIONS` as before.

- [ ] **Step 2: Add nav item and make nav lookup tolerant in `Header.tsx`**

- Change `NAV_IDS` to `["experience", "projects", "writing", "stack", "education", "now"]`.
- Build `navItems` with `NAV_IDS.flatMap((id) => { const section = SECTIONS.find((s) => s.id === id); return section ? [section] : []; })` so hiding Writing doesn't produce undefined.
- Change nav spacing to `hidden items-center gap-5 md:flex lg:gap-7` so six items fit at 768px.

- [ ] **Step 3: Render the section body in `src/pages/Index.tsx`**

Import `WritingSection` and add `writing: <WritingSection />` to `BODIES`.

- [ ] **Step 4: Verify build and empty state**

- Run `npm run build` → exit 0.
- Run `npx tsc -p api/tsconfig.json --noEmit` → exit 0.
- With `posts: []`, inspect `dist/index.html`/bundle or run preview and confirm `/writing` returns NotFound and the header has no Writing item.
- Temporarily seed the four sample posts and verify in a browser at 1440px and 768px, light and dark:
  - Writing section appears between Projects and Extracurriculars, nav shows Writing, `/writing` scrolls to it.
  - One featured card, three rows, bottom Substack link; all links open in a new tab.
  - Header has no overflow/wrapping at 768px; mobile stacks cleanly.
- Reset `writing.posts` to `[]` and re-run `npm run build`.

- [ ] **Step 5: Commit**

```bash
git add src/components/site/sections.ts src/components/site/Header.tsx src/pages/Index.tsx
git commit -m "Wire Writing section, nav, and Substack links"
```

---

### Task 4: Commit design docs

- [ ] **Step 1: Commit the approved spec and plan**

```bash
git add docs/superpowers/specs/2026-12-15-writing-section-design.md docs/superpowers/plans/2026-12-15-writing-section.md
git commit -m "Document Writing section design and plan"
```

**Note:** The Substack profile currently has no published posts, so `writing.posts` ships empty and the section remains hidden. Add entries in `src/data/content.ts` as posts go live.
