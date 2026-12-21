# AGENTS.md — Tutoring Apps (`avi720/tutoring-apps`)

This file guides AI coding agents working on the `tutoring-apps` repository.

## Project Overview

`tutoring-apps` is a Hebrew (RTL) interactive educational web platform built with **Vite + React + TypeScript + React Router**, deployed on **Vercel**. It organizes interactive learning apps by subject, grade level, Bagrut exam module, and curriculum topic.

- **Language & Direction:** Hebrew (`lang="he" dir="rtl"`), mobile-first responsive UI.
- **Subjects & Structure:**
  - **Math — Grades:** כיתה ה' (`grade-5`), כיתה ו' (`grade-6`), כיתה ז' (`grade-7`), כיתה ח' (`grade-8`)
  - **Math — Bagrut Exams:** שאלון 372 (`exam-372`), שאלון 572 (`exam-572`)
  - **English — Grades:** כיתה ג' (`english-3`), כיתה ד' (`english-4`), כיתה ה' (`english-5`)
- **Curriculum Source of Truth:** Google Drive folder `מורה-פרטי/חומרי-לימוד/` (per-grade syllabus documents aligned with the Israeli Ministry of Education curriculum).

## Tech Stack & Key Files

- **Framework:** React 19, TypeScript, Vite, `react-router-dom`, `lucide-react`
- **Styling:** Curated Vanilla CSS design system in `src/index.css` (HSL CSS custom properties, Heebo + Rubik fonts). Do not introduce Tailwind CSS into the main shell unless explicitly requested.
- **Key Paths:**
  - `src/types/catalog.ts` — TypeScript interfaces (`AppEntry`, `GradePageData`, `TopicData`, `CatalogSection`, `PageTheme`)
  - `src/data/catalog.ts` — Central registry of all interactive apps (`APPS_REGISTRY`), sections (`CATALOG_SECTIONS`), and grade/exam topic trees (`GRADE_PAGES`)
  - `src/pages/HomePage.tsx` — Landing page with live search, active apps strip, and categorized grade/exam cards
  - `src/pages/GradePage.tsx` — `/grade/:pageId` route rendering chapters, topics, subtopic pills, and app launch cards
  - `src/pages/AppViewerPage.tsx` — `/app/:appId` route hosting either a standalone HTML app (`<iframe>`) or a native React component, with a top navigation toolbar and fullscreen link
  - `src/App.tsx` — `BrowserRouter` routes + legacy `.html` redirects
  - `public/` — Standalone self-contained HTML learning apps (served both at `/<file>.html` and inside `/app/<id>`)
  - `vercel.json` — Vercel Vite SPA configuration with `/(.*) -> /index.html` rewrite

## Adding a New Interactive App

### Option A: Standalone HTML App (preferred for self-contained interactive labs)
1. Place the `.html` file in `public/` using a clean lowercase snake_case filename (e.g. `public/fractions_lab.html`).
2. Add an entry to `APPS_REGISTRY` in `src/data/catalog.ts` with `kind: 'html'`, a kebab-case `id`, Hebrew `title` & `desc`, `url: '/fractions_lab.html'`, `subjectLabel`, and `theme` (`'math' | 'exam' | 'english'`).
3. Add the app's `id` to the relevant topic's `appIds` array inside `GRADE_PAGES` (an app may be linked from multiple grades when relevant, e.g. Grades 5 and 6).

### Option B: Native React + TypeScript App
1. Create the app component under `src/apps/<AppName>.tsx`.
2. Register it in `APPS_REGISTRY` in `src/data/catalog.ts` with `kind: 'react'` and `component: <AppName>`.
3. Reference its `id` in `GRADE_PAGES`.

## Commands & Verification

Always run type-checking and a production build before committing:

```bash
npm install
npm run dev      # Local development server
npm run build    # Runs `tsc -b && vite build` — must exit 0 with zero errors
```

## Coding & Content Conventions

- **RTL & Math Formatting:** Keep UI copy in clear, natural Hebrew (`dir="rtl"`). Always isolate mathematical expressions, equations, and English words/phonics in LTR spans (`direction: ltr; unicode-bidi: isolate;`) so punctuation and operators never flip.
- **Privacy:** This is a **public** repository. Never commit student names, personal details, phone numbers, or private notes from Google Drive into `catalog.ts` or any app file.
- **Legacy Links:** Preserve existing standalone app filenames in `public/` and keep legacy redirects in `src/App.tsx` so previously shared student links never break.
- **Deployment:** Push to `main` to trigger automatic Vercel deployments once the repository is connected to the `avior-paz-s-projects` Vercel team.
