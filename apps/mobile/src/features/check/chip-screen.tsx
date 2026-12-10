import { router } from 'expo-router';
import { Button } from 'heroui-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ScreenShell } from '@/components/screen-shell';
import { useLanguage } from '@/hooks/use-language';
import { useCheckSession } from '@/providers/check-session-provider';
import { useSettings } from '@/providers/settings-provider';
import { cancelChipRead, readChip } from '@/services/passport-reader';
import type { ReadStage } from '../../../modules/passport-reader';
import { ChipIdentity } from './chip-identity';
import { type ChipPanelState, ChipReadPanel } from './chip-read-panel';

const errorText = (value: unknown) =>
  value instanceof Error ? value.message : 'Chip read failed.';

function panelState(stage: ReadStage | null, failed: boolean): ChipPanelState {
  if (failed) {
    return 'failed';
  }
  return stage && stage !== 'done' ? 'reading' : 'idle';
}

export function ChipScreen() {
  const { chip, mrz, patch } = useCheckSession();
  const { settings } = useSettings();
  const { t } = useLanguage();
  const mounted = useRef(true);
  const started = useRef(false);
  const skipped = useRef(false);
  const [stage, setStage] = useState<ReadStage | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      cancelChipRead();
    };
  }, []);

  const onRead = useCallback(async () => {
    if (!(mrz && settings)) {
      return;
    }
    skipped.current = false;
    setError(null);
    setStage('waiting');
    try {
      const read = await readChip(mrz, settings.mockScenario, setStage);
      if (mounted.current && !skipped.current) {
        patch({ chip: read, chipError: null });
      }
    } catch (readError) {
      if (mounted.current && !skipped.current) {
        setStage(null);
        setError(errorText(readError));
      }
    }
  }, [mrz, settings, patch]);

  useEffect(() => {
    if (!started.current && mrz && settings) {
      started.current = true;
      onRead().catch(() => undefined);
    }
  }, [mrz, settings, onRead]);

  const onSkip = () => {
    skipped.current = true;
    cancelChipRead();
    setStage(null);
    patch({ chip: null, chipError: error ?? 'Skipped by officer' });
    router.push('/check/live');
  };

  const state = panelState(stage, Boolean(error));
  const subtitle = chip
    ? t(
        'Check these details match the traveller.',
        'መረጃው ከተጓዡ ጋር መመሳሰሉን ያረጋግጡ።',
      )
    : t(
        'Place the passport flat on the back of the phone and hold still.',
        'ፓስፖርቱን በስልኩ ጀርባ ላይ በጠፍጣፋ ያስቀምጡ እና ሳያንቀሳቅሱ ይያዙ።',
      );

  const footer = chip ? (
    <Button
      onPress={() => router.push('/check/live')}
      size="lg"
      variant="primary"
    >
      <Button.Label>{t('Continue', 'ቀጥል')}</Button.Label>
    </Button>
  ) : (
    <>
      <Button
        isDisabled={state === 'reading'}
        onPress={onRead}
        size="lg"
        variant="primary"
      >
        <Button.Label>
          {state === 'reading'
            ? t('Reading…', 'በማንበብ ላይ…')
            : t('Try again', 'እንደገና ሞክር')}
        </Button.Label>
      </Button>
      <Button onPress={onSkip} size="lg" variant="ghost">
        <Button.Label>{t('Continue without chip', 'ያለ ቺፕ ቀጥል')}</Button.Label>
      </Button>
    </>
  );

  return (
    <ScreenShell
      cancelable
      footer={footer}
      progress="chip"
      showBack
      subtitle={subtitle}
      title={
        chip
          ? t('Passport holder', 'የፓስፖርቱ ባለቤት')
          : t('Read the chip', 'ቺፑን ያንብቡ')
      }
    >
      {chip ? (
        <ChipIdentity chip={chip} />
      ) : (
        <ChipReadPanel stage={stage} state={state} />
      )}
    </ScreenShell>
  );
}
