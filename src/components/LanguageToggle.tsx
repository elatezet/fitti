import type { Lang } from '../i18n/strings';
import { useT } from '../i18n/useT';
import { cn } from '../lib/utils';
import { useStore } from '../store/store';

const LANGS: Lang[] = ['en', 'de'];

export function LanguageToggle() {
  const t = useT();
  const language = useStore((s) => s.language);
  const setLanguage = useStore((s) => s.setLanguage);

  return (
    <div
      role="group"
      aria-label={t.langAria}
      className="flex rounded-lg border border-border bg-subtle p-0.5"
    >
      {LANGS.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          className={cn(
            'rounded-md px-2 py-1 text-xs font-medium transition-colors',
            language === lang
              ? 'bg-surface text-fg shadow-sm'
              : 'text-muted hover:text-fg',
          )}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
