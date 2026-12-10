import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useThemeColor } from 'heroui-native';
import type { ComponentProps } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useAuditLog } from '@/hooks/use-audit-log';
import { useLanguage } from '@/hooks/use-language';
import { brand } from '@/theme/brand';

function StatusRow({
  icon,
  label,
  value,
}: {
  icon: ComponentProps<typeof Feather>['name'];
  label: string;
  value: string;
}) {
  const muted = useThemeColor('muted');
  return (
    <View className="min-h-14 flex-row items-center gap-3">
      <Feather color={muted} name={icon} size={20} />
      <Text className={`flex-1 ${brand.type.body}`}>{label}</Text>
      <Text className={brand.type.caption}>{value}</Text>
    </View>
  );
}

export function HomeStatus() {
  const { t } = useLanguage();
  const log = useAuditLog();
  const entries = log.data ?? [];
  const last = entries.at(-1);
  const pending = entries.filter((entry) => !entry.synced).length;
  const decision =
    last?.decision === 'admit'
      ? t('Admitted', 'ተፈቅዷል')
      : t('Referred', 'ተላልፏል');

  return (
    <Pressable
      accessibilityRole="button"
      className="bg-surface px-5 py-1"
      onPress={() => router.navigate('/(tabs)/history')}
      style={({ pressed }) => ({
        borderRadius: brand.radius.card,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <StatusRow
        icon={pending > 0 ? 'upload-cloud' : 'check-circle'}
        label={t('Sync', 'ማመሳሰል')}
        value={
          pending > 0
            ? t(`${pending} waiting`, `${pending} በመጠባበቅ ላይ`)
            : t('Up to date', 'ተመሳስሏል')
        }
      />
      <View className="h-px bg-separator" />
      <StatusRow
        icon="clock"
        label={t('Last check', 'የመጨረሻ ምርመራ')}
        value={
          last
            ? `${decision} · ${new Date(last.capturedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
            : t('None yet', 'እስካሁን የለም')
        }
      />
    </Pressable>
  );
}
