# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm run dev          # Start development server
pnpm run build        # TypeScript compile + production build
pnpm run lint         # Run ESLint
pnpm run preview      # Preview production build
pnpm run test         # Run tests with Vitest
pnpm run test:coverage # Run tests with coverage
```

> **Note:** Pre-commit hooks (Husky) run lint-staged, full lint, and test coverage on every commit.

## Deployment

Every push to `main` on GitHub publishes https://cv.hahndev.com
(`.github/workflows/publicar.yml`): types, lint, tests, `pnpm audit --prod` and build, then the
result is committed to `hahn92/curriculum_vitae`, the repository GitHub Pages serves. Never edit
that repository by hand. It needs the `WEB_DEPLOY_KEY` secret (SSH deploy key with write access
to that repository). Google Analytics is added at build time only when `GA_ID` is set. If the site
does not serve the new version, the workflow reverts the publication.

## Architecture

**WebCV** is a fully client-side React + TypeScript app for creating and exporting CVs from LinkedIn data. No backend.

**User flow:**
1. **Landing** (`/`) — Upload LinkedIn CSV exports (Profile, Positions, Education, Skills, Email Addresses, PhoneNumbers), the LinkedIn `Profile.pdf`, or start blank
2. **Editor** (`/editor`) — Split view: form sidebar (left) + live CV preview (right)
3. **Template selector** — Modal with live thumbnails of the 30 design templates
4. **PDF export** — Browser print-to-PDF via `usePdfDownload` hook

**Key directories:**
- `src/pages/` — `Landing.tsx` (CSV upload) and `Editor.tsx` (main editor)
- `src/components/templates/` — 30 CV template components, registered in `index.ts`; shared pieces in `parts.tsx` (`DateRange`, `InlineList`, `Email`) and `utils.ts`
- `src/store/useCVStore.ts` — Single Zustand store holding all CV state (`personalInfo`, `experience`, `education`, `skills`, `templateId`)
- `src/services/linkedInExportParser.ts` — Recognises LinkedIn export files by exact name and replaces the whole CV via the store's `loadCV`; CSV parsing (RFC 4180: multi-line quoted fields, `""`, BOM, CRLF) lives in `csv.ts`
- `src/services/linkedInPdfParser.ts` — Parses LinkedIn `Profile.pdf` using `pdfjs-dist` (heuristic text extraction)
- `src/hooks/usePrintColumns.ts` — Before printing, decides whether two-column templates widen the main column on pages where the side column has ended
- `src/hooks/usePdfDownload.ts` — PDF generation via browser print; the print rules live in `src/index.css`

**Data model** (Zustand store interfaces exported from `useCVStore.ts`):
- `PersonalInfo`: `name`, `title`, `email`, `phone`, `summary`
- `Experience`: `id`, `position`, `company`, `startDate`, `endDate`, `description`
- `Education`: `id`, `degree`, `institution`, `startDate`, `endDate`
- `skills`: `string[]`

**Routing:** `HashRouter` in `App.tsx` (two routes: `/` and `/editor`).

**Styling:** Tailwind CSS with dark mode support via `dark:` classes.

## Adding a New Template

1. Create `src/components/templates/MyTemplate.tsx`; it reads its data with `useCVStore()`
2. Register it in `src/components/templates/index.ts` (the selector and the editor read that list)

The preview sheet is always laid out at the chosen paper width (A4 or Carta, `src/paper.ts`) and
printed on that paper with `@page { margin: 0 }`; `#cv-preview` repeats a 10 mm safety padding on
every printed page (`box-decoration-break: clone`). In print, `#cv-preview` gets
`zoom: calc(100vw / paper width)`, which cancels the dialog's scale: when a page declares
`@page size`, Chrome hides the "Scale" control for Save as PDF but still applies the last custom
scale (a sticky 27 % shrank the whole CV into a corner). Templates must follow these rules or the
PDF breaks:

- **No responsive prefixes** (`sm:`, `md:`…): Chrome evaluates media queries at ~730 px when
  printing, so `md:` layouts silently collapse to one column in the PDF.
- Put `print:pb-0` on the element that carries the template's bottom padding; otherwise the
  trailing padding can spill onto an extra blank page.
- Mark each record (job, degree) with `cv-entry` and its long text with `cv-desc`
  (`whitespace-pre-line`): short records never split, long ones split only inside the description.
  Never put `cv-entry` on a tall container (e.g. a skills list): an unbreakable grid item pushes
  the whole grid row to the next page.
- Stack sections and records with `space-y-*`, never `flex flex-col gap-*`: when a flex stack is
  split across pages, Chrome paints a block over the end of the previous one (hiding records) and
  leaves section titles or rules alone at the bottom of the page. For the same reason, do not lay
  out a bordered section as a grid (see `Row` in `SwissTemplate.tsx`).
- Section titles must be block-level (`w-fit`, not `inline-block`): `break-after: avoid` is ignored
  on inline boxes and the title is left alone at the bottom of the page.
- Sections of up to 4 records without descriptions (education) move whole to the next page; the
  rule is in `index.css` and needs a `<section>` wrapping the `cv-entry` elements.
- Two columns whose side has no background colour use `cv-columns` (plus `cv-columns-left` if the
  side goes on the left) with `[--cv-side:…]` and `[--cv-gap:…]`, holding `cv-side` first and then
  `cv-main`. When printing, `usePrintColumns` turns the side into a float if the main column goes
  on after it ends, so later pages use the full width. Inside `cv-main`, records must be plain
  blocks (not flex), and anything with a border or background needs `flow-root` or flex, or it
  runs under the side.
- Render dates with `<DateRange>` (no orphan "–" when a date is missing). Never put
  `whitespace-nowrap` on variable-length text (dates, skills) inside a fixed-width column:
  imported dates can be long ("septiembre de 2019") and will spill over the next column.
- Dates that share a row with the job title or company use `<DateRange aside>` and the sibling gets
  `min-w-0`: long dates wrap on the right instead of squeezing the title letter by letter.
- Put the title and company in `h3`/`h4`/`p`, not `span`: `index.css` hides those when empty, so a
  record without a company leaves no gap.
- No `shadow-*`/`ring-*`: they show up in the PDF as grey boxes in macOS Preview. Use borders.
- Section titles in Spanish and text contrast of at least 4.5:1. The PDF must look like the preview
  (no alternative `print:` colours).
- Full-page colours (sidebars, tinted paper) go in `printBackground` in `index.ts`, exported from
  the template as `PRINT_BACKGROUND` with the same sidebar width in plain px; the editor paints it
  on `<html>`, the only background Chrome repeats on every page. `position: fixed` layers do not
  repeat. Give the elements it replaces `print:bg-transparent`, or a seam shows where they end.
  Chrome paints that background in page px, outside the scale compensation, so do not
  multiply its stops by any zoom.

`templates.test.tsx` checks what can be seen in the DOM for every registered template. To check the
PDF, print a long CV and a short one on both papers and at a non-100 % scale
(e.g. CDP `Page.printToPDF` with `scale: 0.27`): no text closer than ~7 mm to any edge, no blank
trailing page, the short CV fits on one page, and pages match the 100 % output.
