export type Lang = 'en' | 'de';

const en = {
  /* Header / shell */
  tagline: 'Bulk image optimizer for Shopify',
  githubLabel: 'Open source',
  helpAria: 'Help',
  langAria: 'Language',
  themeToDark: 'Switch to dark mode',
  themeToLight: 'Switch to light mode',
  footer: '100% client-side — your images never leave your browser.',

  /* App */
  imageCount: (n: number) => `${n} image${n === 1 ? '' : 's'}`,
  processedNote: (n: number) => ` · ${n} processed`,
  clearAll: 'Clear all',
  errorSummary: (n: number, names: string) =>
    `${n} image${n === 1 ? '' : 's'} could not be processed: ${names}`,
  reprocess: 'Re-process',
  processButton: (n: number) => `Process ${n} image${n === 1 ? '' : 's'}`,
  processingShort: 'Processing…',

  /* Dropzone */
  dropTitle: 'Drop your product images here',
  dropTitleCompact: 'Add more images',
  dropHint:
    'or click to browse — JPG, PNG, WebP. Nothing is uploaded, everything runs in your browser.',

  /* Image card */
  previewAria: (name: string) => `Preview ${name}`,
  removeAria: (name: string) => `Remove ${name}`,

  /* Process bar */
  processingProgress: (done: number, total: number) => `Processing… ${done}/${total}`,
  cancel: 'Cancel',

  /* Settings panel */
  settingsTitle: 'Settings',
  reset: 'Reset',

  /* Ratio control */
  ratioLabel: 'Aspect ratio',
  ratioSquare: '1:1 — Square',
  ratioPortrait: '4:5 — Portrait',
  ratioLandscape43: '4:3 — Landscape',
  ratioLandscape32: '3:2 — Landscape',
  ratioOriginal: 'Original — keep as is',
  ratioAuto: 'Auto-fit batch',
  ratioCustom: 'Custom…',
  ratioHintOriginal: 'Each image keeps its own aspect ratio — resize and compress only, no padding.',
  ratioHintAuto: 'Picks one ratio that fits the whole batch — no crop, minimal padding.',
  ratioHintStandard: '1:1 is the Shopify product-image standard.',
  customWidthAria: 'Custom width',
  customHeightAria: 'Custom height',

  /* Resize control */
  longestEdgeLabel: 'Longest edge',
  resizeHint: "Shopify recommends 2048 px. 'Original' keeps the source resolution and only pads.",
  sizeOriginal: 'Original',

  /* Background control */
  bgLabel: 'Padding background',
  bgHintAuto: 'Samples the photo edge so padding blends in.',
  bgWhite: 'White',
  bgAuto: 'Auto',
  bgCustom: 'Custom',
  bgColorAria: 'Background colour',
  keepTransparency: 'Keep transparency (skip background fill)',

  /* Format control */
  formatLabel: 'Output format',
  formatJpeg: 'JPEG — smallest, no transparency',
  formatWebp: 'WebP — small, supports transparency',
  formatPng: 'PNG — lossless, largest',
  qualityLabel: (pct: number) => `Quality — ${pct}%`,
  qualityAria: 'Encoder quality',

  /* Filename control */
  filenameLabel: 'Filename template',
  filenameHint: (preview: string) => `Tokens: {slug} {index} {n}  ·  e.g. ${preview}`,
  filenameTemplateAria: 'Filename template',
  filenamePrefixAria: 'Filename prefix',
  filenamePrefixPlaceholder: 'Optional prefix',

  /* Export */
  packingZip: 'Packing ZIP…',
  downloadButton: (n: number) => `Download ${n} image${n === 1 ? '' : 's'}`,
  totalSize: (size: string) => `${size} total`,
  exportFailed: 'Export failed',

  /* Preview dialog */
  previewCompared: 'Source compared with the processed output.',
  previewSourceOnly: 'Source image.',
  previewSourceCaption: (w: number, h: number, size: string) => `Source · ${w}×${h} · ${size}`,
  previewOutputCaption: (w: number, h: number, size: string, delta: string) =>
    `Output · ${w}×${h} · ${size} (${delta})`,

  /* Dialog */
  closeAria: 'Close',

  /* Help dialog */
  helpTitle: 'How Fitti works',
  helpStep1Title: 'Add images',
  helpStep1Body:
    'Drop product photos onto the page or click to browse. JPG, PNG and WebP are supported.',
  helpStep2Title: 'Choose an aspect ratio',
  helpStep2Body:
    'Pick a fixed ratio like 1:1, or let auto-fit find one ratio for the whole batch. Nothing is ever cropped.',
  helpStep3Title: 'Set the output',
  helpStep3Body:
    'Choose the padding background, a maximum edge length, the file format and quality.',
  helpStep4Title: 'Process & download the ZIP',
  helpStep4Body: 'Run the batch and download every optimized image as a single ZIP file.',
  helpClientNote:
    'Every image is processed on your own device. Nothing is uploaded — Fitti works fully offline.',
};

export type Strings = typeof en;

const de: Strings = {
  /* Header / shell */
  tagline: 'Bulk-Bildoptimierer für Shopify',
  githubLabel: 'Open Source',
  helpAria: 'Hilfe',
  langAria: 'Sprache',
  themeToDark: 'Zum dunklen Modus wechseln',
  themeToLight: 'Zum hellen Modus wechseln',
  footer: '100% im Browser — deine Bilder verlassen den Browser nie.',

  /* App */
  imageCount: (n) => `${n} Bild${n === 1 ? '' : 'er'}`,
  processedNote: (n) => ` · ${n} verarbeitet`,
  clearAll: 'Alle entfernen',
  errorSummary: (n, names) =>
    `${n} Bild${n === 1 ? '' : 'er'} konnte${n === 1 ? '' : 'n'} nicht verarbeitet werden: ${names}`,
  reprocess: 'Erneut verarbeiten',
  processButton: (n) => `${n} Bild${n === 1 ? '' : 'er'} verarbeiten`,
  processingShort: 'Verarbeitung…',

  /* Dropzone */
  dropTitle: 'Produktbilder hier ablegen',
  dropTitleCompact: 'Weitere Bilder hinzufügen',
  dropHint:
    'oder klicken zum Auswählen — JPG, PNG, WebP. Nichts wird hochgeladen, alles läuft im Browser.',

  /* Image card */
  previewAria: (name) => `Vorschau ${name}`,
  removeAria: (name) => `${name} entfernen`,

  /* Process bar */
  processingProgress: (done, total) => `Verarbeitung… ${done}/${total}`,
  cancel: 'Abbrechen',

  /* Settings panel */
  settingsTitle: 'Einstellungen',
  reset: 'Zurücksetzen',

  /* Ratio control */
  ratioLabel: 'Seitenverhältnis',
  ratioSquare: '1:1 — Quadrat',
  ratioPortrait: '4:5 — Hochformat',
  ratioLandscape43: '4:3 — Querformat',
  ratioLandscape32: '3:2 — Querformat',
  ratioOriginal: 'Original – unverändert lassen',
  ratioAuto: 'Auto-Anpassung Batch',
  ratioCustom: 'Benutzerdefiniert…',
  ratioHintOriginal:
    'Jedes Bild behält sein eigenes Seitenverhältnis – nur skalieren und komprimieren, kein Padding.',
  ratioHintAuto:
    'Wählt ein Verhältnis, das den ganzen Batch aufnimmt — kein Crop, minimales Padding.',
  ratioHintStandard: '1:1 ist der Shopify-Standard für Produktbilder.',
  customWidthAria: 'Benutzerdefinierte Breite',
  customHeightAria: 'Benutzerdefinierte Höhe',

  /* Resize control */
  longestEdgeLabel: 'Längste Kante',
  resizeHint:
    "Shopify empfiehlt 2048 px. 'Original' behält die Quellauflösung und füllt nur auf.",
  sizeOriginal: 'Original',

  /* Background control */
  bgLabel: 'Padding-Hintergrund',
  bgHintAuto: 'Nimmt die Bildkante als Probe, damit sich das Padding einfügt.',
  bgWhite: 'Weiß',
  bgAuto: 'Auto',
  bgCustom: 'Eigene',
  bgColorAria: 'Hintergrundfarbe',
  keepTransparency: 'Transparenz behalten (kein Hintergrund)',

  /* Format control */
  formatLabel: 'Ausgabeformat',
  formatJpeg: 'JPEG — am kleinsten, keine Transparenz',
  formatWebp: 'WebP — klein, mit Transparenz',
  formatPng: 'PNG — verlustfrei, am größten',
  qualityLabel: (pct) => `Qualität — ${pct}%`,
  qualityAria: 'Encoder-Qualität',

  /* Filename control */
  filenameLabel: 'Dateinamen-Vorlage',
  filenameHint: (preview) => `Tokens: {slug} {index} {n}  ·  z. B. ${preview}`,
  filenameTemplateAria: 'Dateinamen-Vorlage',
  filenamePrefixAria: 'Dateinamen-Präfix',
  filenamePrefixPlaceholder: 'Optionaler Präfix',

  /* Export */
  packingZip: 'ZIP wird gepackt…',
  downloadButton: (n) => `${n} Bild${n === 1 ? '' : 'er'} herunterladen`,
  totalSize: (size) => `${size} gesamt`,
  exportFailed: 'Export fehlgeschlagen',

  /* Preview dialog */
  previewCompared: 'Quelle im Vergleich mit der verarbeiteten Ausgabe.',
  previewSourceOnly: 'Quellbild.',
  previewSourceCaption: (w, h, size) => `Quelle · ${w}×${h} · ${size}`,
  previewOutputCaption: (w, h, size, delta) => `Ausgabe · ${w}×${h} · ${size} (${delta})`,

  /* Dialog */
  closeAria: 'Schließen',

  /* Help dialog */
  helpTitle: 'So funktioniert Fitti',
  helpStep1Title: 'Bilder hinzufügen',
  helpStep1Body:
    'Produktfotos auf die Seite ziehen oder zum Auswählen klicken. JPG, PNG und WebP werden unterstützt.',
  helpStep2Title: 'Seitenverhältnis wählen',
  helpStep2Body:
    'Ein festes Verhältnis wie 1:1 wählen oder die Auto-Anpassung ein Verhältnis für den ganzen Batch finden lassen. Es wird nie zugeschnitten.',
  helpStep3Title: 'Ausgabe einstellen',
  helpStep3Body:
    'Padding-Hintergrund, maximale Kantenlänge, Dateiformat und Qualität festlegen.',
  helpStep4Title: 'Verarbeiten & ZIP laden',
  helpStep4Body:
    'Den Batch verarbeiten und alle optimierten Bilder als ein einziges ZIP herunterladen.',
  helpClientNote:
    'Jedes Bild wird auf deinem eigenen Gerät verarbeitet. Nichts wird hochgeladen — Fitti läuft vollständig offline.',
};

export const tables: Record<Lang, Strings> = { en, de };

/** Initial UI language derived from the browser, defaulting to English. */
export function getInitialLanguage(): Lang {
  if (typeof navigator !== 'undefined' && navigator.language) {
    return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en';
  }
  return 'en';
}
