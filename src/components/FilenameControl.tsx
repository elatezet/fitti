import { useT } from '../i18n/useT';
import { buildFilename } from '../lib/slug';
import { useStore } from '../store/store';
import { Field, TextInput } from './ui/controls';

export function FilenameControl() {
  const t = useT();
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
    <Field label={t.filenameLabel} hint={t.filenameHint(preview)}>
      <TextInput
        value={filenameTemplate}
        placeholder="{slug}-{index}"
        aria-label={t.filenameTemplateAria}
        onChange={(e) => update({ filenameTemplate: e.target.value })}
      />
      <TextInput
        className="mt-2"
        value={filenamePrefix}
        placeholder={t.filenamePrefixPlaceholder}
        aria-label={t.filenamePrefixAria}
        onChange={(e) => update({ filenamePrefix: e.target.value })}
      />
    </Field>
  );
}
