import { useT } from '../i18n/useT';
import { cn } from '../lib/utils';
import { useStore } from '../store/store';
import { Field } from './ui/controls';

const SIZES = [0, 1024, 1600, 2048, 2560, 4096];

export function ResizeControl() {
  const t = useT();
  const maxLongEdge = useStore((s) => s.settings.maxLongEdge);
  const update = useStore((s) => s.updateSettings);

  return (
    <Field label={t.longestEdgeLabel} hint={t.resizeHint}>
      <div className="flex flex-wrap gap-1.5">
        {SIZES.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => update({ maxLongEdge: size })}
            className={cn(
              'rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors',
              maxLongEdge === size
                ? 'border-accent bg-accent text-accent-fg'
                : 'border-border bg-surface text-muted hover:text-fg',
            )}
          >
            {size === 0 ? t.sizeOriginal : `${size}px`}
          </button>
        ))}
      </div>
    </Field>
  );
}
