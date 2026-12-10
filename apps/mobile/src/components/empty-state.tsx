import { Feather } from '@expo/vector-icons';
import { useThemeColor } from 'heroui-native';
import type { ComponentProps } from 'react';
import { Text, View } from 'react-native';

type EmptyStateProps = {
  caption?: string;
  icon?: ComponentProps<typeof Feather>['name'];
  title: string;
};

export function EmptyState({
  caption,
  icon = 'inbox',
  title,
}: EmptyStateProps) {
  const muted = useThemeColor('muted');

  return (
    <View className="items-center gap-2 py-7">
      <View className="h-12 w-12 items-center justify-center rounded-full bg-default">
        <Feather color={muted} name={icon} size={20} />
      </View>
      <Text className="font-medium text-foreground">{title}</Text>
      {caption ? (
        <Text className="px-6 text-center text-sm leading-5 text-muted">
          {caption}
        </Text>
      ) : null}
    </View>
  );
}
