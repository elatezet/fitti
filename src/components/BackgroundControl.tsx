import type { BackgroundMode } from '../engine/types';
import { useT } from '../i18n/useT';
import { useStore } from '../store/store';
import { Field, SegmentedControl } from './ui/controls';

export function BackgroundControl() {
  const t = useT();
  const background = useStore((s) => s.settings.background);
  const backgroundColor = useStore((s) => s.settings.backgroundColor);
  const format = useStore((s) => s.settings.format);
  const preserveTransparency = useStore((s) => s.settings.preserveTransparency);
  const update = useStore((s) => s.updateSettings);

  const alphaCapable = format === 'image/png' || format === 'image/webp';

  return (
    <Field label={t.bgLabel} hint={background === 'auto' ? t.bgHintAuto : undefined}>
      <SegmentedControl<BackgroundMode>
        value={background}
        onChange={(value) => update({ background: value })}
        options={[
          { value: 'white', label: t.bgWhite },
          { value: 'auto', label: t.bgAuto },
          { value: 'custom', label: t.bgCustom },
        ]}
      />
      {background === 'custom' && (
        <div className="mt-2 flex items-center gap-2">
          <input
            type="color"
            value={backgroundColor}
            aria-label={t.bgColorAria}
            onChange={(e) => update({ backgroundColor: e.target.value })}
            className="h-9 w-12 cursor-pointer rounded-lg border border-border bg-surface"
          />
          <span className="text-sm text-muted">{backgroundColor}</span>
        </div>
      )}
      {alphaCapable && (
        <label className="mt-2 flex items-center gap-2 text-xs text-fg">
          <input
            type="checkbox"
            checked={preserveTransparency}
            onChange={(e) => update({ preserveTransparency: e.target.checked })}
            className="accent-[var(--color-accent)]"
          />
          {t.keepTransparency}
        </label>
      )}
    </Field>
  );
}
