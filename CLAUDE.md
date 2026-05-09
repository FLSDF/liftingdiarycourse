# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Docs First — OBRIGATÓRIO

Antes de gerar qualquer código, Claude Code DEVE consultar o arquivo relevante em `/docs`. Cada área do projeto tem um documento de padrões:

- **UI / componentes** → `docs/ui.md`

Se um arquivo `/docs` relevante existir para a tarefa em questão, suas regras têm prioridade absoluta sobre qualquer comportamento padrão.

## Commands

```bash
npm run dev      # start dev server (http://localhost:3000)
npm run build    # production build
npm run lint     # run ESLint
```

No test runner is configured yet.

## Stack

- **Next.js 16.2.5** with **App Router** — this version has breaking changes vs. older Next.js. Read `node_modules/next/dist/docs/` before writing code. Pay attention to deprecation notices.
- **React 19.2.4** — Server Components are the default in the App Router; add `"use client"` only when needed.
- **Tailwind CSS v4** — configured via `@tailwindcss/postcss` in `postcss.config.mjs`. v4 has breaking changes from v3 (no `tailwind.config.js`; CSS-first configuration).
- **TypeScript 5**

## Architecture

Uses the App Router convention under `app/`:

- `app/layout.tsx` — root layout (wraps all pages)
- `app/page.tsx` — home route (`/`)
- `app/globals.css` — global styles, Tailwind imports

This is an early-stage project with no additional routes, components, or data layer yet.
