import type { BackgroundMode } from '../engine/types';
import { useStore } from '../store/store';
import { Field, SegmentedControl } from './ui/controls';

export function BackgroundControl() {
  const background = useStore((s) => s.settings.background);
  const backgroundColor = useStore((s) => s.settings.backgroundColor);
  const format = useStore((s) => s.settings.format);
  const preserveTransparency = useStore((s) => s.settings.preserveTransparency);
  const update = useStore((s) => s.updateSettings);

  const alphaCapable = format === 'image/png' || format === 'image/webp';

  return (
    <Field
      label="Padding background"
      hint={background === 'auto' ? 'Samples the photo edge so padding blends in.' : undefined}
    >
      <SegmentedControl<BackgroundMode>
        value={background}
        onChange={(value) => update({ background: value })}
        options={[
          { value: 'white', label: 'White' },
          { value: 'auto', label: 'Auto' },
          { value: 'custom', label: 'Custom' },
        ]}
      />
      {background === 'custom' && (
        <div className="mt-2 flex items-center gap-2">
          <input
            type="color"
            value={backgroundColor}
            aria-label="Background colour"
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
          Keep transparency (skip background fill)
        </label>
      )}
    </Field>
  );
}
