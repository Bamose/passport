import { CameraView } from 'expo-camera';
import type { Ref } from 'react';
import { Image, Text, useWindowDimensions, View } from 'react-native';
import { brand } from '@/theme/brand';

type CaptureFrameProps = {
  cameraRef: Ref<CameraView>;
  hint: string;
  uri: string | null;
};

function Guide({ width }: { width: number }) {
  const guideWidth = width * 0.62;
  const guideHeight = guideWidth * 1.3;
  return (
    <View
      className="absolute inset-0 items-center justify-center"
      pointerEvents="none"
    >
      <View
        className="border-white/90"
        style={{
          borderRadius: guideWidth,
          borderStyle: 'dashed',
          borderWidth: 2,
          height: guideHeight,
          width: guideWidth,
        }}
      />
    </View>
  );
}

export function CaptureFrame({ cameraRef, hint, uri }: CaptureFrameProps) {
  const window = useWindowDimensions();
  const width = window.width - brand.space.gutter * 2;
  const height = Math.min(width * 1.3, window.height * 0.55);

  return (
    <View className="gap-2">
      <View
        className="overflow-hidden border border-separator bg-black"
        style={{ borderRadius: brand.radius.card, height }}
      >
        {uri ? (
          <Image
            className="h-full w-full"
            resizeMode="cover"
            source={{ uri }}
          />
        ) : (
          <>
            <CameraView facing="front" ref={cameraRef} style={{ flex: 1 }} />
            <Guide width={width} />
          </>
        )}
      </View>
      <Text className="text-center text-sm font-medium text-muted">{hint}</Text>
    </View>
  );
}
