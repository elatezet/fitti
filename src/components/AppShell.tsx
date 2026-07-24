import { Github } from 'lucide-react';
import type { ReactNode } from 'react';
import { useT } from '../i18n/useT';
import { HelpDialog } from './HelpDialog';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';

export function AppShell({ children }: { children: ReactNode }) {
  const t = useT();

  return (
    <div className="mx-auto flex min-h-full max-w-6xl flex-col px-4 py-6 sm:px-6">
      <header className="flex items-center gap-3 pb-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
          <div className="h-4 w-4 rounded-[3px] border-2 border-accent-fg" />
        </div>
        <div>
          <h1 className="text-lg font-semibold leading-tight text-fg">Fitti</h1>
          <p className="text-xs text-muted">{t.tagline}</p>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <LanguageToggle />
          <ThemeToggle />
          <HelpDialog />
          <a
            href="https://github.com/elatezet/fitti"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-2 text-xs text-muted transition-colors hover:text-fg"
          >
            <Github className="h-4 w-4" />
            <span className="hidden sm:inline">{t.githubLabel}</span>
          </a>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="pt-10 text-center text-xs text-muted">{t.footer}</footer>
    </div>
  );
}
