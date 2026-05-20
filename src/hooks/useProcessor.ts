import { useCallback, useEffect, useRef } from 'react';
import { resolveAspect } from '../engine/ratio';
import type { ProcessRequest, WorkerEvent } from '../engine/types';
import { useStore } from '../store/store';

/**
 * Owns the processing Web Worker and bridges its events into the store.
 * The main thread never touches pixels — the UI cannot freeze.
 */
export function useProcessor() {
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    const worker = new Worker(new URL('../engine/worker.ts', import.meta.url), {
      type: 'module',
    });
    workerRef.current = worker;

    worker.onmessage = (event: MessageEvent<WorkerEvent>) => {
      const message = event.data;
      const store = useStore.getState();
      switch (message.type) {
        case 'progress':
          store.reportProgress(message.completed, message.total, message.currentName);
          break;
        case 'result':
          store.pushResult({
            ...message.result,
            url: URL.createObjectURL(message.result.blob),
          });
          break;
        case 'error':
          store.pushError({ name: message.name, message: message.message });
          break;
        case 'done':
          store.finishProcessing();
          break;
      }
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const start = useCallback(() => {
    const worker = workerRef.current;
    const { sources, settings, beginProcessing } = useStore.getState();
    if (!worker || sources.length === 0) return;

    const aspects = sources.map((s) => s.width / s.height);
    const targetAspect = resolveAspect(
      settings.ratio,
      settings.customW,
      settings.customH,
      aspects,
    );

    beginProcessing();
    const request: ProcessRequest = {
      type: 'process',
      jobs: sources.map((s) => ({ id: s.id, name: s.name, file: s.file })),
      settings,
      targetAspect,
    };
    worker.postMessage(request);
  }, []);

  const cancel = useCallback(() => {
    workerRef.current?.postMessage({ type: 'cancel' });
  }, []);

  return { start, cancel };
}
