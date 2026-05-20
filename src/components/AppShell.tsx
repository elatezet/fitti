import { Github } from 'lucide-react';
import type { ReactNode } from 'react';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-full max-w-6xl flex-col px-4 py-6 sm:px-6">
      <header className="flex items-center gap-3 pb-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
          <div className="h-4 w-4 rounded-[3px] border-2 border-white" />
        </div>
        <div>
          <h1 className="text-lg font-semibold leading-tight text-fg">Fitti</h1>
          <p className="text-xs text-muted">Bulk image optimizer for Shopify</p>
        </div>
        <a
          href="https://github.com/elatezet/fitti"
          target="_blank"
          rel="noreferrer"
          className="ml-auto flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-fg"
        >
          <Github className="h-4 w-4" />
          Open source
        </a>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="pt-10 text-center text-xs text-muted">
        100% client-side — your images never leave your browser.
      </footer>
    </div>
  );
}
