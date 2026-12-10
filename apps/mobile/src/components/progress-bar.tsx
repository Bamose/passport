import { Text, View } from 'react-native';
import { useLanguage } from '@/hooks/use-language';

const steps = [
  { id: 'scan', en: 'Scan', am: 'ስካን' },
  { id: 'chip', en: 'Chip', am: 'ቺፕ' },
  { id: 'face', en: 'Face', am: 'ፊት' },
] as const;

export type FlowStep = (typeof steps)[number]['id'] | 'result';

export function ProgressBar({ current }: { current: FlowStep }) {
  const { t } = useLanguage();
  const index =
    current === 'result'
      ? steps.length
      : steps.findIndex((step) => step.id === current);

  return (
    <View
      accessibilityLabel={t(
        `Step ${Math.min(index + 1, steps.length)} of ${steps.length}`,
        `ደረጃ ${Math.min(index + 1, steps.length)} ከ${steps.length}`,
      )}
      className="flex-1 flex-row gap-1.5"
    >
      {steps.map((step, position) => (
        <View className="flex-1 gap-1.5" key={step.id}>
          <View
            className={`h-1 rounded-full ${position <= index ? 'bg-accent' : 'bg-default'}`}
          />
          <Text
            className={`text-center text-[12px] font-semibold ${position === index ? 'text-foreground' : 'text-muted'}`}
          >
            {t(step.en, step.am)}
          </Text>
        </View>
      ))}
    </View>
  );
}
