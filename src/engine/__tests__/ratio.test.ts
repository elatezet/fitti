import { describe, expect, it } from 'vitest';
import { autoFitAspect, presetAspect, resolveAspect } from '../ratio';

describe('presetAspect', () => {
  it('computes the aspect ratio of each preset', () => {
    expect(presetAspect('1:1')).toBe(1);
    expect(presetAspect('4:5')).toBeCloseTo(0.8);
    expect(presetAspect('4:3')).toBeCloseTo(1.333, 2);
    expect(presetAspect('3:2')).toBeCloseTo(1.5);
  });
});

describe('autoFitAspect', () => {
  it('snaps a near-square batch onto 1:1', () => {
    const fit = autoFitAspect([1.02, 0.98, 1.0, 1.05]);
    expect(fit.snappedTo).toBe('1:1');
    expect(fit.aspect).toBe(1);
  });

  it('uses the raw median when no preset is close enough', () => {
    const fit = autoFitAspect([2.4, 2.5, 2.6]);
    expect(fit.snappedTo).toBeNull();
    expect(fit.aspect).toBeCloseTo(2.5);
  });

  it('falls back to 1:1 for an empty batch', () => {
    expect(autoFitAspect([]).aspect).toBe(1);
  });

  it('ignores NaN and non-positive values', () => {
    expect(autoFitAspect([Number.NaN, 0, -1, 1, 1]).aspect).toBe(1);
  });
});

describe('resolveAspect', () => {
  it('resolves a named preset', () => {
    expect(resolveAspect('3:2', 1, 1, [])).toBeCloseTo(1.5);
  });

  it('resolves a custom ratio', () => {
    expect(resolveAspect('custom', 16, 9, [])).toBeCloseTo(16 / 9);
  });

  it('defaults a degenerate custom ratio to 1', () => {
    expect(resolveAspect('custom', 0, 0, [])).toBe(1);
  });

  it('resolves auto from the source batch', () => {
    expect(resolveAspect('auto', 1, 1, [0.79, 0.81, 0.8])).toBeCloseTo(0.8);
  });

  it('resolves original to null (per-image aspect)', () => {
    expect(resolveAspect('original', 1, 1, [0.8, 1.5])).toBeNull();
  });
});
