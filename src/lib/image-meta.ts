export interface ImageMeta {
  width: number;
  height: number;
}

const ACCEPTED = /^image\/(jpeg|png|webp|avif|gif|bmp)$/;
/** Reject absurdly large files early (512 MB). */
const MAX_BYTES = 512 * 1024 * 1024;

export function isAcceptedImage(file: File): boolean {
  return ACCEPTED.test(file.type) && file.size > 0 && file.size <= MAX_BYTES;
}

/**
 * Read the oriented pixel dimensions of an image file.
 * Uses the same EXIF-orientation handling as the processing engine so the
 * thumbnail and the auto-fit calculation agree with the final output.
 */
export async function readImageMeta(file: File): Promise<ImageMeta> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const meta = { width: bitmap.width, height: bitmap.height };
  bitmap.close();
  return meta;
}
