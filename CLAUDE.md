# Fitti — Project Context

Client-side bulk image optimizer for Shopify. Web MVP today; a Tauri desktop
app and AI features are planned. See `docs/plan.md` for the full plan.

## Commands

```bash
npm run dev      # dev server
npm run build    # tsc -b && vite build
npm test         # vitest run
npm run lint     # eslint
npm run format   # prettier --write
```

## Architecture

- `src/engine/` — the image pipeline (decode → fit → encode). **DOM-free**, runs
  inside a Web Worker (`worker.ts`). Pure logic (`fit.ts`, `ratio.ts`, `slug`)
  is unit-tested.
- `src/platform/` — the only surface that differs between web and desktop:
  file in / file out. `web.ts` today; `tauri.ts` in Phase 2 behind the same
  `PlatformAdapter` interface.
- `src/components/` — single-screen React UI. `ui/` holds shared primitives.
- `src/store/` — Zustand store; settings are persisted to `localStorage`.
- `src/hooks/useProcessor.ts` — owns the Worker, bridges its events to the store.

## Invariants

- **No crop.** `computeFit` guarantees the full source fits inside the canvas;
  empty space is centered padding. Covered by `fit.test.ts`.
- **Client-side only.** No image bytes leave the browser. Keep it that way.
- **EXIF.** Decoding uses `imageOrientation: 'from-image'`; output is upright.

## Conventions

- TypeScript strict. ESLint must pass with no warnings.
- Prettier: single quotes, semicolons, width 100.
- Tickets live as Markdown in `tickets/<status>/` — no external issue tracker.
