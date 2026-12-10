import { describeReason } from '@photo-check/contracts';
import { Text, View } from 'react-native';
import { AppCard } from '@/components/app-card';
import { lightDotClass } from '@/components/light-tone';
import { useLanguage } from '@/hooks/use-language';

export function ResultReasonsCard({ reasonCodes }: { reasonCodes: string[] }) {
  const { language, t } = useLanguage();

  return (
    <AppCard title={t('Why', 'ምክንያቶች')}>
      <View className="gap-3">
        {reasonCodes.map((code) => {
          const reason = describeReason(code);
          if (!reason) {
            return null;
          }
          return (
            <View className="flex-row gap-3" key={code}>
              <View
                className={`mt-2 h-2.5 w-2.5 rounded-full ${lightDotClass[reason.tone]}`}
              />
              <View className="flex-1 gap-0.5">
                <Text className="text-base leading-6 text-foreground">
                  {language === 'am' ? reason.am : reason.en}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </AppCard>
  );
}
