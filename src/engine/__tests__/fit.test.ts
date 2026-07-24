import { describe, expect, it } from 'vitest';
import { computeFit } from '../fit';

describe('computeFit', () => {
  it('produces a canvas at the requested aspect ratio', () => {
    const fit = computeFit(800, 600, 1, 2048);
    expect(fit.canvasW).toBe(2048);
    expect(fit.canvasH).toBe(2048);
  });

  it('never crops the source — drawn box always fits the canvas', () => {
    const cases: Array<[number, number, number]> = [
      [800, 600, 1],
      [600, 800, 1],
      [1920, 1080, 1],
      [1000, 1000, 4 / 5],
      [300, 1200, 3 / 2],
      [4000, 200, 4 / 3],
    ];
    for (const [w, h, aspect] of cases) {
      const fit = computeFit(w, h, aspect, 2048);
      expect(fit.drawW).toBeLessThanOrEqual(fit.canvasW);
      expect(fit.drawH).toBeLessThanOrEqual(fit.canvasH);
    }
  });

  it('preserves the source aspect ratio while drawing', () => {
    const fit = computeFit(800, 600, 1, 2048);
    expect(fit.drawW / fit.drawH).toBeCloseTo(800 / 600, 1);
  });

  it('centres the drawn image inside the canvas', () => {
    const fit = computeFit(800, 600, 1, 2048);
    expect(fit.drawX).toBe(Math.round((fit.canvasW - fit.drawW) / 2));
    expect(fit.drawY).toBe(Math.round((fit.canvasH - fit.drawH) / 2));
  });

  it('keeps the source resolution when maxLongEdge is 0', () => {
    const fit = computeFit(1200, 900, 1, 0);
    expect(fit.canvasW).toBe(1200);
    expect(fit.canvasH).toBe(1200);
    expect(fit.drawW).toBe(1200);
    expect(fit.drawH).toBe(900);
  });

  it('honours portrait target ratios', () => {
    const fit = computeFit(1000, 1000, 4 / 5, 2000);
    expect(fit.canvasH).toBe(2000);
    expect(fit.canvasW).toBe(1600);
  });

  it('fills the canvas without padding when the target matches the source aspect', () => {
    // 'original' ratio mode: targetAspect = srcW / srcH
    const fit = computeFit(4000, 3000, 4000 / 3000, 2048);
    expect(fit.canvasW).toBe(2048);
    expect(fit.canvasH).toBe(1536);
    expect(fit.drawW).toBe(2048);
    expect(fit.drawH).toBe(1536);
    expect(fit.drawX).toBe(0);
    expect(fit.drawY).toBe(0);
  });

  it('rejects invalid input', () => {
    expect(() => computeFit(0, 100, 1, 100)).toThrow();
    expect(() => computeFit(100, 0, 1, 100)).toThrow();
    expect(() => computeFit(100, 100, 0, 100)).toThrow();
  });
});
