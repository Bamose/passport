import { Button } from 'heroui-native';
import { EmptyState } from '@/components/empty-state';
import { Notice } from '@/components/notice';
import { ScreenShell } from '@/components/screen-shell';
import { useAuditLog, useVerifyAuditChain } from '@/hooks/use-audit-log';
import { useLanguage } from '@/hooks/use-language';
import { useSyncChecks } from '@/hooks/use-sync-checks';
import { HistoryEntryCard } from './history-entry-card';
import { HistorySyncPanel } from './history-sync-panel';

type Translate = (en: string, am: string) => string;

function chainState(
  verify: ReturnType<typeof useVerifyAuditChain>,
  t: Translate,
) {
  if (verify.error) {
    return { ok: false, message: verify.error.message };
  }
  if (verify.data === undefined) {
    return null;
  }
  if (verify.data === -1) {
    return {
      ok: true,
      message: t('Local chain consistent', 'የአካባቢው ሰንሰለት ወጥ ነው'),
    };
  }
  return {
    ok: false,
    message: t(
      `Chain broken at record ${verify.data + 1}`,
      `ሰንሰለቱ በመዝገብ ${verify.data + 1} ላይ ተሰብሯል`,
    ),
  };
}

export function HistoryScreen() {
  const { t } = useLanguage();
  const log = useAuditLog({ poll: true });
  const sync = useSyncChecks();
  const verify = useVerifyAuditChain();
  const chain = chainState(verify, t);

  const entries = [...(log.data ?? [])].reverse();
  const pending = entries.filter((entry) => !entry.synced).length;

  return (
    <ScreenShell
      eyebrow={t('Audit log', 'የኦዲት መዝገብ')}
      inTabs
      subtitle={t(
        'Image-free records on this device. A consistent local chain cannot prove records were not rewritten or removed.',
        'ምስል የሌላቸው መዝገቦች በዚህ መሣሪያ ላይ። ወጥ የሆነ ሰንሰለት መዝገቦች እንዳልተቀየሩ ወይም እንዳልተሰረዙ አያረጋግጥም።',
      )}
      title={t('History', 'ታሪክ')}
    >
      <HistorySyncPanel pending={pending} sync={sync} total={entries.length} />
      {log.error ? (
        <Notice
          body={log.error.message}
          title={t('Could not read local records', 'የአካባቢ መዝገቦችን ማንበብ አልተቻለም')}
        />
      ) : null}
      {entries.length === 0 && !log.error && !log.isPending ? (
        <EmptyState
          caption={t(
            'Completed checks appear here.',
            'የተጠናቀቁ ምርመራዎች እዚህ ይታያሉ።',
          )}
          icon="clock"
          title={t('No checks yet', 'እስካሁን ምርመራ የለም')}
        />
      ) : (
        entries.map((entry) => (
          <HistoryEntryCard entry={entry} key={entry.hash} />
        ))
      )}
      <Button
        isDisabled={verify.isPending}
        onPress={() => verify.mutate()}
        variant="ghost"
      >
        <Button.Label>
          {t('Verify local chain', 'የአካባቢውን ሰንሰለት አረጋግጥ')}
        </Button.Label>
      </Button>
      {chain ? (
        <Notice body={chain.message} title={t('Chain check', 'የሰንሰለት ምርመራ')} />
      ) : null}
    </ScreenShell>
  );
}
