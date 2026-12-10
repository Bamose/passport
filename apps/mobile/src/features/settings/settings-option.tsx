import { Feather } from '@expo/vector-icons';
import { useThemeColor } from 'heroui-native';
import { Pressable, Text, View } from 'react-native';
import { brand } from '@/theme/brand';

type SettingsOptionProps = {
  caption?: string;
  label: string;
  onPress: () => void;
  selected: boolean;
};

export function SettingsOption({
  caption,
  label,
  onPress,
  selected,
}: SettingsOptionProps) {
  const accent = useThemeColor('accent');
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      className={`flex-row items-center gap-3 border px-4 py-3 ${selected ? 'border-accent bg-accent-soft' : 'border-separator'}`}
      onPress={onPress}
      style={({ pressed }) => ({
        borderRadius: brand.radius.control,
        minHeight: brand.touch.min,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <View className="flex-1 gap-0.5">
        <Text className="text-base font-semibold text-foreground">{label}</Text>
        {caption ? <Text className="text-sm text-muted">{caption}</Text> : null}
      </View>
      {selected ? <Feather color={accent} name="check" size={20} /> : null}
    </Pressable>
  );
}

export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row justify-between gap-3 border-b border-separator py-3 last:border-b-0">
      <Text className="text-muted">{label}</Text>
      <Text
        className="flex-1 text-right font-medium text-foreground"
        numberOfLines={1}
      >
        {value}
      </Text>
    </View>
  );
}
