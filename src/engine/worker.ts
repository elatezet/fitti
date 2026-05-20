/// <reference lib="webworker" />
import { processImage } from './pipeline';
import { buildFilename, dedupeName } from '../lib/slug';
import type { WorkerEvent, WorkerRequest } from './types';

const ctx = self as unknown as DedicatedWorkerGlobalScope;

let cancelled = false;

function post(message: WorkerEvent): void {
  ctx.postMessage(message);
}

ctx.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const message = event.data;

  if (message.type === 'cancel') {
    cancelled = true;
    return;
  }
  if (message.type !== 'process') return;

  cancelled = false;
  const { jobs, settings, targetAspect } = message;
  const total = jobs.length;

  // One reused canvas for the whole batch — memory stays flat.
  const canvas = new OffscreenCanvas(1, 1);
  const usedNames = new Set<string>();

  for (let i = 0; i < jobs.length; i++) {
    if (cancelled) break;
    const job = jobs[i];
    post({ type: 'progress', completed: i, total, currentName: job.name });

    try {
      const result = await processImage(job, settings, targetAspect, canvas);
      result.outName = dedupeName(
        buildFilename(settings.filenameTemplate, {
          sourceName: job.name,
          index: i + 1,
          total,
          prefix: settings.filenamePrefix,
          format: settings.format,
        }),
        usedNames,
      );
      post({ type: 'result', result });
    } catch (err) {
      post({
        type: 'error',
        id: job.id,
        name: job.name,
        message: err instanceof Error ? err.message : String(err),
      });
    }
  }

  if (!cancelled) {
    post({ type: 'progress', completed: total, total, currentName: '' });
  }
  post({ type: 'done' });
};
