import { computeFit } from './fit';
import { decodeImage } from './decode';
import { encodeCanvas } from './encode';
import { detectEdgeColor } from './background';
import type { OutputFormat, Settings, WorkerResult } from './types';

/** Whether a format can store an alpha channel. */
export function supportsTransparency(format: OutputFormat): boolean {
  return format === 'image/png' || format === 'image/webp';
}

/** Sample the source's edge colour for the "auto" background mode. */
function sampleEdgeColor(bitmap: ImageBitmap): string {
  const maxDim = 64;
  const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const probe = new OffscreenCanvas(w, h);
  const ctx = probe.getContext('2d');
  if (!ctx) return '#ffffff';
  ctx.drawImage(bitmap, 0, 0, w, h);
  return detectEdgeColor(ctx.getImageData(0, 0, w, h).data, w, h);
}

function resolveBackground(settings: Settings, bitmap: ImageBitmap): string {
  switch (settings.background) {
    case 'white':
      return '#ffffff';
    case 'custom':
      return settings.backgroundColor || '#ffffff';
    case 'auto':
      return sampleEdgeColor(bitmap);
  }
}

/**
 * Process a single image: decode → contain-fit onto a padded canvas → encode.
 * The OffscreenCanvas is reused across the batch to keep memory flat.
 */
export async function processImage(
  job: { id: string; name: string; file: File },
  settings: Settings,
  targetAspect: number | null,
  canvas: OffscreenCanvas,
): Promise<WorkerResult> {
  const bitmap = await decodeImage(job.file);
  try {
    const aspect = targetAspect ?? bitmap.width / bitmap.height;
    const fit = computeFit(bitmap.width, bitmap.height, aspect, settings.maxLongEdge);
    canvas.width = fit.canvasW;
    canvas.height = fit.canvasH;

    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D canvas context unavailable');

    ctx.clearRect(0, 0, fit.canvasW, fit.canvasH);

    const keepAlpha = settings.preserveTransparency && supportsTransparency(settings.format);
    if (!keepAlpha) {
      ctx.fillStyle = resolveBackground(settings, bitmap);
      ctx.fillRect(0, 0, fit.canvasW, fit.canvasH);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bitmap, fit.drawX, fit.drawY, fit.drawW, fit.drawH);

    const blob = await encodeCanvas(canvas, settings.format, settings.quality);
    return {
      id: job.id,
      sourceName: job.name,
      outName: job.name,
      blob,
      width: fit.canvasW,
      height: fit.canvasH,
      sourceSize: job.file.size,
      outputSize: blob.size,
    };
  } finally {
    bitmap.close();
  }
}
