import { useMemo, useState } from 'react';
import { useStore } from '../store/store';
import { ImageCard } from './ImageCard';
import { PreviewDialog } from './PreviewDialog';

export function ImageGrid() {
  const sources = useStore((s) => s.sources);
  const results = useStore((s) => s.results);
  const [previewId, setPreviewId] = useState<string | null>(null);

  const resultById = useMemo(
    () => new Map(results.map((r) => [r.id, r])),
    [results],
  );
  const previewSource = sources.find((s) => s.id === previewId) ?? null;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {sources.map((source) => (
          <ImageCard
            key={source.id}
            source={source}
            result={resultById.get(source.id)}
            onPreview={() => setPreviewId(source.id)}
          />
        ))}
      </div>
      <PreviewDialog
        source={previewSource}
        result={previewSource ? (resultById.get(previewSource.id) ?? null) : null}
        open={previewId !== null}
        onClose={() => setPreviewId(null)}
      />
    </>
  );
}
