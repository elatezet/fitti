# Architecture

Fitti is one Vite app. The web build *is* the product; the planned desktop app
(Phase 2) is the same `dist/` inside a native Tauri window. No business logic
ever moves to Rust.

## Layers

```
UI (React)            src/components/, src/App.tsx
  │  user intent
State (Zustand)       src/store/store.ts        settings persisted to localStorage
  │  ProcessRequest
Worker bridge         src/hooks/useProcessor.ts
  │  postMessage
Engine (Web Worker)   src/engine/worker.ts → pipeline.ts
  │  decode → fit → encode
Platform adapter      src/platform/             file in / file out
```

## Engine

`src/engine/` is plain client-side code with **no DOM dependency** — it runs
inside a Web Worker so the main thread never blocks.

| File | Responsibility |
|------|----------------|
| `worker.ts` | Worker entry: receives a batch, posts progress + results |
| `pipeline.ts` | Per-image: decode → contain-fit → fill → draw → encode |
| `decode.ts` | `createImageBitmap` with EXIF orientation applied |
| `fit.ts` | Contain-fit math — the **no-crop invariant** lives here |
| `ratio.ts` | Ratio presets + auto-fit batch solver (median snap) |
| `background.ts` | Edge-color sampling for auto padding |
| `encode.ts` | `OffscreenCanvas.convertToBlob` — WebP / JPEG / PNG |
| `types.ts` | Shared types + the Worker message protocol |

### Memory

The Worker reuses **one** `OffscreenCanvas` for the whole batch and calls
`ImageBitmap.close()` immediately after each image, so peak memory stays flat
regardless of batch size. Images are processed serially.

### Edge cases

- **EXIF orientation** — `imageOrientation: 'from-image'` bakes rotation into the
  bitmap; re-encoding strips EXIF, so output is upright with no orientation tag.
- **Transparency** — the canvas is filled with the background color before
  drawing. For PNG/WebP an opt-in "keep transparency" toggle skips the fill.
- **Color** — `createImageBitmap` normalizes to sRGB, correct for Shopify.

## Platform adapter

`PlatformAdapter` isolates the one real difference between surfaces: getting
files in and out. `web.ts` uses a file input and anchor download. Phase 2 adds
`tauri.ts` (native dialogs, filesystem) behind the same interface — no engine or
UI change.

## Build output

`vite build` emits the app plus a separate worker chunk. Tailwind v4 runs through
`@tailwindcss/vite`; design tokens are defined in `src/index.css` via `@theme`.
