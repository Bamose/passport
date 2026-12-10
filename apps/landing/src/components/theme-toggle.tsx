import { Button } from '@mesob/ui/components/button';
import { useTheme } from '@mesob/ui/providers';
import { IconMoon, IconSun } from '@tabler/icons-react';

export function ThemeToggle() {
  const { setTheme } = useTheme();

  return (
    <Button
      aria-label="Toggle light and dark theme"
      onClick={() => {
        const isDark = document.documentElement.classList.contains('dark');
        setTheme(isDark ? 'light' : 'dark');
      }}
      size="icon"
      variant="ghost"
    >
      <IconSun aria-hidden="true" className="hidden dark:block" size={18} />
      <IconMoon aria-hidden="true" className="dark:hidden" size={18} />
    </Button>
  );
}
