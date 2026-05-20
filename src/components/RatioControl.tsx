import type { RatioMode } from '../engine/types';
import { useStore } from '../store/store';
import { Field, Select, TextInput } from './ui/controls';

const MODES: { value: RatioMode; label: string }[] = [
  { value: '1:1', label: '1:1 — Square' },
  { value: '4:5', label: '4:5 — Portrait' },
  { value: '4:3', label: '4:3 — Landscape' },
  { value: '3:2', label: '3:2 — Landscape' },
  { value: 'auto', label: 'Auto-fit batch' },
  { value: 'custom', label: 'Custom…' },
];

function hintFor(ratio: RatioMode): string | undefined {
  if (ratio === 'auto') return 'Picks one ratio that fits the whole batch — no crop, minimal padding.';
  if (ratio === 'custom') return undefined;
  return '1:1 is the Shopify product-image standard.';
}

export function RatioControl() {
  const ratio = useStore((s) => s.settings.ratio);
  const customW = useStore((s) => s.settings.customW);
  const customH = useStore((s) => s.settings.customH);
  const update = useStore((s) => s.updateSettings);

  return (
    <Field label="Aspect ratio" hint={hintFor(ratio)}>
      <Select value={ratio} onChange={(e) => update({ ratio: e.target.value as RatioMode })}>
        {MODES.map((mode) => (
          <option key={mode.value} value={mode.value}>
            {mode.label}
          </option>
        ))}
      </Select>
      {ratio === 'custom' && (
        <div className="mt-2 flex items-center gap-2">
          <TextInput
            type="number"
            min={1}
            value={customW}
            aria-label="Custom width"
            onChange={(e) => update({ customW: Math.max(1, Number(e.target.value) || 1) })}
          />
          <span className="text-muted">:</span>
          <TextInput
            type="number"
            min={1}
            value={customH}
            aria-label="Custom height"
            onChange={(e) => update({ customH: Math.max(1, Number(e.target.value) || 1) })}
          />
        </div>
      )}
    </Field>
  );
}
