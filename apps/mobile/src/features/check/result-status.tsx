import { useThemeColor } from 'heroui-native';
import { ActivityIndicator, Text, View } from 'react-native';
import { Notice } from '@/components/notice';
import { useLanguage } from '@/hooks/use-language';
import { brand } from '@/theme/brand';

export function ResultPending() {
  const { t } = useLanguage();
  const accent = useThemeColor('accent');

  return (
    <View
      accessibilityLiveRegion="polite"
      className="items-center gap-3 py-16"
      style={{ borderRadius: brand.radius.card }}
    >
      <ActivityIndicator color={accent} size="large" />
      <Text className="text-base font-semibold text-foreground">
        {t('Comparing faces…', 'ፊቶች እየተነጻጸሩ ነው…')}
      </Text>
    </View>
  );
}

export function ResultError({ message }: { message: string }) {
  const { t } = useLanguage();

  return (
    <Notice
      body={t(
        'The comparison could not run. Try again, or refer the traveller and inspect the passport manually.',
        'ንጽጽሩ ሊከናወን አልቻለም። እንደገና ይሞክሩ፣ ወይም ተጓዡን አስተላልፈው ፓስፖርቱን በእጅ ይመርምሩ።',
      )}
      title={t('Comparison unavailable', 'ንጽጽሩ አልተገኘም')}
    >
      <Text className="text-xs text-muted">{message}</Text>
    </Notice>
  );
}
