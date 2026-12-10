import { useSettings } from '@/providers/settings-provider';

export function useLanguage() {
  const { settings } = useSettings();
  const language = settings?.language === 'am' ? 'am' : 'en';
  return {
    language,
    t: (en: string, am: string) => (language === 'am' ? am : en),
  };
}
