import type { UseMutationResult } from '@tanstack/react-query';
import { Button } from 'heroui-native';
import { Text, View } from 'react-native';
import { AppCard } from '@/components/app-card';
import { Notice } from '@/components/notice';
import { useLanguage } from '@/hooks/use-language';
import type { AuditSyncResult } from '@/services/audit-sync';

type HistorySyncPanelProps = {
  pending: number;
  sync: UseMutationResult<AuditSyncResult, Error, void>;
  total: number;
};

export function HistorySyncPanel({
  pending,
  sync,
  total,
}: HistorySyncPanelProps) {
  const { t } = useLanguage();
  const result = sync.data;

  return (
    <View className="gap-3">
      <AppCard>
        <View className="flex-row items-center gap-3">
          <View className="flex-1 gap-0.5">
            <Text className="text-lg font-bold text-foreground">
              {pending === 0
                ? t('All records synced', 'ሁሉም መዝገቦች ተመሳስለዋል')
                : t(
                    `${pending} waiting to sync`,
                    `${pending} ለማመሳሰል በመጠባበቅ ላይ`,
                  )}
            </Text>
            <Text className="text-sm text-muted">
              {t(`${total} checks on this device`, `በዚህ መሣሪያ ${total} ምርመራዎች`)}
            </Text>
          </View>
          <Button
            isDisabled={sync.isPending || pending === 0}
            onPress={() => sync.mutate()}
            variant="secondary"
          >
            <Button.Label>
              {sync.isPending
                ? t('Syncing…', 'በማመሳሰል ላይ…')
                : t('Sync now', 'አሁን አመሳስል')}
            </Button.Label>
          </Button>
        </View>
      </AppCard>
      {result && result.rejected > 0 ? (
        <Notice
          body={t(
            'The server refused these records. They stay on this device. Tell your supervisor.',
            'አገልጋዩ እነዚህን መዝገቦች አልተቀበለም። በዚህ መሣሪያ ላይ ይቆያሉ። ለተቆጣጣሪዎ ያሳውቁ።',
          )}
          title={t(
            `${result.rejected} rejected`,
            `${result.rejected} ተቀባይነት አላገኙም`,
          )}
        />
      ) : null}
      {result && result.pending > 0 ? (
        <Notice
          body={t(
            'No connection to the server. Records are safe on this device and retry automatically.',
            'ከአገልጋዩ ጋር ግንኙነት የለም። መዝገቦቹ በዚህ መሣሪያ ላይ ደህና ናቸው፤ በራስ-ሰር እንደገና ይሞከራሉ።',
          )}
          icon="wifi-off"
          title={t('Offline', 'ከመስመር ውጭ')}
        />
      ) : null}
      {sync.error ? (
        <Notice
          body={sync.error.message}
          title={t('Sync could not complete', 'ማመሳሰሉ አልተጠናቀቀም')}
        />
      ) : null}
    </View>
  );
}
