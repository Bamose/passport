import { Button } from '@mesob/ui/components/button';
import { useTheme } from '@mesob/ui/providers';
import { IconDeviceDesktop, IconMoon, IconSun } from '@tabler/icons-react';

const OPTIONS = [
  { value: 'system', label: 'System theme', icon: IconDeviceDesktop },
  { value: 'light', label: 'Light theme', icon: IconSun },
  { value: 'dark', label: 'Dark theme', icon: IconMoon },
] as const;

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();

  return (
    <fieldset className="flex items-center gap-0.5 rounded-lg border p-0.5">
      <legend className="sr-only">Theme</legend>
      {OPTIONS.map(({ value, label, icon: Icon }) => (
        <Button
          aria-label={label}
          aria-pressed={theme === value}
          className="size-8"
          key={value}
          onClick={() => setTheme(value)}
          size="icon"
          title={label}
          variant={theme === value ? 'secondary' : 'ghost'}
        >
          <Icon aria-hidden="true" size={16} />
        </Button>
      ))}
    </fieldset>
  );
}
