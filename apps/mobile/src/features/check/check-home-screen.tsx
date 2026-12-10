import { Text } from 'react-native';
import { ScreenShell } from '@/components/screen-shell';
import { useLanguage } from '@/hooks/use-language';
import { brand } from '@/theme/brand';
import { HomeHero } from './home-hero';
import { HomeStatus } from './home-status';

export function CheckHomeScreen() {
  const { language, t } = useLanguage();
  const today = new Date().toLocaleDateString(
    language === 'am' ? 'am-ET' : 'en-GB',
    { weekday: 'long', day: 'numeric', month: 'long' },
  );

  return (
    <ScreenShell eyebrow={today} inTabs title={t('Photo Check', 'የፎቶ ምርመራ')}>
      <HomeHero />
      <Text className={`${brand.type.label} mt-2`}>{t('Status', 'ሁኔታ')}</Text>
      <HomeStatus />
    </ScreenShell>
  );
}
