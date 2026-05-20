export interface FitBox {
  /** Output canvas dimensions. */
  canvasW: number;
  canvasH: number;
  /** Dimensions the source is drawn at (contain-fit, never cropped). */
  drawW: number;
  drawH: number;
  /** Top-left offset of the drawn source inside the canvas. */
  drawX: number;
  drawY: number;
}

/**
 * Contain-fit a source image into a canvas of a target aspect ratio.
 *
 * The full source is always visible — empty space becomes centred padding,
 * the image is never cropped. This is the core invariant of Fitti:
 * `drawW <= canvasW` and `drawH <= canvasH` always hold.
 *
 * @param srcW         source width in px (> 0)
 * @param srcH         source height in px (> 0)
 * @param targetAspect desired canvas aspect ratio, width / height (> 0)
 * @param maxLongEdge  longest canvas edge in px; 0 keeps the source resolution
 */
export function computeFit(
  srcW: number,
  srcH: number,
  targetAspect: number,
  maxLongEdge: number,
): FitBox {
  if (!(srcW > 0) || !(srcH > 0)) {
    throw new Error('Source dimensions must be positive');
  }
  if (!(targetAspect > 0)) {
    throw new Error('Target aspect ratio must be positive');
  }

  let canvasW: number;
  let canvasH: number;

  if (maxLongEdge > 0) {
    if (targetAspect >= 1) {
      canvasW = maxLongEdge;
      canvasH = Math.max(1, Math.round(maxLongEdge / targetAspect));
    } else {
      canvasH = maxLongEdge;
      canvasW = Math.max(1, Math.round(maxLongEdge * targetAspect));
    }
  } else {
    // Keep source resolution: smallest canvas at the target aspect
    // that fully contains the source without scaling it.
    const srcAspect = srcW / srcH;
    if (srcAspect > targetAspect) {
      canvasW = srcW;
      canvasH = Math.max(1, Math.round(srcW / targetAspect));
    } else {
      canvasH = srcH;
      canvasW = Math.max(1, Math.round(srcH * targetAspect));
    }
  }

  const scale = Math.min(canvasW / srcW, canvasH / srcH);
  const drawW = Math.max(1, Math.round(srcW * scale));
  const drawH = Math.max(1, Math.round(srcH * scale));
  const drawX = Math.round((canvasW - drawW) / 2);
  const drawY = Math.round((canvasH - drawH) / 2);

  return { canvasW, canvasH, drawW, drawH, drawX, drawY };
}
