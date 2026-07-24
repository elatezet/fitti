import type { OutputFormat } from '../engine/types';
import { useT } from '../i18n/useT';
import { useStore } from '../store/store';
import { Field, Select } from './ui/controls';

export function FormatControl() {
  const t = useT();
  const format = useStore((s) => s.settings.format);
  const quality = useStore((s) => s.settings.quality);
  const update = useStore((s) => s.updateSettings);

  return (
    <>
      <Field label={t.formatLabel}>
        <Select
          value={format}
          onChange={(e) => update({ format: e.target.value as OutputFormat })}
        >
          <option value="image/jpeg">{t.formatJpeg}</option>
          <option value="image/webp">{t.formatWebp}</option>
          <option value="image/png">{t.formatPng}</option>
        </Select>
      </Field>
      {format !== 'image/png' && (
        <Field label={t.qualityLabel(Math.round(quality * 100))}>
          <input
            type="range"
            min={0.4}
            max={1}
            step={0.05}
            value={quality}
            aria-label={t.qualityAria}
            onChange={(e) => update({ quality: Number(e.target.value) })}
            className="w-full cursor-pointer accent-[var(--color-accent)]"
          />
        </Field>
      )}
    </>
  );
}
