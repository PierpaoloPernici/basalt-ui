# AGENTS.md — Basalt UI

Instructions for AI coding agents working on `basalt-ui`.

## Project Overview

Basalt UI is the dark-first design system and React component library for **Basalt**, grounded in the visual language of `basaltllm.com` and `jesdga95/basalt`, paired with an interactive showcase app deployed to GitHub Pages.

- **Stack:** React 19, TypeScript (strict), Tailwind CSS v4 (`@tailwindcss/vite`), Vite 6, `lucide-react`, self-hosted Geist & Geist Mono (`@fontsource-variable/*`).
- **Node:** 24 LTS (used in CI).

## Commands

Run these from the repository root:

```bash
npm install                              # Install dependencies
npm run dev                              # Start local Vite dev server
npm run typecheck                        # TypeScript check (tsc --noEmit)
npm run build                            # Production build (base: "/")
VITE_BASE_PATH=/basalt-ui/ npm run build # Verify GitHub Pages subpath build
```

Always run `npm run typecheck && npm run build` before finishing a task. If you touch `public/`, `index.html`, asset paths, or `vite.config.ts`, also verify `VITE_BASE_PATH=/basalt-ui/ npm run build`.

## Repository Map

- `src/design-system/` — Reusable library (treat as the public API):
  - `tokens/tokens.css` — Canonical CSS custom properties (`:root`) and base styles.
  - `tokens/tokens.ts` — Typed TypeScript token definitions.
  - `components/` — Core UI primitives (`Button`, `Input`, `Select`, `Badge`, `Card`, `Tabs`, `Modal`, `Tooltip`, `Table`), re-exported via `components/index.ts`.
  - `motifs/` — Brand marks and visual motifs (`BasaltMark`, `BasaltLogo`, `SaltyMascot`, `ContourBackdrop`, `HexGridPattern`).
  - `utils/cn.ts` — `clsx` + `tailwind-merge` helper.
  - `index.ts` — Library barrel export.
- `src/showcase/` — Interactive documentation & playground app (`ShowcaseLayout.tsx`, `components/CodeBlock.tsx`, `sections/*`).
- `src/index.css` — Imports `tokens.css`, Tailwind CSS v4, and maps tokens into `@theme`.
- `public/` — Static assets (`favicon.*`, `apple-touch-icon.png`, `brand/*`, `llms.txt`).
- `.github/workflows/deploy-pages.yml` — GitHub Pages CI/CD (builds with `VITE_BASE_PATH` and deploys `./dist` on pushes to `main`/`master`).

## Coding & Design System Conventions

1. **Tokens first (no magic colors/radii):**
   - Use semantic CSS variables (`var(--bg)`, `var(--surface)`, `var(--panel)`, `var(--raised)`, `var(--fg)`, `var(--fg-2)`, `var(--fg-3)`, `var(--accent)`, `var(--on-accent)`, `var(--line)`, `var(--line-strong)`, `var(--radius-md)`, etc.) or Tailwind `@theme` utilities.
   - Maintain the dark mineral + restrained volcanic ember aesthetic (`color-scheme: dark`).
   - When adding or changing a token, keep `src/design-system/tokens/tokens.css`, `src/design-system/tokens/tokens.ts`, and `src/index.css` (`@theme`) in sync.

2. **Component authoring (`src/design-system/components/`):**
   - Export explicit TypeScript types/interfaces alongside each component.
   - Use `forwardRef` for interactive HTML primitives, accept and merge `className` with `cn(...)`, and spread `...props`.
   - Default `<button>` components to `type="button"` to prevent accidental form submissions.
   - Preserve accessibility: `focus-visible` outlines (`var(--accent)`), `aria-hidden="true"` on decorative icons, `aria-busy` on loading states, semantic HTML elements.
   - Re-export new components/motifs from `src/design-system/components/index.ts` and `src/design-system/index.ts`, and document them in `src/showcase/`.

3. **TypeScript strictness:**
   - `tsconfig.json` enforces `strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, and `noUncheckedSideEffectImports`. Do not use `any` or weaken compiler flags.

4. **Static assets & GitHub Pages subpath safety:**
   - The app is hosted under `/basalt-ui/` on GitHub Pages (`vite.config.ts` reads `process.env.VITE_BASE_PATH ?? "/"`).
   - Never hardcode root-relative paths like `"/brand/salty.png"` in `.ts`/`.tsx` files — Vite does not rewrite string literals. Always prefix public assets with `import.meta.env.BASE_URL` (e.g., `` `${import.meta.env.BASE_URL}brand/salty.png` ``).

5. **Boundaries & Git hygiene:**
   - Do not modify or commit generated output (`dist/`) or `node_modules/`.
   - Keep `src/design-system/` free of imports from `src/showcase/`.
   - Keep `README.md`, `AGENTS.md`, and `public/llms.txt` concise and accurate when project structure, commands, public tokens, or components change.

6. **Brand naming & tone of voice:**
   - Always capitalize **`Basalt`** and **`Salty`** in UI copy, wordmarks, headings, and docs (lowercase only in URLs, repo paths, filenames, CLI commands, and CSS tokens).
   - Keep copy calm, concise, and matter-of-fact (no marketing hype, exclamation marks, or emojis).
