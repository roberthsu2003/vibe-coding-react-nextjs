# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Repository Overview

This is an **educational monorepo** ("從 Vibe Coding 到專業開發：React + Vite + 生態系整合講義") designed to teach React, TypeScript, and modern full-stack web development. It covers:

- **Frontend fundamentals**: HTML, CSS, JavaScript, TypeScript
- **React ecosystem**: Vite + React, Next.js 16, Remix / React Router 7
- **Full-stack patterns**: Express BFF, Vercel Serverless Functions
- **Deployment**: Render (Express), Vercel (Serverless)

Read the stage README before choosing an exercise. Keep AI Studio sources unchanged.

---

## Module System

All executable examples use **ES Module** (`import`/`export`), not CommonJS.

- **Browser examples**: `<script type="module" src="…">`
- **Node.js examples**: `"type": "module"` in `package.json`
- **Bundled projects** (Vite, Next.js, Remix): Native ES Module support

---

## Common Development Commands

### Vite Projects (05-React核心概念, Vite進階與優化, etc.)

```bash
cd <project-dir>
npm install
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # TypeScript compilation + Vite build
npm run lint     # ESLint check
npm run preview  # Preview production build
```

### Next.js Projects (07-Next.js/examples)

```bash
cd 課程教材/04-Next.js與Vercel/延伸實作/07-Next.js/examples
npm install
npm run dev      # Start Next.js dev server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # ESLint check
```

### Remix / React Router Projects (06-remix/examples)

```bash
cd 課程教材/進階選修/E-前端進階/06-remix/examples
npm install
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Start production server
npm run typecheck # TypeScript type-checking
```

### Single-File Node Scripts (00-Node.js與npm, etc.)

```bash
node --input-type=module <file.js>  # Run with --input-type=module flag
# OR use: npm exec tsx <file.ts>    (if tsx is available)
```

---

## Project Structure

Use [課程教材](課程教材/README.md) for the stage index. Stages 1–5 contain the product projects and independent examples in `延伸實作/`. The two `product-next` folders are separate snapshots. Follow [進階選修](課程教材/進階選修/README.md) for paths A–F and [共用資源](課程教材/共用資源/README.md) for the acceptance criteria.

## Key Technology Stack

- **React**: 18.3+ / 19+ (Server + Client Components where applicable)
- **TypeScript**: 5.6+ (strict mode)
- **Vite**: 5.x / 7.x (bundler for React, Remix projects)
- **Next.js**: 16.x (App Router, Server Components)
- **Remix**: React Router 7.x (full-stack)
- **Express**: BFF pattern for API proxying
- **Tailwind CSS**: 4.x (utility-first styling)
- **ESLint**: 9.x (linting)
- **Node.js**: 18+ (module-aware)

---

## Deployment Patterns

### Path 1: Express BFF → Render

- Learn in: `課程教材/進階選修/B-獨立後端/04-BFF與Express代理/`
- Reference: `課程教材/進階選修/B-獨立後端/BFF+Express_API_proxy/README.md`
- Pattern: Vite frontend + Express backend + environment variables
- Protects API keys server-side

### Path 2: Vercel Serverless → Vercel

- Learn in: `課程教材/進階選修/C-AI應用整合/05-Serverless-Vercel後端/`
- Reference: `課程教材/進階選修/C-AI應用整合/Serverless_後端/README.md`
- Pattern: Vite frontend + Vercel Functions (no server maintenance)
- Faster setup for simple backends

---

## Working with Projects

### Running Tests

Each project directory structure varies; check the individual `package.json` or `主題.md` for test commands. Most educational examples do not include test suites—focus on manual verification in the browser or via `console.log`.

### Running a Single Vite Dev Server

```bash
cd 課程教材/03-Vite與React/延伸實作/05-React核心概念/examples
npm run dev
# Dev server at http://localhost:5173
```

### Checking TypeScript Types

```bash
cd <project>
npx tsc --noEmit  # Check without emitting
```

### Linting Files

```bash
npm run lint
# Or lint a specific file:
npx eslint src/App.tsx
```

---

## Important Notes

1. **No root-level package.json**: Each project is independent. Install dependencies by entering the project directory and running `npm install`.

2. **Type Safety**: Projects use TypeScript in strict mode. Follow type annotations and avoid `any`.

3. **Environment Variables**: 
   - Vite: Use `.env` files and `import.meta.env`
   - Next.js: Use `.env.local` and `process.env`
   - Serverless: Use Vercel CLI `vercel env` or `.env.local`

4. **Module Resolution**: All examples use ES Module. Do not use `require()` or `module.exports`.

5. **Educational Focus**: These are teaching examples, not production applications. Prioritize clarity and understanding over optimization.

---

## Cursor Rules

A single rule exists at `.cursor/rules/proper-noun-annotation.mdc`: programming language proper nouns in Markdown should be annotated. (Minor style preference for Cursor IDE.)

---

## Quick Links

- **Main README**: Root `README.md` (index of all chapters)
- **Deployment Docs**:
  - BFF path: `課程教材/進階選修/B-獨立後端/BFF+Express_API_proxy/README.md`
  - Serverless path: `課程教材/進階選修/C-AI應用整合/Serverless_後端/README.md`
- **Static Site Hosting**: `課程教材/進階選修/F-測試與維護/github-docs-site/README.md`
