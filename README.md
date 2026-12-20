# Basalt UI

Design system and core React component library for **Basalt**, faithfully grounded in the visual language extracted from [basaltllm.com](https://basaltllm.com/) (`assets/site.css`, `mark-bare.svg`, `img/contours.svg`) and [jesdga95/basalt](https://github.com/jesdga95/basalt) (`serve/web/app.css`).

## Stack

- **React 19** + **TypeScript** (strict mode)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Vite 6**
- Self-hosted **Geist Variable** & **Geist Mono Variable** (`@fontsource-variable/*`)
- **lucide-react** icons

## Structure

```
src/
├── design-system/
│   ├── tokens/
│   │   ├── tokens.css      # Canonical CSS custom properties & base styles
│   │   └── tokens.ts       # Typed token definitions
│   ├── motifs/
│   │   ├── BasaltMark.tsx       # 7-hexagon emblem with ember gradient
│   │   ├── ContourBackdrop.tsx  # Topographical thermal contour lines
│   │   └── HexGridPattern.tsx   # MoE expert routing hex grid
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── Tabs.tsx
│   │   ├── Modal.tsx
│   │   ├── Tooltip.tsx
│   │   ├── Table.tsx
│   │   └── index.ts
│   ├── utils/cn.ts
│   └── index.ts
└── showcase/               # Interactive documentation & playground app
```

## Commands

```bash
npm install
npm run dev        # Start local showcase dev server
npm run typecheck  # Run TypeScript check (tsc --noEmit)
npm run build      # Build production bundle
```
