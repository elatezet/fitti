# Fitti — Bulk Image Optimizer für Shopify

> Genehmigter Plan aus der Plan-Mode-Session 2026-05-20. Persistiert aus `~/.claude/plans/lass-uns-eine-kleine-twinkly-pearl.md` (KOS-Konvention Plan-Persistierung). Fortschritt: siehe [_status.md](./_status.md).

## Context

**Auslöser:** Coffee Elements (Kliewe Coffee Elements, WooCommerce→Shopify-Migration, ~35 Produkte) hat im Shopify-Produktview einen wandernden weißen Rahmen. Produktbilder mit uneinheitlichem Seitenverhältnis erzeugen ungleiche Container-/Grid-Höhen. Die Frage des Kunden — „passt sich der Rahmen an das größte Bild an?" — hat keine verlässliche Antwort: in Dawn-basierten Themes übernimmt die Galerie bei der Einstellung „an Bild anpassen" das Verhältnis des ersten/Featured-Media, andere Bilder werden darin geletterboxt. Das Verhalten ist theme-setting-abhängig und genau deshalb inkonsistent. Der robuste Fix liegt an der Quelle: alle Bilder auf *ein* Seitenverhältnis normalisieren.

**Recherche (Shop-UX/Conversion):** 1:1 Quadrat ist Industriestandard (Shopify empfiehlt 2048×2048). Der eigentliche Conversion-Hebel ist nicht das konkrete Verhältnis, sondern *Konsistenz über den gesamten Katalog* — gemischte Verhältnisse → chaotisches Grid → niedrigere Browse-to-Click-Rate. Für Kaffeetechnik (kompakte, boxige Objekte) sitzt 1:1 gut.

**Was daraus wird:** Aus dem Kundenfix wird ein eigenständiges Open-Source-Produkt — **Fitti** — ein client-seitiger Bulk-Bildoptimierer für Shopify-Shopbetreiber, positioniert um Bild-SEO/GEO. Zwei Surfaces: gehostetes Web-Tool (Vercel) + herunterladbare macOS-App (Tauri). Coffee Elements ist der erste Nutzer. Phase 1 (Web-MVP) löst den Kundenbedarf direkt — Produktaufbau und Kundenfix konkurrieren nicht.

**Scope-Hinweis:** Das Vorhaben ist von „kleine Mini-App" auf „Open-Source-Produkt mit zwei Surfaces" gewachsen. Es folgt deshalb dem Plan + Status-File-Pattern (Multi-Phase, eigenes Repo) und startet im Incubator.

## In dieser Session geklärte Entscheidungen

- **Name:** Fitti
- **Stack:** React + TypeScript + Tailwind + shadcn/ui, eine Vite-App; Tauri v2 wrappt sie (Desk-Stack)
- **Default-Seitenverhältnis:** 1:1 (umschaltbar)
- **Auslieferung:** gehostetes Web-Tool + macOS-App-Download
- **Verarbeitung:** 100% client-seitig — kostenlos skalierbar, privat, offline; Resize/Padding/Komprimierung kosten Millisekunden pro Bild
- **Roadmap-Erweiterungen (alle drei eingeplant):** KI Auto-Alt-Text, Shopify-Store-Anbindung, KI Freistellen
- **Dev-Workflow:** gehärteter Desk-Stand gespiegelt — Spec-Kit, Superpowers (TDD), DeepSec (Security-Gate), RAMS (Design-Gate), Markdown-Tickets

## Architektur

**Eine Vite-App, Tauri wrappt sie — kein Monorepo.** Es gibt ein Frontend, ein Komponenten-Set, eine Verarbeitungs-Engine. `src-tauri/` lebt im selben Repo und zeigt `frontendDist` auf das Vite-`dist/`. Spiegelt die Desk-Entscheidung.

```
repo root (elatezet/fitti)
├── src/          React + TS — das einzige Frontend, 100% Browser-Code
├── src-tauri/    Rust-Shell — kommt erst in Phase 2
├── index.html
├── vite.config.ts
└── package.json
```

Das **Web-Build ist das Produkt**; die Desktop-App ist dasselbe `dist/` im nativen Fenster. Keine Business-Logik nach Rust. Tauri liefert nur native Datei-Dialoge, OS-Drag-Drop, Offline-Garantie, `.dmg`-Installer, Auto-Update.

**Platform-Adapter** isoliert den einzigen Unterschied (Datei rein/raus):

```
src/platform/
├── types.ts    PlatformAdapter-Interface
├── web.ts      Browser: <input type=file>, showSaveFilePicker / Anchor-Download
└── tauri.ts    Tauri: dialog.open(), fs.writeBinaryFile()  (Phase 2)
```

**Image-Engine: Canvas API in einem Web Worker via OffscreenCanvas** — ein gemeinsamer client-seitiger Pfad für beide Surfaces. Kein Rust-Backend (würde die Engine forken), keine WASM-Codecs in Phase 1 (optional später hinter demselben Worker-Interface für bessere WebP/AVIF-Qualität).

```
src/engine/
├── worker.ts       Worker-Entry; Jobs rein, Progress + Results raus
├── pipeline.ts     decode → fit → resize → encode pro Bild
├── decode.ts       createImageBitmap mit EXIF-Handling
├── fit.ts          Contain-Fit-Padding-Mathematik + Canvas-Compositing
├── ratio.ts        Presets/Custom + Auto-Fit-Batch-Solver
├── background.ts   weiß / custom / Edge-Pixel-Auto-Detect
├── encode.ts       WebP / JPEG / PNG, Qualitätssteuerung
└── types.ts        Job, Result, Settings, Progress
```

**Edge Cases (explizit):**
- **EXIF-Orientierung:** `createImageBitmap(blob, { imageOrientation: 'from-image' })` backt die Rotation in die Bitmap — keine manuelle Rotationsmatrix. Re-Encoding strippt EXIF → Output aufrecht ohne Orientation-Tag.
- **Speicher bei großen Batches:** seriell verarbeiten, `imageBitmap.close()` sofort nach jedem Job, eine OffscreenCanvas wiederverwenden, Decode-Dimension bei sehr großen Quellen kappen, jeden Blob streamend in die ZIP schreiben.
- **Farbprofile:** `createImageBitmap` konvertiert nach sRGB — korrekt für Shopify-Storefronts. „Profil erhalten" ist deferred.
- **Transparenz:** Canvas wird vor `drawImage` mit der Hintergrundfarbe `fillRect`-et. JPEG kann ohnehin keine Transparenz; für PNG/WebP optionaler Toggle „Transparenz erhalten" (überspringt `fillRect`). Default: opaker Hintergrund.
- **UI-Responsiveness:** alles im Worker via `OffscreenCanvas`; Main-Thread fasst keine Pixel an, friert nie ein. Worker postet Progress, `cancel` bricht ab.

**Auto-Fit-Batch (`ratio.ts`):** ermittelt ein Zielverhältnis, das alle Bilder ohne Crop und mit minimalem Gesamt-Padding aufnimmt. Default-Algorithmus: **Median-Seitenverhältnis des Batches**, auf das nächste Preset gesnappt (innerhalb Toleranz), mit Preview vor der Verarbeitung. Beantwortet die Kundenfrage „passt sich an das größte Bild an" direkt an der Quelle.

**Batch-Export:** `fflate` (~8 KB, streaming) statt JSZip — Blobs streamend in die ZIP, kein Vollpuffer im Speicher. Dateinamen aus Template: `{slug}-{index}.{ext}`, Kollisionen mit numerischem Suffix, optionaler Batch-Prefix. Der Filename-Slot ist der bewusste Hook für die spätere SEO/GEO-Slug-Funktion.

## Phasen (Pull-Modell — Tickets erst beim Phasenstart)

| Phase | Inhalt | Status |
|---|---|---|
| **1** | Web-MVP (Vercel) — Bulk-Normalisierung, Resize/Komprimierung/Format, ZIP-Export. Löst Coffee Elements vollständig. | als Nächstes |
| **2** | Tauri macOS-App — `src-tauri/` ergänzen, `tauri.ts`-Adapter, signiertes `.dmg`, GitHub Releases | offen |
| **3** | Open-Source-Release-Politur — MIT-Lizenz, README, CONTRIBUTING, Issue/PR-Templates, Landing-Page. Bild-SEO-Basics (keyword-fähige Filename-Slugs). | offen |
| **4** | KI Auto-Alt-Text — Vision-LLM erzeugt SEO/GEO-Alt-Texte + Slugs; Export als Shopify-tauglicher CSV-Sidecar. Opt-in, Bring-your-own-Key (bricht reine Offline-Garantie → klar abgegrenzt). | Roadmap |
| **5** | KI Freistellen — Hintergrundentfernung client-seitig (WASM-Segmentierungsmodell, ONNX/WebGPU). Hält die Offline-/Privacy-Identität. | Roadmap |
| **6** | Shopify-Store-Anbindung — Bilder per Admin-API ziehen, optimieren, zurückschreiben. OAuth + Shopify-App-Review. Größter UX-Hebel, schwerstes Stück → zuletzt. | Roadmap |

Reihenfolge 4–6 ist Empfehlung; bei Phase-3-Abschluss bewusst entscheiden.

### Phase 1 — Meilensteine

| # | Meilenstein | Fertig wenn |
|---|---|---|
| M1 | Scaffold | Vite + React + TS + Tailwind + shadcn/ui läuft; ESLint/Prettier/Vitest konfiguriert |
| M2 | Intake | Drag-Drop + Datei-Picker, Thumbnail-Grid, Einzel-Entfernen, Format/Größen-Validierung |
| M3 | Engine-Kern | Worker decodiert EXIF-korrekt, Contain-Fit-Padding auf festes Verhältnis, weißer BG; sichtbares Ergebnis |
| M4 | Controls | Verhältnis-Presets (1:1/4:5/4:3/3:2) + Custom + Auto-Fit-Batch; BG-Farbe + Edge-Auto-Detect; Long-Edge-Resize; Qualitäts-Slider; Format-Select |
| M5 | Batch + Progress | Ganzer Batch im Worker, Live-Progress, Cancel, Vorher/Nachher-Preview |
| M6 | Export | `fflate`-ZIP mit Template-Dateinamen; Download |
| M7 | Politur + Ship | Empty/Error-States, Responsive, COOP/COEP-Header, Vercel-Deploy |

**Komponenten (`src/components/`):** `AppShell`, `Dropzone`, `ImageGrid`/`ImageCard`, `SettingsPanel` (mit `RatioControl`, `BackgroundControl`, `ResizeControl`, `FormatControl`, `FilenameControl`), `ProcessBar`, `PreviewDialog`, `ExportButton`. State: leichtgewichtiger Zustand-Store (`src/store/`), kein Router (Single-Screen). Settings via `localStorage` persistieren.

**Entschiedene Defaults:** AVIF deferred (WebP/JPEG/PNG in Phase 1); Auto-Fit = Median-Snap; Per-Image-Overrides deferred (Batch-uniform v1); localStorage-Settings: ja; Shopify-Alt-Text-CSV: Phase 3+.

## Dev-Workflow (Desk-Härtung spiegeln)

Fitti übernimmt den mit **Desk** etablierten gehärteten Dev-Workflow — gleiches Profil (eigenes Software-Produkt, Open Source, Multi-Phase, Tauri-Stack). Der Workflow ist mit Desk bereits *gebaut*; Fitti adoptiert ihn nur — das ist günstig und macht ihn zum Standard für KOS-Software-Produkte statt zum Desk-Einzelfall.

- **Spec-Kit** (github/spec-kit): Constitution → Spec → Plan → Tasks → Code. `specify init` legt `.specify/` an (constitution.md + Templates), Per-Feature-Output in `specs/<feature>/{spec,plan,tasks}.md`. **Fast-Path für Phase 1** — dieser Plan ist faktisch Constitution + Initial-Spec; volle Per-Feature-Specs nur für nicht-triviale Features (Auto-Fit-Solver, später die KI-Phasen).
- **Claude Superpowers**: TDD-Disziplin (Red/Green/Refactor sichtbar in der Commit-History), Debugging-Methodik.
- **Vercel DeepSec**: Security-Gate vor PR-Merge (`deepsec init` → CI-Job), P0 blockiert. Für ein öffentliches OSS-Tool relevant.
- **RAMS Skill**: UI-Design-Gate auf Komponenten — passt zu Fitti als visuellem Tool.
- **Stack-Add-ons**: Vitest + Playwright, ESLint/Prettier strict, Lighthouse CI, Dependabot, axe-core.
- **Branch-Strategie**: Trunk-based + kurze Feature-Branches, Squash-Merge, Branch-Protection.
- **Tickets**: Markdown in `tickets/<status>/<YYYY-MM-DD-slug>.md` — kein Linear, keine GitHub-Issues (Desk-Konvention, hält das OSS-Repo self-contained für Contributor).
- **Per-Feature-Flow**: Discovery → Spec → Plan → Tasks → TDD-Impl → Security-Gate → Design-Gate → Merge. DoD: Akzeptanzkriterien ab, Tests grün, ESLint/Prettier/tsc grün, DeepSec kein P0, RAMS-Proof bei UI-Komponenten.

**Bewusst leichter als Desk:** Fitti ist kein Multi-Component-Design-System-Produkt. Brand-Kit bleibt schlank (Tokens + shadcn-Config, kein Token-Drift-CI-Gate, kein RAMS-Proof-Archiv). Storybook in Phase 1 weggelassen, in Phase 3 (OSS-Release) erneut prüfen.

**Repo-Struktur:**

```
elatezet/fitti/
├── .specify/           Spec-Kit-Workspace (constitution.md + Templates)
├── specs/<feature>/    spec.md / plan.md / tasks.md pro nicht-trivialem Feature
├── tickets/<status>/   Markdown-Tickets (backlog / doing / done)
├── .github/workflows/  ci.yml, security.yml, lighthouse.yml, dependabot.yml
├── docs/               architecture.md, plan.md (Kopie)
├── src/                React + TS — engine/, components/, platform/, store/, lib/
├── src-tauri/          Rust-Shell (ab Phase 2)
└── Vite/TS/Tailwind/shadcn-Config, LICENSE (MIT), CLAUDE.md, README, CONTRIBUTING
```

## Wo es lebt

> **Hinweis (Stand 2026-05-20):** Fitti wurde nach der Plan-Erstellung vom
> Incubator zu einem eigenen **Produkt-Track** promotet. Die KOS-Pfade unten
> sind überholt — der aktuelle Stand:
>
> - KOS hält nur den Pointer-Index `tracks/products/_index.md`.
> - App-Code lebt in diesem Repo (`elatezet/fitti`, MIT). Der lokale Klon
>   gehört nach `tracks/products/fitti/` und ist im KOS gitignored.
> - Projektdoku (README, plan.md, _status.md, Tickets) lebt im Produkt-Repo,
>   nicht im KOS.

**App-Code:** eigenes GitHub-Repo `elatezet/fitti` (MIT). Lokaler Klon nach `tracks/products/fitti/`, **gitignored** im KOS-Repo.

## Ausführung — Staging

1. **Erste Session (KOS-Branch `claude/coffee-elements-image-optimizer-y2W2h` → PR):** Incubator-Eintrag persistieren — `tracks/incubator/fitti/{README.md, plan.md, _status.md}`, Zeile in `tracks/incubator/_index.md` ergänzen, Cross-Link aus `tracks/clients/coffee-elements/README.md`. Das ist der KOS-Repo-Deliverable. ✅ erledigt 2026-05-20
2. **Separat:** Repo `elatezet/fitti` anlegen (GitHub-MCP der ersten Session ist auf `knowledge-os` beschränkt → User-Aktion oder eigene Session). `tracks/incubator/fitti/app/` in `.gitignore` ergänzen.
3. **Repo bootstrappen** (Desk-Reihenfolge gespiegelt, Phase 1 = Web/Vite, Tauri erst Phase 2):
   1. `specify init` — Spec-Kit-Workspace, Constitution aus diesem Plan ableiten
   2. `npm create vite@latest . -- --template react-ts` (Tauri-Wrap via `tauri init` in Phase 2)
   3. Tailwind + shadcn/ui (`npx shadcn@latest init`)
   4. Tooling: TS strict, ESLint, Prettier, Vitest, Playwright, @testing-library/react
   5. Superpowers installieren, `deepsec init`, RAMS aktivieren
   6. Doku: README, CONTRIBUTING, LICENSE (MIT), CLAUDE.md, `docs/`, plan.md-Kopie, `tickets/`
   7. CI-Workflows: ci.yml, security.yml, lighthouse.yml, dependabot.yml
4. **Phase 1 bauen** nach M1–M7, Per-Feature-Flow (Discovery → Spec → … → Merge).

Task-Tracking startet im Incubator ohne Linear-Team; ab Repo-Bootstrap laufen Tickets als Markdown im Repo (`tickets/<status>/`).

## Critical Files / wiederverwendete Patterns

- `tracks/incubator/desk/plan.md` + `desk/README.md` — kanonischer Tauri-v2-Stack + Tooling (Vitest, Playwright, ESLint, CI) zum Spiegeln
- `tracks/incubator/_index.md` — Incubator-Konventionen (README, `status: incubating`-Frontmatter, kebab-case, Tabellen-Eintrag)
- `system/workflow.md` — „Plan + Status-File Pattern", „Flat-Sibling-Konvention", „Tracks und Git-Isolation"
- `.gitignore` — Pattern fürs Gitignoren des nested App-Repos (`drawing-tool/app/`, `ai-workforce-dashboard/app/` als Präzedenz)
- `tracks/clients/coffee-elements/README.md` — Kundenkontext, erster Nutzer; neue Incubator-README verlinkt hierhin

## Verifikation

**Phase 1 end-to-end:**
1. `npm run dev` — App lädt, Single-Screen sichtbar.
2. Coffee-Elements-Produktbilder (z.B. EK43-Set, gemischte Seitenverhältnisse) per Drag-Drop einwerfen → Thumbnail-Grid.
3. 1:1, weißer Hintergrund, Long-Edge 2048, Format JPEG/WebP wählen → Batch verarbeiten.
4. Vorher/Nachher prüfen: alle Outputs exakt quadratisch, **kein Crop** (ganzes Produkt sichtbar), Padding zentriert in der gewählten Farbe.
5. ZIP exportieren → Dateinamen korrekt, alle Bilder enthalten.
6. Auto-Fit-Batch testen: gemischter Batch → ein ermitteltes Verhältnis, Preview plausibel.
7. Stresstest: ~50–100 große Bilder → kein UI-Freeze, kein OOM, Progress + Cancel funktionieren.

**Unit-Tests (Vitest):** `fit.ts` (Padding-Mathematik, No-Crop-Invariante), `ratio.ts` (Auto-Fit-Solver), `slug.ts`, `background.ts` (Edge-Detection).

**Gegen den echten Shop:** optimierte Bilder in den Shopify-Store laden (Shopify-MCP verfügbar) und im Produktview prüfen, dass der weiße Rahmen über alle Produkte konsistent ist.
