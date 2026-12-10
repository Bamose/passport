import { Feather } from '@expo/vector-icons';
import { useThemeColor } from 'heroui-native';
import { ActivityIndicator, Text, View } from 'react-native';
import { useLanguage } from '@/hooks/use-language';
import type { ReadStage } from '../../../modules/passport-reader';

export type ChipPanelState = 'idle' | 'reading' | 'failed' | 'done';

const stageCopy: Record<ReadStage, [string, string]> = {
  waiting: [
    'Hold the passport to the back of the phone',
    'ፓስፖርቱን በስልኩ ጀርባ ያስጠጉ',
  ],
  connecting: ['Connecting to the chip', 'ከቺፑ ጋር በመገናኘት ላይ'],
  authenticating: ['Unlocking the chip', 'ቺፑን በመክፈት ላይ'],
  reading: ['Reading the chip', 'ቺፑን በማንበብ ላይ'],
  verifying: ['Checking the signature', 'ፊርማውን በማረጋገጥ ላይ'],
  done: ['Chip read', 'ቺፑ ተነቧል'],
};

type ChipReadPanelProps = {
  stage: ReadStage | null;
  state: ChipPanelState;
};

export function ChipReadPanel({ stage, state }: ChipReadPanelProps) {
  const { t } = useLanguage();
  const accent = useThemeColor('accent');
  const muted = useThemeColor('muted');
  const danger = useThemeColor('danger');
  const failed = state === 'failed';
  const label = failed
    ? t('Chip not read', 'ቺፑ አልተነበበም')
    : t(...stageCopy[stage ?? 'waiting']);

  return (
    <View className="items-center gap-6 py-10">
      <View className="h-36 w-36 items-center justify-center rounded-full bg-default">
        {state === 'reading' ? (
          <ActivityIndicator color={accent} size="large" />
        ) : (
          <Feather
            color={failed ? danger : muted}
            name={failed ? 'x-circle' : 'smartphone'}
            size={56}
          />
        )}
      </View>
      <Text className="px-6 text-center text-[20px] font-semibold leading-7 text-foreground">
        {label}
      </Text>
    </View>
  );
}
