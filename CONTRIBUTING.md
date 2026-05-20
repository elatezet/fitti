# Contributing to Fitti

Thanks for considering a contribution.

## Development

```bash
npm install
npm run dev
```

Before opening a pull request, make sure the gates pass:

```bash
npm run lint     # ESLint — no warnings
npm test         # Vitest — all green
npm run build    # type-check + production build
```

## Principles

- **Client-side only.** No image data may be sent to a server. Any future
  feature that needs a network call (e.g. AI alt-text) must be opt-in and
  clearly marked as breaking the offline guarantee.
- **The engine stays DOM-free.** Everything in `src/engine/` must run in a
  Web Worker — no `document`, no `window`.
- **No crop.** The contain-fit invariant (`drawW <= canvasW`,
  `drawH <= canvasH`) is covered by tests and must hold.
- **Small, focused changes.** One concern per pull request.

## Tickets

Work is tracked as Markdown files under `tickets/<status>/` — this keeps the
repository self-contained for contributors. See [`tickets/README.md`](tickets/README.md).

## Commits

Short, imperative subject lines (`add …`, `fix …`, `update …`). Reference a
ticket where one exists.
