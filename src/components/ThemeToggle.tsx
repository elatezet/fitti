import { Moon, Sun } from 'lucide-react';
import { useT } from '../i18n/useT';
import { useStore } from '../store/store';
import { Button } from './ui/button';

export function ThemeToggle() {
  const t = useT();
  const theme = useStore((s) => s.theme);
  const toggleTheme = useStore((s) => s.toggleTheme);
  const dark = theme === 'dark';

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={dark ? t.themeToLight : t.themeToDark}
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}
