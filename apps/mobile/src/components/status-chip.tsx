import { Text, View } from 'react-native';

const toneClassName = {
  danger: ['border-danger/40 bg-danger-soft', 'text-danger'],
  neutral: ['border-separator bg-default', 'text-muted'],
  success: ['border-success/40 bg-success-soft', 'text-success'],
  warning: [
    'border-warning/50 bg-warning-soft',
    'text-warning-soft-foreground',
  ],
} as const;

export type StatusTone = keyof typeof toneClassName;

type StatusChipProps = {
  label: string;
  tone: StatusTone;
};

export function StatusChip({ label, tone }: StatusChipProps) {
  const [background, text] = toneClassName[tone];

  return (
    <View className={`self-start rounded-full border px-3 py-1 ${background}`}>
      <Text className={`text-[13px] font-semibold ${text}`}>{label}</Text>
    </View>
  );
}
