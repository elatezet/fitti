import { Download } from 'lucide-react';
import { useState } from 'react';
import { useT } from '../i18n/useT';
import { buildZip } from '../lib/zip';
import { formatBytes } from '../lib/utils';
import { platform } from '../platform';
import { useStore } from '../store/store';
import { Button } from './ui/button';

export function ExportButton() {
  const t = useT();
  const results = useStore((s) => s.results);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (results.length === 0) return null;

  const totalOut = results.reduce((sum, r) => sum + r.outputSize, 0);

  const download = async () => {
    setBusy(true);
    setError(null);
    try {
      const archive = await buildZip(results);
      await platform.saveFile(archive, `fitti-export-${results.length}.zip`);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.exportFailed);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <Button onClick={download} disabled={busy} size="lg" className="w-full">
        <Download className="h-4 w-4" />
        {busy ? t.packingZip : t.downloadButton(results.length)}
      </Button>
      <p className="text-center text-xs text-muted">{t.totalSize(formatBytes(totalOut))}</p>
      {error && <p className="text-center text-xs text-danger">{error}</p>}
    </div>
  );
}
