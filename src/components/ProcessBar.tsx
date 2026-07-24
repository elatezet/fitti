import { useT } from '../i18n/useT';
import { useStore } from '../store/store';
import { Button } from './ui/button';

export function ProcessBar({ onCancel }: { onCancel: () => void }) {
  const t = useT();
  const { completed, total, currentName } = useStore((s) => s.progress);
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="rounded-card border border-border bg-surface p-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-fg">{t.processingProgress(completed, total)}</span>
        <Button variant="secondary" size="sm" onClick={onCancel}>
          {t.cancel}
        </Button>
      </div>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-subtle"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="h-full bg-accent transition-all duration-200" style={{ width: `${pct}%` }} />
      </div>
      {currentName && <p className="mt-1.5 truncate text-xs text-muted">{currentName}</p>}
    </div>
  );
}
