import { Image, Text, View } from 'react-native';

import { brand } from '@/theme/brand';

type PhotoTileProps = {
  label: string;
  uri: string | null;
  placeholder?: string;
};

export function PhotoTile({
  label,
  placeholder = 'Not available',
  uri,
}: PhotoTileProps) {
  return (
    <View className="flex-1 gap-1.5">
      <View
        className="aspect-[3/4] items-center justify-center overflow-hidden border border-separator bg-default"
        style={{ borderRadius: brand.radius.photo }}
      >
        {uri ? (
          <Image
            className="h-full w-full"
            resizeMode="cover"
            source={{ uri }}
          />
        ) : (
          <Text className="px-2 text-center text-xs text-muted">
            {placeholder}
          </Text>
        )}
      </View>
      <Text className="text-center text-xs font-semibold text-muted">
        {label}
      </Text>
    </View>
  );
}
