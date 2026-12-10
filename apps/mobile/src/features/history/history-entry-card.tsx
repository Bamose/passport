import { Text, View } from 'react-native';
import { AppCard } from '@/components/app-card';
import { StatusChip } from '@/components/status-chip';
import { useLanguage } from '@/hooks/use-language';
import type { AuditEntry } from '@/services/audit-log';

export function HistoryEntryCard({ entry }: { entry: AuditEntry }) {
  const { t } = useLanguage();
  const clear = entry.verdict === 'clear';
  const admitted = entry.decision === 'admit';
  const overridden = Boolean(entry.overrideReasonCode);

  return (
    <AppCard>
      <View className="gap-2.5">
        <View className="flex-row items-center justify-between gap-2">
          <Text className="text-lg font-bold text-foreground">
            {admitted ? t('Admitted', 'ተፈቅዷል') : t('Referred', 'ተላልፏል')}
          </Text>
          <Text className="text-sm text-muted">
            {new Date(entry.capturedAt).toLocaleString()}
          </Text>
        </View>
        <View className="flex-row flex-wrap gap-2">
          <StatusChip
            label={
              clear
                ? t('Advisory: clear', 'ምክር፦ ችግር የለም')
                : t('Advisory: review', 'ምክር፦ ግምገማ')
            }
            tone={clear ? 'success' : 'warning'}
          />
          {overridden ? (
            <StatusChip label={t('Override', 'ተሽሯል')} tone="danger" />
          ) : null}
          <StatusChip
            label={
              entry.synced
                ? t('Synced', 'ተመሳስሏል')
                : t('Waiting to sync', 'ለማመሳሰል በመጠባበቅ ላይ')
            }
            tone={entry.synced ? 'success' : 'neutral'}
          />
        </View>
        <Text className="text-xs text-muted">
          {entry.issuingState} · {(entry.durationMs / 1000).toFixed(1)} s ·{' '}
          {entry.hash.slice(0, 12)}…
        </Text>
      </View>
    </AppCard>
  );
}
