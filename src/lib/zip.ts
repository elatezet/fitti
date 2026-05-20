import { zip } from 'fflate';
import type { ProcessedImage } from '../engine/types';

/**
 * Bundle processed images into a ZIP archive.
 * Stored without recompression — the images are already compressed, so
 * deflate would only burn CPU for no size gain.
 */
export async function buildZip(images: ProcessedImage[]): Promise<Blob> {
  const entries: Record<string, [Uint8Array, { level: 0 }]> = {};
  for (const image of images) {
    const bytes = new Uint8Array(await image.blob.arrayBuffer());
    entries[image.outName] = [bytes, { level: 0 }];
  }

  return new Promise<Blob>((resolve, reject) => {
    zip(entries, (err, data) => {
      if (err) reject(err);
      else resolve(new Blob([data], { type: 'application/zip' }));
    });
  });
}
