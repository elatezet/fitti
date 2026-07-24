# UI polish — i18n, dark mode, help, monochrome, build hardening

**Status:** doing · 2026-05-21

Five approved changes bundled into one UI/infra pass.

## Acceptance criteria

- [ ] DE/EN language switch — all UI strings in an i18n module (two string
  tables), accessed via a `useT()` hook; `EN|DE` header switch; initial
  language from `navigator.language`; persisted via the Zustand store
- [ ] Dark/Light mode — sun/moon header toggle; initial from
  `prefers-color-scheme`; `.dark` class on `<html>`; inline pre-paint script in
  `index.html` (no flash); persisted via the store
- [ ] Help dialog — `(?)` header button opens a four-step quick guide plus a
  client-side note; text translated DE/EN
- [ ] Monochrome palette — colored accent replaced with the neutral shadcn
  palette (oklch); error red kept; Tailwind v4 `@theme inline` + `:root`/`.dark`
  CSS variables
- [ ] Build hardening — drop `baseUrl` and the unused `@/` path alias
  (tsconfig + vite.config); restrict `dependabot.yml` to non-major updates;
  close the stale 13-major Dependabot PR
- [ ] `npm run lint`, `npm test`, `npm run build` all green

## Notes

- Theme/language live in the Zustand store and are persisted under the existing
  `fitti-settings` key; the inline script reads that key for the first paint.
- Removed a stray `fittirepo.tar.gz` archive that had been committed by mistake.
