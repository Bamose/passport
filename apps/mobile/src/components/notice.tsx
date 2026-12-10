import { Feather } from '@expo/vector-icons';
import { useThemeColor } from 'heroui-native';
import type { ComponentProps, PropsWithChildren } from 'react';
import { Text, View } from 'react-native';
import { brand } from '@/theme/brand';

type NoticeProps = PropsWithChildren<{
  body?: string;
  icon?: ComponentProps<typeof Feather>['name'];
  title: string;
}>;

export function Notice({ body, children, icon = 'info', title }: NoticeProps) {
  const muted = useThemeColor('muted');

  return (
    <View
      accessibilityRole="summary"
      className="flex-row gap-3 bg-default p-4"
      style={{ borderRadius: brand.radius.card }}
    >
      <Feather color={muted} name={icon} size={20} />
      <View className="flex-1 gap-1">
        <Text className="text-[16px] font-semibold text-foreground">
          {title}
        </Text>
        {body ? <Text className={brand.type.caption}>{body}</Text> : null}
        {children}
      </View>
    </View>
  );
}
