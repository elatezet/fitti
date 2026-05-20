import type { OutputFormat } from '../engine/types';
import { useStore } from '../store/store';
import { Field, Select } from './ui/controls';

export function FormatControl() {
  const format = useStore((s) => s.settings.format);
  const quality = useStore((s) => s.settings.quality);
  const update = useStore((s) => s.updateSettings);

  return (
    <>
      <Field label="Output format">
        <Select
          value={format}
          onChange={(e) => update({ format: e.target.value as OutputFormat })}
        >
          <option value="image/jpeg">JPEG — smallest, no transparency</option>
          <option value="image/webp">WebP — small, supports transparency</option>
          <option value="image/png">PNG — lossless, largest</option>
        </Select>
      </Field>
      {format !== 'image/png' && (
        <Field label={`Quality — ${Math.round(quality * 100)}%`}>
          <input
            type="range"
            min={0.4}
            max={1}
            step={0.05}
            value={quality}
            aria-label="Encoder quality"
            onChange={(e) => update({ quality: Number(e.target.value) })}
            className="w-full cursor-pointer accent-[var(--color-accent)]"
          />
        </Field>
      )}
    </>
  );
}
