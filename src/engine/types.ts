/** Fixed aspect-ratio presets (width : height). */
export const RATIO_PRESETS = {
  '1:1': { w: 1, h: 1 },
  '4:5': { w: 4, h: 5 },
  '4:3': { w: 4, h: 3 },
  '3:2': { w: 3, h: 2 },
} as const;

export type RatioPresetKey = keyof typeof RATIO_PRESETS;
export type RatioMode = RatioPresetKey | 'custom' | 'auto' | 'original';

export type OutputFormat = 'image/jpeg' | 'image/webp' | 'image/png';
export type BackgroundMode = 'white' | 'custom' | 'auto';

/** All user-controllable processing parameters. Persisted to localStorage. */
export interface Settings {
  ratio: RatioMode;
  customW: number;
  customH: number;
  background: BackgroundMode;
  backgroundColor: string;
  /** Longest output edge in px. 0 keeps the source resolution. */
  maxLongEdge: number;
  /** Encoder quality, 0..1. Ignored for PNG. */
  quality: number;
  format: OutputFormat;
  preserveTransparency: boolean;
  /** Filename template. Tokens: {slug} {index} {n}. */
  filenameTemplate: string;
  filenamePrefix: string;
}

export const DEFAULT_SETTINGS: Settings = {
  ratio: '1:1',
  customW: 1,
  customH: 1,
  background: 'white',
  backgroundColor: '#ffffff',
  maxLongEdge: 2048,
  quality: 0.85,
  format: 'image/jpeg',
  preserveTransparency: false,
  filenameTemplate: '{slug}-{index}',
  filenamePrefix: '',
};

/** A source image queued for processing (lives on the main thread). */
export interface SourceImage {
  id: string;
  file: File;
  name: string;
  width: number;
  height: number;
  size: number;
  /** Object URL for thumbnail display. */
  url: string;
}

/** A finished image returned from the worker. */
export interface ProcessedImage {
  id: string;
  sourceName: string;
  outName: string;
  blob: Blob;
  url: string;
  width: number;
  height: number;
  sourceSize: number;
  outputSize: number;
}

/* ---- Worker message protocol ---- */

export interface ProcessRequest {
  type: 'process';
  jobs: { id: string; name: string; file: File }[];
  settings: Settings;
  /** Resolved target aspect ratio (w/h) — auto/custom already collapsed.
   *  null = keep each source's own aspect ratio (no padding). */
  targetAspect: number | null;
}
export interface CancelRequest {
  type: 'cancel';
}
export type WorkerRequest = ProcessRequest | CancelRequest;

export interface WorkerResult {
  id: string;
  sourceName: string;
  outName: string;
  blob: Blob;
  width: number;
  height: number;
  sourceSize: number;
  outputSize: number;
}

export type WorkerEvent =
  | { type: 'progress'; completed: number; total: number; currentName: string }
  | { type: 'result'; result: WorkerResult }
  | { type: 'error'; id: string | null; name: string; message: string }
  | { type: 'done' };
