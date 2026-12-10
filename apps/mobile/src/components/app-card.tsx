import type { PropsWithChildren, ReactNode } from 'react';
import { Text, View, type ViewStyle } from 'react-native';

import { brand } from '@/theme/brand';

type AppCardProps = PropsWithChildren<{
  action?: ReactNode;
  className?: string;
  style?: ViewStyle;
  subtitle?: string;
  title?: string;
}>;

export function AppCard({
  action,
  children,
  className,
  style,
  subtitle,
  title,
}: AppCardProps) {
  return (
    <View
      className={`bg-surface ${className ?? ''}`}
      style={{ borderRadius: brand.radius.card, padding: 20, ...style }}
    >
      {title ? (
        <View className="mb-3 flex-row items-center justify-between gap-3">
          <View className="flex-1 gap-0.5">
            <Text className={brand.type.heading}>{title}</Text>
            {subtitle ? (
              <Text className={brand.type.caption}>{subtitle}</Text>
            ) : null}
          </View>
          {action}
        </View>
      ) : null}
      {children}
    </View>
  );
}
