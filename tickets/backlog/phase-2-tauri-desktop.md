# Phase 2 — Tauri macOS desktop app

**Status:** backlog

Ship Fitti as a downloadable macOS app — the same web build inside a native
Tauri v2 window.

## Acceptance criteria

- [ ] `src-tauri/` added; `frontendDist` points at the Vite `dist/`
- [ ] `src/platform/tauri.ts` implements `PlatformAdapter` (native dialogs, fs)
- [ ] Runtime detection swaps the adapter (`'__TAURI_INTERNALS__' in window`)
- [ ] Signed `.dmg` build
- [ ] GitHub Releases workflow with auto-update

## Notes

No engine or UI changes — the platform adapter is the only seam.
