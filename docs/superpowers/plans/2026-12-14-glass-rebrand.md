# Glass Rebrand Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebrand the portfolio to a minimal Apple-style glass UI using the reference image palette and Tokamak web's glass recipe, while keeping content, structure, and the periodic-table tech stack.

**Architecture:** Replace the global visual tokens and component classes in `src/index.css`, switch Tailwind/HTML to system fonts, then update shell and section components to remove width-axis/scroll-hero motion and apply the shared glass surface. No new files or dependencies are required; `useFitWidth` becomes unused and is removed.

**Tech Stack:** Vite, React, TypeScript, Tailwind CSS v3, plain CSS in `src/index.css`.

**Spec:** `docs/superpowers/specs/2026-12-14-glass-rebrand-design.md`

## Global Constraints

- Do not change content, data, routes, section IDs, or MCP files.
- No new dependencies.
- Keep the periodic table structure in `src/components/TechStack.tsx` (categories, numbered elements, two-letter symbols, row grid); restyle and calm motion only.
- Keep automatic `prefers-color-scheme` light/dark support.
- Accent is Apple blue `#007aff` (`hsl(211 100% 50%)`); remove gold accent usages.
- System font stacks only; remove Google Fonts from `index.html`.
- Keep `npm run build` passing after every task.
- Respect `prefers-reduced-motion`.
- Do not touch `src/components/ui/*`, `api/*`, `src/data/*`, or `public/*`.

## Review Focus

- Contrast of dark ink and muted ink over translucent glass in light mode, and light ink in dark mode.
- Glass cards must remain legible over the warm sand bottom of the wallpaper and over project images.
- Backdrop-filter must sit on the card/panel only, not nested inside transformed children that could break blur.
- Long company/school names must not overflow after removing Archivo width-axis fitting.
- Periodic-table tiles must remain readable and keep their element theme on small screens.

---

### Task 1: Design system foundation

**Files:**
- Modify: `src/index.css`
- Modify: `index.html`
- Modify: `tailwind.config.ts`

**Interfaces:**
- Produces global tokens used by all later tasks: `--ink-1/2/3`, `--glass`, `--glass-strong`, `--glass-border`, `--surface`, `--surface-2`, `--line`, `--accent`, plus classes `.glass-bar`, `.surface-card`, `.btn`, `.btn-ghost`, `.text-link`, `.mark`, `.type-display`, `.type-heading`.

- [ ] **Step 1: Rewrite `src/index.css` design tokens and base layer** for the glass system from the spec. Include the fixed multi-radial slate-blue/warm-sand wallpaper on `body` (light and dark variants), translucent glass tokens, dark-mode token overrides, system text colors, Apple blue selection/focus, and `text-wrap: balance` on headings.
- [ ] **Step 2: Replace component classes** `.glass-bar`, `.btn`, `.btn-ghost`, `.text-link`, `.mark`, `.surface-card`, `.meter` with the glass/Apple treatment. Keep `.page-wrap`, `.logo`, `.reveal`, and reduced-motion rules. Rewrite `.type-display`/`.type-heading` to system font, 600 weight, tight tracking, no width-axis variation. Replace `.stage-swap` with a subtle fade or remove dramatic clip wipe.
- [ ] **Step 3: Update `tailwind.config.ts` font families** so `sans`, `display`, `wide`, and `mono` use the system stacks from the spec (keep the `wide` alias so existing `font-wide` classes compile, but it is the system stack).
- [ ] **Step 4: Update `index.html`** — remove Google Fonts preconnect/stylesheet links; update light/dark `theme-color` meta to `#5c7889` and `#101820`.
- [ ] **Step 5: Verify** `npm run build` passes and no reference to `--gold` remains in `src/index.css`.
- [ ] **Step 6: Commit** `git add src/index.css index.html tailwind.config.ts && git commit -m "Rebuild design system with glass tokens and system typography"`.

### Task 2: Header, hero, section shell, and contact

**Files:**
- Modify: `src/components/site/Header.tsx`
- Modify: `src/components/site/Hero.tsx`
- Modify: `src/components/site/Section.tsx`
- Modify: `src/components/site/Contact.tsx`

**Interfaces:**
- Consumes Task 1 tokens/classes (`glass-bar`, `surface-card`, `type-display`, `text-link`, `btn`, `accent`).
- Produces static, calm shell behavior for all sections; no width-axis scroll motion remains in these files.

- [ ] **Step 1: Header** — keep sticky floating glass pill; active nav/contact treatments should use accent blue/glass rather than `bg-ink text-paper`. Keep mobile behavior and links unchanged.
- [ ] **Step 2: Hero** — remove `useScrollThrough`, `settle`, `fontVariationSettings`, width/translate/fade scroll transforms, and Archivo sizing. Render the name as a static bold system-font hero; keep headshot, headline, copyable social handles. Use white hairline dividers on the glass background.
- [ ] **Step 3: Section shell** — remove `useScrollIn`/`settle` width-axis inline style from the title; keep the one-time `.reveal` fade-in and existing header/note/children layout. Title uses `.type-display`.
- [ ] **Step 4: Contact** — remove title width-axis scroll stretch; keep buttons/links/copyright layout, using glass/blue button styles.
- [ ] **Step 5: Verify** `npm run build` passes; grep these files for `wdth`, `fontVariationSettings`, `useScrollThrough` to confirm removed.
- [ ] **Step 6: Commit** `git add src/components/site/Header.tsx src/components/site/Hero.tsx src/components/site/Section.tsx src/components/site/Contact.tsx && git commit -m "Calm header, hero, sections, and contact into glass shell"`.

### Task 3: Content sections and shared entry styling

**Files:**
- Modify: `src/components/sections/ProjectsSection.tsx`
- Modify: `src/components/sections/HobbiesSection.tsx`
- Modify: `src/components/sections/ExperienceSection.tsx`
- Modify: `src/components/sections/EducationSection.tsx`
- Modify: `src/components/sections/ExtracurricularsSection.tsx`
- Modify: `src/components/sections/NowSection.tsx`
- Modify: `src/components/site/Entry.tsx`
- Delete: `src/hooks/use-fit-width.ts` (only if no references remain)

**Interfaces:**
- Consumes Task 1 tokens/classes and Task 2 shell.
- Produces glass cards/tiles and static/gentle content sections.

- [ ] **Step 1: ProjectsSection** — remove `useRef`/`useScrollIn`/`settle`, scroll transforms, clip-path, image scale, and title `wdth` variation. Keep featured grid/lead logic and all links/text. Cards use `.surface-card`; image top well uses a neutral translucent/dark well; compact rows stay divided by `border-line` with gentle hover only.
- [ ] **Step 2: HobbiesSection** — remove scroll transforms, image scale, and title width variation; keep 3-column responsive grid and `.surface-card` glass cards.
- [ ] **Step 3: ExperienceSection** — remove `useFitWidth` usage and `fontVariationSettings`; render company name with responsive `clamp()` system heading sizing that cannot overflow (`min-w-0`, readable size). Keep sticky stage, scroll progress rail, and active job behavior; rail fill uses `--accent`.
- [ ] **Step 4: EducationSection** — remove `useFitWidth` and `font-wide` width axes from school name, course list, and percentage text; use responsive system-font sizes with wrap-safe layout. Keep timeline fill (accent blue), ticks, coursework, honors. Ensure long school name fits mobile.
- [ ] **Step 5: Entry, ExtracurricularsSection, NowSection** — update `Current` pill to glass chip, ensure meters and dividers use tokens; keep all copy and layouts.
- [ ] **Step 6: Remove unused `use-fit-width.ts`** after grep confirms no imports; verify `npm run build` passes.
- [ ] **Step 7: Commit** `git add src/components/sections src/components/site/Entry.tsx src/hooks/use-fit-width.ts && git commit -m "Convert content sections to glass and remove width-axis motion"`.

### Task 4: Periodic table in glass

**Files:**
- Modify: `src/components/TechStack.tsx`

**Interfaces:**
- Consumes Task 1 tokens/classes.
- Keeps exported default `Periodic` component and all categories/skill data/symbols unchanged.

- [ ] **Step 1: Restyle Element tiles** — keep aspect/number/icon/two-letter symbol/name layout and periodic-table numbering, but use glass tile surface, crisp hairline, 14px radius, accent-blue number, system font symbol. Remove `useScrollIn`/`settle`, scroll translate, and symbol width-axis `fontVariationSettings`; tiles can have a subtle hover lift only.
- [ ] **Step 2: Keep category rows** and responsive grid (`3/6/8` columns) unchanged; ensure category titles use `.type-heading` and fit on mobile.
- [ ] **Step 3: Verify** `npm run build` passes and the periodic table still has numbered elements and symbols for each category.
- [ ] **Step 4: Commit** `git add src/components/TechStack.tsx && git commit -m "Restyle periodic table as glass elements"`.

### Task 5: Visual QA and branch finish

**Files:**
- No planned source changes unless QA finds issues.

- [ ] **Step 1: Run `npm run build`** and confirm success.
- [ ] **Step 2: Inspect locally in the running dev server** at `http://localhost:5173/` in light and dark mode (Emulation or OS setting): check header, hero, projects, stack periodic table, education, experience, now, contact; verify contrast, no overflow, blur/glass visible, reduced-motion safe.
- [ ] **Step 3: Run task-level reviewer or final whole-branch review** and fix any Critical/Important findings.
- [ ] **Step 4: Push branch and open a draft/ready PR** into `main` without merging; report the local URL and PR link to Kayne for approval.
