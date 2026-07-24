import type { RatioMode } from '../engine/types';
import type { Strings } from '../i18n/strings';
import { useT } from '../i18n/useT';
import { useStore } from '../store/store';
import { Field, Select, TextInput } from './ui/controls';

const MODE_KEYS: { value: RatioMode; key: keyof Strings }[] = [
  { value: '1:1', key: 'ratioSquare' },
  { value: '4:5', key: 'ratioPortrait' },
  { value: '4:3', key: 'ratioLandscape43' },
  { value: '3:2', key: 'ratioLandscape32' },
  { value: 'original', key: 'ratioOriginal' },
  { value: 'auto', key: 'ratioAuto' },
  { value: 'custom', key: 'ratioCustom' },
];

function hintFor(ratio: RatioMode, t: Strings): string | undefined {
  if (ratio === 'original') return t.ratioHintOriginal;
  if (ratio === 'auto') return t.ratioHintAuto;
  if (ratio === 'custom') return undefined;
  return t.ratioHintStandard;
}

export function RatioControl() {
  const t = useT();
  const ratio = useStore((s) => s.settings.ratio);
  const customW = useStore((s) => s.settings.customW);
  const customH = useStore((s) => s.settings.customH);
  const update = useStore((s) => s.updateSettings);

  return (
    <Field label={t.ratioLabel} hint={hintFor(ratio, t)}>
      <Select value={ratio} onChange={(e) => update({ ratio: e.target.value as RatioMode })}>
        {MODE_KEYS.map((mode) => (
          <option key={mode.value} value={mode.value}>
            {t[mode.key] as string}
          </option>
        ))}
      </Select>
      {ratio === 'custom' && (
        <div className="mt-2 flex items-center gap-2">
          <TextInput
            type="number"
            min={1}
            value={customW}
            aria-label={t.customWidthAria}
            onChange={(e) => update({ customW: Math.max(1, Number(e.target.value) || 1) })}
          />
          <span className="text-muted">:</span>
          <TextInput
            type="number"
            min={1}
            value={customH}
            aria-label={t.customHeightAria}
            onChange={(e) => update({ customH: Math.max(1, Number(e.target.value) || 1) })}
          />
        </div>
      )}
    </Field>
  );
}
