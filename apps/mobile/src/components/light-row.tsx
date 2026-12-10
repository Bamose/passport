import type { Light } from '@photo-check/contracts';
import { Text, View } from 'react-native';
import { useLanguage } from '@/hooks/use-language';
import { lightDotClass, lightTextClass } from './light-tone';

const lightLabel: Record<Light, string> = {
  green: 'Pass',
  amber: 'Review',
  red: 'Fail',
  grey: 'Not checked',
};

type LightRowProps = {
  label: string;
  light: Light;
};

export function LightRow({ label, light }: LightRowProps) {
  const { t } = useLanguage();
  const amLabels: Record<Light, string> = {
    green: 'አልፏል',
    amber: 'ግምገማ',
    red: 'አልተሳካም',
    grey: 'አልተመረመረም',
  };

  return (
    <View className="min-h-12 flex-row items-center gap-3 border-b border-separator py-2.5 last:border-b-0">
      <View className={`h-4 w-4 rounded-full ${lightDotClass[light]}`} />
      <Text className="flex-1 text-base font-medium text-foreground">
        {label}
      </Text>
      <Text className={`text-sm font-bold ${lightTextClass[light]}`}>
        {t(lightLabel[light], amLabels[light])}
      </Text>
    </View>
  );
}
