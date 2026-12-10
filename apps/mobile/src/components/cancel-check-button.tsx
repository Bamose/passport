import { router } from 'expo-router';
import { Alert, Pressable, Text } from 'react-native';
import { useLanguage } from '@/hooks/use-language';
import { useCheckSession } from '@/providers/check-session-provider';
import { brand } from '@/theme/brand';

export function CancelCheckButton() {
  const { reset } = useCheckSession();
  const { t } = useLanguage();

  const confirm = () => {
    Alert.alert(
      t('Cancel this check?', 'ይህን ምርመራ ይሰርዙ?'),
      t(
        'Nothing is saved. Photos from this check are deleted.',
        'ምንም አይቀመጥም። የዚህ ምርመራ ፎቶዎች ይሰረዛሉ።',
      ),
      [
        { text: t('Keep going', 'ቀጥል'), style: 'cancel' },
        {
          text: t('Cancel check', 'ምርመራውን ሰርዝ'),
          style: 'destructive',
          onPress: () => {
            reset();
            router.dismissTo('/(tabs)/check');
          },
        },
      ],
    );
  };

  return (
    <Pressable
      accessibilityRole="button"
      className="items-end justify-center"
      hitSlop={8}
      onPress={confirm}
      style={({ pressed }) => ({
        height: brand.touch.icon,
        minWidth: 64,
        opacity: pressed ? 0.5 : 1,
      })}
    >
      <Text className="text-[16px] font-semibold text-muted">
        {t('Cancel', 'ሰርዝ')}
      </Text>
    </Pressable>
  );
}
