import { HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { useT } from '../i18n/useT';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

export function HelpDialog() {
  const t = useT();
  const [open, setOpen] = useState(false);

  const steps = [
    { title: t.helpStep1Title, body: t.helpStep1Body },
    { title: t.helpStep2Title, body: t.helpStep2Body },
    { title: t.helpStep3Title, body: t.helpStep3Body },
    { title: t.helpStep4Title, body: t.helpStep4Body },
  ];

  return (
    <>
      <Button variant="ghost" size="icon" onClick={() => setOpen(true)} aria-label={t.helpAria}>
        <HelpCircle className="h-4 w-4" />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogTitle className="pr-8 text-lg font-semibold text-fg">{t.helpTitle}</DialogTitle>
          <DialogDescription className="sr-only">{t.helpClientNote}</DialogDescription>
          <ol className="mt-4 space-y-4">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-fg">
                  {i + 1}
                </span>
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-fg">{step.title}</p>
                  <p className="text-sm text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 rounded-lg border border-border bg-subtle p-3 text-xs text-muted">
            {t.helpClientNote}
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
