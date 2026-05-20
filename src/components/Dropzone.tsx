import { ImagePlus } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { cn } from '../lib/utils';
import { useStore } from '../store/store';

export function Dropzone({ compact = false }: { compact?: boolean }) {
  const addFiles = useStore((s) => s.addFiles);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const ingest = useCallback(
    (list: FileList | null) => {
      if (list && list.length > 0) void addFiles(Array.from(list));
    },
    [addFiles],
  );

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        ingest(e.dataTransfer.files);
      }}
      className={cn(
        'flex cursor-pointer flex-col items-center justify-center rounded-card border-2 border-dashed text-center transition-colors',
        dragging
          ? 'border-accent bg-orange-50'
          : 'border-border bg-surface hover:border-accent hover:bg-subtle',
        compact ? 'gap-1 p-4' : 'gap-3 p-12',
      )}
    >
      <ImagePlus className={cn('text-muted', compact ? 'h-5 w-5' : 'h-10 w-10')} />
      <div>
        <p className={cn('font-medium text-fg', compact ? 'text-sm' : 'text-lg')}>
          {compact ? 'Add more images' : 'Drop your product images here'}
        </p>
        {!compact && (
          <p className="mt-1 text-sm text-muted">
            or click to browse — JPG, PNG, WebP. Nothing is uploaded, everything runs in your
            browser.
          </p>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          ingest(e.target.files);
          e.target.value = '';
        }}
      />
    </div>
  );
}
