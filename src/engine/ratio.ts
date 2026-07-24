import { RATIO_PRESETS, type RatioMode, type RatioPresetKey } from './types';

/** Aspect ratio (w/h) of a named preset. */
export function presetAspect(key: RatioPresetKey): number {
  const p = RATIO_PRESETS[key];
  return p.w / p.h;
}

export interface AutoFit {
  /** Resolved aspect ratio (w/h). */
  aspect: number;
  /** Human-readable label. */
  label: string;
  /** Preset the median snapped to, or null if a custom median is used. */
  snappedTo: RatioPresetKey | null;
}

/** Relative tolerance for snapping the batch median onto a preset. */
const SNAP_TOLERANCE = 0.06;

/**
 * Pick a single aspect ratio for a mixed batch: the median of all source
 * aspect ratios, snapped to the nearest preset when within tolerance.
 *
 * Answers the customer question "does the frame adapt to the images?" at the
 * source — one consistent ratio, no crop, minimal total padding.
 */
export function autoFitAspect(sourceAspects: number[]): AutoFit {
  const valid = sourceAspects.filter((a) => a > 0 && Number.isFinite(a));
  if (valid.length === 0) {
    return { aspect: 1, label: '1:1', snappedTo: '1:1' };
  }

  const sorted = [...valid].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const median =
    sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];

  let best: RatioPresetKey | null = null;
  let bestDiff = Infinity;
  for (const key of Object.keys(RATIO_PRESETS) as RatioPresetKey[]) {
    const diff = Math.abs(presetAspect(key) - median) / median;
    if (diff < bestDiff) {
      bestDiff = diff;
      best = key;
    }
  }

  if (best && bestDiff <= SNAP_TOLERANCE) {
    return { aspect: presetAspect(best), label: best, snappedTo: best };
  }
  return { aspect: median, label: `${median.toFixed(2)} : 1`, snappedTo: null };
}

/**
 * Collapse a ratio setting to a concrete aspect ratio (w/h).
 * Returns null for 'original': each image keeps its own aspect ratio.
 */
export function resolveAspect(
  mode: RatioMode,
  customW: number,
  customH: number,
  sourceAspects: number[],
): number | null {
  if (mode === 'original') {
    return null;
  }
  if (mode === 'custom') {
    return customW > 0 && customH > 0 ? customW / customH : 1;
  }
  if (mode === 'auto') {
    return autoFitAspect(sourceAspects).aspect;
  }
  return presetAspect(mode);
}
