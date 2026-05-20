/**
 * Isolates the only real difference between the web and desktop surfaces:
 * getting files in and saving files out. Phase 2 adds a `tauri.ts` adapter
 * behind this same interface — no engine or UI code changes.
 */
export interface PlatformAdapter {
  name: 'web' | 'tauri';
  /** Open a native file picker for images. */
  pickFiles(): Promise<File[]>;
  /** Persist a blob to disk under the suggested name. */
  saveFile(blob: Blob, suggestedName: string): Promise<void>;
}
