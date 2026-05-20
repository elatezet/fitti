import type { OutputFormat } from './types';

/** Encode an OffscreenCanvas to a compressed image blob. */
export async function encodeCanvas(
  canvas: OffscreenCanvas,
  format: OutputFormat,
  quality: number,
): Promise<Blob> {
  // PNG is lossless — the quality argument is ignored by the encoder.
  const options: ImageEncodeOptions =
    format === 'image/png' ? { type: format } : { type: format, quality };
  const blob = await canvas.convertToBlob(options);
  if (!blob) throw new Error('Encoding failed');
  return blob;
}
