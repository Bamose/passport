import { evaluateCheck } from '@photo-check/contracts';
import { useQuery } from '@tanstack/react-query';
import { env } from '@/lib/env';
import { useCheckSession } from '@/providers/check-session-provider';
import { useSettings } from '@/providers/settings-provider';
import { isTransientError } from '@/services/api-request';
import { verifyFaces } from '@/services/engine-api';

const MAX_VERIFY_RETRIES = 1;

export function useCheckVerification() {
  const { chip, livePhoto, pagePhoto, startedAt, revision } = useCheckSession();
  const { settings } = useSettings();

  return useQuery({
    enabled: Boolean(pagePhoto && livePhoto && settings),
    queryKey: [
      'verify',
      startedAt,
      revision,
      settings?.morphMode,
      settings?.mockScenario,
    ],
    staleTime: Number.POSITIVE_INFINITY,
    retry: (failures, error) =>
      failures < MAX_VERIFY_RETRIES && isTransientError(error),
    queryFn: async () => {
      if (!(pagePhoto && livePhoto && settings)) {
        throw new Error('Check is incomplete.');
      }
      const response = await verifyFaces(
        {
          chipPortrait: chip?.portrait ?? null,
          pagePhoto: { base64: pagePhoto.base64, mimeType: 'image/jpeg' },
          livePhoto: { base64: livePhoto.base64, mimeType: 'image/jpeg' },
        },
        settings.mockScenario,
      );
      if (!env.demoAllowed && response.engine.mode === 'mock') {
        throw new Error(
          'The scoring engine is simulated and cannot be used outside demonstration builds.',
        );
      }
      const evaluation = evaluateCheck({
        signature: chip?.signature ?? 'not-read',
        clone: chip?.clone ?? 'not-checked',
        scores: response.scores,
        morphMode: settings.morphMode,
      });
      return {
        response,
        evaluation,
        durationMs: Date.now() - (startedAt ?? Date.now()),
      };
    },
  });
}

export type CheckVerification = NonNullable<
  ReturnType<typeof useCheckVerification>['data']
>;
