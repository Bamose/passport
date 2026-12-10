import { useColorScheme } from 'react-native';
import { useUniwind } from 'uniwind';

export type ResolvedAppTheme = 'dark' | 'light';

export function useResolvedAppTheme(): ResolvedAppTheme {
  const systemTheme = useColorScheme();
  const { hasAdaptiveThemes, theme } = useUniwind();

  if (!hasAdaptiveThemes && (theme === 'dark' || theme === 'light')) {
    return theme;
  }

  return systemTheme === 'dark' ? 'dark' : 'light';
}
