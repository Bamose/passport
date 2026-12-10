import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useThemeColor } from 'heroui-native';
import { Pressable, Text, View } from 'react-native';
import { useLanguage } from '@/hooks/use-language';
import { brand } from '@/theme/brand';
import { CancelCheckButton } from './cancel-check-button';
import { type FlowStep, ProgressBar } from './progress-bar';

type ScreenHeaderProps = {
  cancelable?: boolean;
  eyebrow?: string;
  progress?: FlowStep;
  showBack?: boolean;
  subtitle?: string;
  title: string;
};

function BackButton() {
  const { t } = useLanguage();
  const foreground = useThemeColor('foreground');
  return (
    <Pressable
      accessibilityLabel={t('Back', 'ተመለስ')}
      accessibilityRole="button"
      className="justify-center"
      hitSlop={8}
      onPress={() => router.back()}
      style={({ pressed }) => ({
        height: brand.touch.icon,
        opacity: pressed ? 0.5 : 1,
        width: brand.touch.icon,
      })}
    >
      <Feather color={foreground} name="chevron-left" size={28} />
    </Pressable>
  );
}

export function ScreenHeader({
  cancelable,
  eyebrow,
  progress,
  showBack,
  subtitle,
  title,
}: ScreenHeaderProps) {
  const hasBar = showBack || cancelable || progress;

  return (
    <View className="gap-5">
      {hasBar ? (
        <View className="flex-row items-center gap-3">
          {showBack ? <BackButton /> : <View style={{ width: 8 }} />}
          {progress ? (
            <ProgressBar current={progress} />
          ) : (
            <View className="flex-1" />
          )}
          {cancelable ? <CancelCheckButton /> : null}
        </View>
      ) : null}
      <View className="gap-2">
        {eyebrow ? <Text className={brand.type.label}>{eyebrow}</Text> : null}
        <Text accessibilityRole="header" className={brand.type.title}>
          {title}
        </Text>
        {subtitle ? (
          <Text className={brand.type.caption}>{subtitle}</Text>
        ) : null}
      </View>
    </View>
  );
}
