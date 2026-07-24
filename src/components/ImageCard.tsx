import { X } from 'lucide-react';
import type { ProcessedImage, SourceImage } from '../engine/types';
import { useT } from '../i18n/useT';
import { cn, formatBytes, sizeDelta } from '../lib/utils';
import { useStore } from '../store/store';

export function ImageCard({
  source,
  result,
  onPreview,
}: {
  source: SourceImage;
  result?: ProcessedImage;
  onPreview: () => void;
}) {
  const t = useT();
  const removeSource = useStore((s) => s.removeSource);
  const status = useStore((s) => s.status);
  const smaller = result ? result.outputSize <= result.sourceSize : true;

  return (
    <div className="group relative overflow-hidden rounded-card border border-border bg-surface">
      <button
        type="button"
        onClick={onPreview}
        className="block w-full"
        aria-label={t.previewAria(source.name)}
      >
        <div className="checkerboard aspect-square">
          <img
            src={result?.url ?? source.url}
            alt={source.name}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </div>
      </button>

      {status === 'idle' && (
        <button
          type="button"
          onClick={() => removeSource(source.id)}
          aria-label={t.removeAria(source.name)}
          className="absolute right-1.5 top-1.5 rounded-md bg-black/60 p-1 text-white opacity-0 transition-opacity hover:bg-black/80 group-hover:opacity-100"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}

      <div className="space-y-0.5 p-2">
        <p className="truncate text-xs font-medium text-fg" title={source.name}>
          {source.name}
        </p>
        {result ? (
          <p className="text-xs text-muted">
            {result.width}×{result.height} · {formatBytes(result.outputSize)}{' '}
            <span className={cn(smaller ? 'text-muted' : 'text-danger')}>
              ({sizeDelta(result.sourceSize, result.outputSize)})
            </span>
          </p>
        ) : (
          <p className="text-xs text-muted">
            {source.width}×{source.height} · {formatBytes(source.size)}
          </p>
        )}
      </div>
    </div>
  );
}
