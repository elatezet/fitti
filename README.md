# Fitti

**Bulk image optimizer for Shopify — runs entirely in your browser.**

Fitti normalizes a whole catalog of product photos to one consistent aspect
ratio, resizes and compresses them, and hands back a ready-to-upload ZIP.
No upload, no account, no server — every pixel is processed on your own machine.

> Mixed product-image aspect ratios are the most common cause of a ragged,
> uneven Shopify product grid. Fitti fixes it at the source: one ratio, no crop,
> consistent output across the entire catalog.

## Why

Shopify's product gallery derives its frame from the first image's aspect ratio
and letterboxes the rest — so a catalog with mixed ratios produces a wandering
white frame and an uneven grid. The robust fix is not a theme setting; it is
normalizing every image to a single ratio before upload. That is what Fitti does.

## Features

- **Aspect-ratio normalization** — 1:1, 4:5, 4:3, 3:2, custom, or **auto-fit**
  (one ratio that fits the whole batch with no crop and minimal padding)
- **No crop, ever** — the full product stays visible; empty space becomes padding
- **Smart padding** — white, a custom color, or auto-sampled from the photo edge
- **Resize** — cap the longest edge (Shopify recommends 2048 px) or keep originals
- **Re-encode** — JPEG, WebP, or PNG with a quality slider
- **Batch export** — streaming ZIP with templated filenames (`{slug}-{index}`)
- **EXIF-correct** — camera orientation is baked in; output is always upright
- **100% client-side** — images never leave the browser; works offline

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
npm test         # run the unit tests
npm run lint     # ESLint
```

## How it works

1. Images are dropped in; Fitti reads their oriented dimensions on the main thread.
2. On **Process**, the batch is handed to a **Web Worker**. The main thread never
   touches pixels, so the UI never freezes — even on hundreds of images.
3. Per image: decode (`createImageBitmap`, EXIF applied) → contain-fit onto a
   padded `OffscreenCanvas` → encode → the source bitmap is released immediately.
4. Results stream back and are bundled into a ZIP with `fflate`.

The processing engine (`src/engine/`) is plain client-side code with no DOM
dependency — the same engine will back the planned desktop app unchanged.

## Architecture

```
src/
  engine/      decode → fit → encode pipeline, runs in a Web Worker
  components/  React UI (single screen)
  platform/    file in / file out adapter (web today, Tauri desktop in Phase 2)
  store/       Zustand state + persisted settings
  lib/         slug/filename, ZIP, helpers
```

See [`docs/architecture.md`](docs/architecture.md) for the detail and
[`docs/plan.md`](docs/plan.md) for the full product plan and roadmap.

## Roadmap

| Phase | Scope | Status |
|-------|-------|--------|
| 1 | Web MVP — normalize, resize, compress, ZIP export | **shipped** |
| 2 | Tauri macOS desktop app | planned |
| 3 | Open-source release polish, image-SEO filename slugs | planned |
| 4 | AI auto alt-text (SEO/GEO) | roadmap |
| 5 | AI background removal (client-side) | roadmap |
| 6 | Shopify store connection (pull / optimize / write back) | roadmap |

## Tech

React 19 · TypeScript · Vite · Tailwind CSS v4 · Zustand · fflate ·
Canvas/OffscreenCanvas in a Web Worker.

## License

[MIT](LICENSE) © David Latz
