/**
 * Decode an image blob to an ImageBitmap with EXIF orientation baked in.
 *
 * `imageOrientation: 'from-image'` applies the camera rotation tag during
 * decode, so the engine never needs a manual rotation matrix and the
 * re-encoded output is always upright with no orientation metadata.
 */
export async function decodeImage(blob: Blob): Promise<ImageBitmap> {
  return createImageBitmap(blob, { imageOrientation: 'from-image' });
}
