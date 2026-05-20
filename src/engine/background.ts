function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

/** Convert an RGB triple to a `#rrggbb` hex string. */
export function rgbToHex(r: number, g: number, b: number): string {
  const h = (n: number) => clampByte(n).toString(16).padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}

/**
 * Average colour of the outermost pixel ring of an image.
 * Used by the "auto" background mode to blend padding into the photo's
 * backdrop instead of forcing pure white.
 */
export function detectEdgeColor(
  data: Uint8ClampedArray,
  width: number,
  height: number,
): string {
  if (width < 1 || height < 1) return '#ffffff';

  let r = 0;
  let g = 0;
  let b = 0;
  let count = 0;

  const sample = (x: number, y: number) => {
    const i = (y * width + x) * 4;
    const alpha = data[i + 3] / 255;
    r += data[i] * alpha + 255 * (1 - alpha);
    g += data[i + 1] * alpha + 255 * (1 - alpha);
    b += data[i + 2] * alpha + 255 * (1 - alpha);
    count++;
  };

  for (let x = 0; x < width; x++) {
    sample(x, 0);
    if (height > 1) sample(x, height - 1);
  }
  for (let y = 1; y < height - 1; y++) {
    sample(0, y);
    if (width > 1) sample(width - 1, y);
  }

  if (count === 0) return '#ffffff';
  return rgbToHex(r / count, g / count, b / count);
}
