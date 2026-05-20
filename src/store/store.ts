import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  DEFAULT_SETTINGS,
  type ProcessedImage,
  type Settings,
  type SourceImage,
} from '../engine/types';
import { isAcceptedImage, readImageMeta } from '../lib/image-meta';
import { uid } from '../lib/utils';

export type ProcessStatus = 'idle' | 'processing' | 'done';

export interface ProcessError {
  name: string;
  message: string;
}

export interface AddReport {
  added: number;
  rejected: number;
}

interface FittiState {
  sources: SourceImage[];
  settings: Settings;
  results: ProcessedImage[];
  status: ProcessStatus;
  progress: { completed: number; total: number; currentName: string };
  errors: ProcessError[];

  addFiles: (files: File[]) => Promise<AddReport>;
  removeSource: (id: string) => void;
  clearSources: () => void;

  updateSettings: (patch: Partial<Settings>) => void;
  resetSettings: () => void;

  beginProcessing: () => void;
  reportProgress: (completed: number, total: number, currentName: string) => void;
  pushResult: (result: ProcessedImage) => void;
  pushError: (error: ProcessError) => void;
  finishProcessing: () => void;
  clearResults: () => void;
}

export const useStore = create<FittiState>()(
  persist(
    (set, get) => ({
      sources: [],
      settings: DEFAULT_SETTINGS,
      results: [],
      status: 'idle',
      progress: { completed: 0, total: 0, currentName: '' },
      errors: [],

      async addFiles(files) {
        const existing = new Set(get().sources.map((s) => `${s.name}:${s.size}`));
        const accepted: SourceImage[] = [];
        let rejected = 0;

        for (const file of files) {
          if (!isAcceptedImage(file) || existing.has(`${file.name}:${file.size}`)) {
            rejected += 1;
            continue;
          }
          try {
            const meta = await readImageMeta(file);
            existing.add(`${file.name}:${file.size}`);
            accepted.push({
              id: uid(),
              file,
              name: file.name,
              width: meta.width,
              height: meta.height,
              size: file.size,
              url: URL.createObjectURL(file),
            });
          } catch {
            rejected += 1;
          }
        }

        if (accepted.length > 0) {
          set((state) => ({ sources: [...state.sources, ...accepted] }));
        }
        return { added: accepted.length, rejected };
      },

      removeSource(id) {
        set((state) => {
          const target = state.sources.find((s) => s.id === id);
          if (target) URL.revokeObjectURL(target.url);
          return { sources: state.sources.filter((s) => s.id !== id) };
        });
      },

      clearSources() {
        for (const source of get().sources) URL.revokeObjectURL(source.url);
        set({ sources: [] });
      },

      updateSettings(patch) {
        set((state) => ({ settings: { ...state.settings, ...patch } }));
      },

      resetSettings() {
        set({ settings: DEFAULT_SETTINGS });
      },

      beginProcessing() {
        get().clearResults();
        set({
          status: 'processing',
          errors: [],
          progress: { completed: 0, total: get().sources.length, currentName: '' },
        });
      },

      reportProgress(completed, total, currentName) {
        set({ progress: { completed, total, currentName } });
      },

      pushResult(result) {
        set((state) => ({ results: [...state.results, result] }));
      },

      pushError(error) {
        set((state) => ({ errors: [...state.errors, error] }));
      },

      finishProcessing() {
        set({ status: 'done' });
      },

      clearResults() {
        for (const result of get().results) URL.revokeObjectURL(result.url);
        set({ results: [], status: 'idle', errors: [] });
      },
    }),
    {
      name: 'fitti-settings',
      partialize: (state) => ({ settings: state.settings }),
    },
  ),
);
