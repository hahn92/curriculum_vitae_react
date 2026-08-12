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
1. **Landing** (`/`) — Upload LinkedIn CSV exports (Profile, Positions, Education, Skills) or start blank
2. **Editor** (`/editor`) — Split view: form sidebar (left) + live CV preview (right)
3. **Template selector** — Modal to switch between 8 design templates
4. **PDF export** — Browser print-to-PDF via `usePdfDownload` hook

**Key directories:**
- `src/pages/` — `Landing.tsx` (CSV upload) and `Editor.tsx` (main editor)
- `src/components/templates/` — 8 CV template components; add new ones here and register in `index.ts`
- `src/store/useCVStore.ts` — Single Zustand store holding all CV state (`personalInfo`, `experience`, `education`, `skills`, `templateId`)
- `src/services/linkedInExportParser.ts` — Parses LinkedIn CSV exports into store-compatible data
- `src/services/linkedInPdfParser.ts` — Parses LinkedIn `Profile.pdf` using `pdfjs-dist` (heuristic text extraction)
- `src/hooks/usePdfDownload.ts` — PDF generation via browser print

**Data model** (Zustand store interfaces exported from `useCVStore.ts`):
- `PersonalInfo`: `name`, `title`, `email`, `phone`, `summary`
- `Experience`: `id`, `position`, `company`, `startDate`, `endDate`, `description`
- `Education`: `id`, `degree`, `institution`, `startDate`, `endDate`
- `skills`: `string[]`

**Routing:** `HashRouter` in `App.tsx` (two routes: `/` and `/editor`).

**Styling:** Tailwind CSS with dark mode support via `dark:` classes.

## Adding a New Template

1. Create `src/components/templates/MyTemplate.tsx` — accept `CVData` props from the store
2. Register it in `src/components/templates/index.ts`
3. Add an entry in `TemplateSelector.tsx` so it appears in the picker UI
