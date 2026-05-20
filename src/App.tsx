import { AppShell } from './components/AppShell';
import { Dropzone } from './components/Dropzone';
import { ExportButton } from './components/ExportButton';
import { ImageGrid } from './components/ImageGrid';
import { ProcessBar } from './components/ProcessBar';
import { SettingsPanel } from './components/SettingsPanel';
import { Button } from './components/ui/button';
import { useProcessor } from './hooks/useProcessor';
import { useStore } from './store/store';

export default function App() {
  const { start, cancel } = useProcessor();
  const sources = useStore((s) => s.sources);
  const results = useStore((s) => s.results);
  const errors = useStore((s) => s.errors);
  const status = useStore((s) => s.status);
  const clearSources = useStore((s) => s.clearSources);

  const count = sources.length;
  const processing = status === 'processing';
  const finished = status === 'done' && results.length > 0;

  if (count === 0) {
    return (
      <AppShell>
        <div className="py-10">
          <Dropzone />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">
              {count} image{count === 1 ? '' : 's'}
              {results.length > 0 && ` · ${results.length} processed`}
            </p>
            <Button variant="ghost" size="sm" onClick={clearSources} disabled={processing}>
              Clear all
            </Button>
          </div>

          {processing && <ProcessBar onCancel={cancel} />}

          {errors.length > 0 && (
            <div className="rounded-lg border border-danger/30 bg-red-50 p-3 text-xs text-danger">
              {errors.length} image{errors.length === 1 ? '' : 's'} could not be processed:{' '}
              {errors.map((e) => e.name).join(', ')}
            </div>
          )}

          <ImageGrid />
          <Dropzone compact />
        </section>

        <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-card border border-border bg-surface p-4">
            <SettingsPanel />
          </div>
          {finished ? (
            <div className="space-y-2">
              <ExportButton />
              <Button variant="secondary" className="w-full" onClick={start}>
                Re-process
              </Button>
            </div>
          ) : (
            <Button
              size="lg"
              className="w-full"
              onClick={start}
              disabled={processing}
            >
              {processing ? 'Processing…' : `Process ${count} image${count === 1 ? '' : 's'}`}
            </Button>
          )}
        </aside>
      </div>
    </AppShell>
  );
}
