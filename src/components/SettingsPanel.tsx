import { RotateCcw } from 'lucide-react';
import { useStore } from '../store/store';
import { BackgroundControl } from './BackgroundControl';
import { FilenameControl } from './FilenameControl';
import { FormatControl } from './FormatControl';
import { RatioControl } from './RatioControl';
import { ResizeControl } from './ResizeControl';
import { Button } from './ui/button';

export function SettingsPanel() {
  const resetSettings = useStore((s) => s.resetSettings);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-fg">Settings</h2>
        <Button variant="ghost" size="sm" onClick={resetSettings}>
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </Button>
      </div>
      <RatioControl />
      <ResizeControl />
      <BackgroundControl />
      <FormatControl />
      <FilenameControl />
    </div>
  );
}
