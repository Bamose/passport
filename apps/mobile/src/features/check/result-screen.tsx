import { router } from 'expo-router';
import { Button } from 'heroui-native';
import { Notice } from '@/components/notice';
import { ScreenShell } from '@/components/screen-shell';
import { useCheckVerification } from '@/hooks/use-check-verification';
import { useLanguage } from '@/hooks/use-language';
import { useRecordDecision } from '@/hooks/use-record-decision';
import { DecisionActions } from './decision-actions';
import { ResultLightsCard } from './result-lights-card';
import { ResultPhotos } from './result-photos';
import { ResultReasonsCard } from './result-reasons-card';
import { ResultError, ResultPending } from './result-status';
import { ResultVerdictBanner } from './result-verdict-banner';

export function ResultScreen() {
  const { t } = useLanguage();
  const verify = useCheckVerification();
  const decide = useRecordDecision(verify.data);
  const data = verify.data;
  const missingPhoto = verify.isPending && verify.fetchStatus === 'idle';

  const retake = (
    <Button onPress={() => router.back()} size="lg" variant="primary">
      <Button.Label>{t('Retake photo', 'ፎቶውን እንደገና አንሳ')}</Button.Label>
    </Button>
  );
  const pending = (
    <Button
      isDisabled={!verify.error}
      onPress={() => {
        verify.refetch().catch(() => undefined);
      }}
      size="lg"
      variant="primary"
    >
      <Button.Label>
        {verify.error
          ? t('Try again', 'እንደገና ሞክር')
          : t('Comparing…', 'በማነጻጸር ላይ…')}
      </Button.Label>
    </Button>
  );
  const waiting = missingPhoto ? retake : pending;
  const footer = data ? (
    <DecisionActions
      disabled={decide.isPending}
      onDecide={(input) => decide.mutate(input)}
      verdict={data.evaluation.verdict}
    />
  ) : (
    waiting
  );

  return (
    <ScreenShell
      cancelable
      footer={footer}
      progress="result"
      showBack
      title={t('Result', 'ውጤት')}
    >
      {verify.isPending && !missingPhoto ? <ResultPending /> : null}
      {missingPhoto ? (
        <Notice icon="camera-off" title={t('A photo is missing', 'ፎቶ ይጎድላል')} />
      ) : null}
      {verify.error ? <ResultError message={verify.error.message} /> : null}
      {data ? (
        <>
          <ResultVerdictBanner verification={data} />
          <ResultLightsCard lights={data.evaluation.lights} />
          {data.evaluation.reasonCodes.length > 0 ? (
            <ResultReasonsCard reasonCodes={data.evaluation.reasonCodes} />
          ) : null}
        </>
      ) : null}
      <ResultPhotos chipJpeg={data?.response.chipPortraitJpeg ?? null} />
    </ScreenShell>
  );
}
