import { buildFilename } from '../lib/slug';
import { useStore } from '../store/store';
import { Field, TextInput } from './ui/controls';

export function FilenameControl() {
  const filenameTemplate = useStore((s) => s.settings.filenameTemplate);
  const filenamePrefix = useStore((s) => s.settings.filenamePrefix);
  const format = useStore((s) => s.settings.format);
  const update = useStore((s) => s.updateSettings);

  const preview = buildFilename(filenameTemplate, {
    sourceName: 'Coffee Grinder EK43.jpg',
    index: 1,
    total: 12,
    prefix: filenamePrefix,
    format,
  });

  return (
    <Field label="Filename template" hint={`Tokens: {slug} {index} {n}  ·  e.g. ${preview}`}>
      <TextInput
        value={filenameTemplate}
        placeholder="{slug}-{index}"
        aria-label="Filename template"
        onChange={(e) => update({ filenameTemplate: e.target.value })}
      />
      <TextInput
        className="mt-2"
        value={filenamePrefix}
        placeholder="Optional prefix"
        aria-label="Filename prefix"
        onChange={(e) => update({ filenamePrefix: e.target.value })}
      />
    </Field>
  );
}
