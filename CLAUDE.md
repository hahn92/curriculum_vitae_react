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

## Architecture

**WebCV** is a fully client-side React + TypeScript app for creating and exporting CVs from LinkedIn data. No backend.

**User flow:**
1. **Landing** (`/`) — Upload LinkedIn CSV exports (Profile, Positions, Education, Skills, Email Addresses, PhoneNumbers), the LinkedIn `Profile.pdf`, or start blank
2. **Editor** (`/editor`) — Split view: form sidebar (left) + live CV preview (right)
3. **Template selector** — Modal with live thumbnails of the 20 design templates
4. **PDF export** — Browser print-to-PDF via `usePdfDownload` hook

**Key directories:**
- `src/pages/` — `Landing.tsx` (CSV upload) and `Editor.tsx` (main editor)
- `src/components/templates/` — 20 CV template components, registered in `index.ts`; shared pieces in `parts.tsx` (`DateRange`, `InlineList`) and `utils.ts`
- `src/store/useCVStore.ts` — Single Zustand store holding all CV state (`personalInfo`, `experience`, `education`, `skills`, `templateId`)
- `src/services/linkedInExportParser.ts` — Recognises LinkedIn export files by exact name and replaces the whole CV via the store's `loadCV`; CSV parsing (RFC 4180: multi-line quoted fields, `""`, BOM, CRLF) lives in `csv.ts`
- `src/services/linkedInPdfParser.ts` — Parses LinkedIn `Profile.pdf` using `pdfjs-dist` (heuristic text extraction)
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
- Render dates with `<DateRange>` (no orphan "–" when a date is missing). Never put
  `whitespace-nowrap` on variable-length text (dates, skills) inside a fixed-width column:
  imported dates can be long ("septiembre de 2019") and will spill over the next column.
- Full-page colours (sidebars, tinted paper) go in `printBackground` in `index.ts`, exported from
  the template as `PRINT_BACKGROUND` with the same sidebar width in plain px; the editor paints it
  on `<html>`, the only background Chrome repeats on every page. `position: fixed` layers do not
  repeat. Chrome paints that background in page px, outside the scale compensation, so do not
  multiply its stops by any zoom.

To check a template, print a long CV and a short one on both papers and at a non-100 % scale
(e.g. CDP `Page.printToPDF` with `scale: 0.27`): no text closer than ~7 mm to any edge, no blank
trailing page, the short CV fits on one page, and pages match the 100 % output.
