import type { ProcessedImage, SourceImage } from '../engine/types';
import { useT } from '../i18n/useT';
import { formatBytes, sizeDelta } from '../lib/utils';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

function Panel({
  caption,
  url,
}: {
  caption: string;
  url: string;
}) {
  return (
    <figure className="space-y-1.5">
      <div className="checkerboard flex items-center justify-center rounded-lg border border-border">
        <img src={url} alt="" className="max-h-[55vh] object-contain" />
      </div>
      <figcaption className="text-xs text-muted">{caption}</figcaption>
    </figure>
  );
}

export function PreviewDialog({
  source,
  result,
  open,
  onClose,
}: {
  source: SourceImage | null;
  result: ProcessedImage | null;
  open: boolean;
  onClose: () => void;
}) {
  const t = useT();
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      {source && (
        <DialogContent>
          <DialogTitle className="pr-8 text-lg font-semibold text-fg">{source.name}</DialogTitle>
          <DialogDescription className="text-sm text-muted">
            {result ? t.previewCompared : t.previewSourceOnly}
          </DialogDescription>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Panel
              url={source.url}
              caption={t.previewSourceCaption(
                source.width,
                source.height,
                formatBytes(source.size),
              )}
            />
            {result && (
              <Panel
                url={result.url}
                caption={t.previewOutputCaption(
                  result.width,
                  result.height,
                  formatBytes(result.outputSize),
                  sizeDelta(result.sourceSize, result.outputSize),
                )}
              />
            )}
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
