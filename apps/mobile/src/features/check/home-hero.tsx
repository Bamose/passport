import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useThemeColor } from 'heroui-native';
import { Pressable, Text, View } from 'react-native';
import { useLanguage } from '@/hooks/use-language';
import { useCheckSession } from '@/providers/check-session-provider';
import { brand } from '@/theme/brand';

export function HomeHero() {
  const { start } = useCheckSession();
  const { t } = useLanguage();
  const onAccent = useThemeColor('accent-foreground');

  return (
    <Pressable
      accessibilityLabel={t('Start check', 'ምርመራ ጀምር')}
      accessibilityRole="button"
      className="justify-between bg-accent p-6"
      onPress={() => {
        start();
        router.push('/check/scan');
      }}
      style={({ pressed }) => ({
        borderRadius: brand.radius.hero,
        minHeight: 260,
        opacity: pressed ? 0.85 : 1,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
    >
      <View className="h-16 w-16 items-center justify-center rounded-full border-2 border-accent-foreground/40">
        <Feather color={onAccent} name="maximize" size={30} />
      </View>
      <View className="gap-1.5">
        <Text className="text-[32px] font-bold leading-[38px] text-accent-foreground">
          {t('Start check', 'ምርመራ ጀምር')}
        </Text>
        <Text className="text-[16px] leading-[22px] text-accent-foreground/80">
          {t(
            'Scan the passport, tap the chip, capture the face.',
            'ፓስፖርቱን ስካን ያድርጉ፣ ቺፑን ያንብቡ፣ ፊቱን ያንሱ።',
          )}
        </Text>
      </View>
    </Pressable>
  );
}
