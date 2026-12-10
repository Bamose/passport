import type {
  OfficerDecision,
  OverrideReasonCode,
} from '@photo-check/contracts';
import { useMutation } from '@tanstack/react-query';
import { randomUUID } from 'expo-crypto';
import { router } from 'expo-router';
import { useToast } from 'heroui-native';
import type { CheckVerification } from '@/hooks/use-check-verification';
import { useLanguage } from '@/hooks/use-language';
import { useCheckSession } from '@/providers/check-session-provider';
import { useSettings } from '@/providers/settings-provider';
import { appendToAuditLog, sha256 } from '@/services/audit-log';
import { syncPendingChecks } from '@/services/audit-sync';

export type DecisionInput = {
  decision: OfficerDecision;
  overrideReasonCode: OverrideReasonCode | null;
};

export function useRecordDecision(verification: CheckVerification | undefined) {
  const session = useCheckSession();
  const { settings } = useSettings();
  const { toast } = useToast();
  const { t } = useLanguage();
  const { chip, mrz, startedAt } = session;

  return useMutation({
    mutationFn: async ({ decision, overrideReasonCode }: DecisionInput) => {
      if (!(verification && settings && mrz)) {
        throw new Error('Nothing to record.');
      }
      const { evaluation, response, durationMs } = verification;
      await appendToAuditLog({
        clientId: randomUUID(),
        deviceId: settings.deviceId,
        ...(startedAt ? { startedAt: new Date(startedAt).toISOString() } : {}),
        capturedAt: new Date().toISOString(),
        documentRef: await sha256(`${mrz.issuingState}:${mrz.documentNumber}`),
        issuingState: (chip?.issuingState ?? mrz.issuingState)
          .slice(0, 3)
          .padEnd(3, '<'),
        trustAnchor: evaluation.trustAnchor,
        signature: chip?.signature ?? 'not-read',
        clone: chip?.clone ?? 'not-checked',
        scores: response.scores,
        lights: evaluation.lights,
        reasonCodes: evaluation.reasonCodes,
        morphMode: settings.morphMode,
        verdict: evaluation.verdict,
        decision,
        overrideReasonCode,
        durationMs,
        engineVersion: response.engine.version,
      });
      syncPendingChecks().catch(() => undefined);
      return decision;
    },
    onSuccess: (decision) => {
      toast.show({
        label:
          decision === 'admit'
            ? t('Admitted', 'ተፈቅዷል')
            : t('Referred to secondary', 'ወደ ሁለተኛ ምርመራ ተላልፏል'),
        description: t(
          'Recorded on this device. Sync runs in the background.',
          'በዚህ መሳሪያ ተመዝግቧል። ማመሳሰል ከበስተጀርባ ይካሄዳል።',
        ),
        variant: 'success',
      });
      session.reset();
      router.dismissTo('/(tabs)/check');
    },
    onError: (error) => {
      toast.show({
        label: t('Could not record', 'መመዝገብ አልተቻለም'),
        description: error.message,
        variant: 'danger',
      });
    },
  });
}
