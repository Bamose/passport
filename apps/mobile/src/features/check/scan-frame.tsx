import { CameraView } from 'expo-camera';
import { useThemeColor } from 'heroui-native';
import type { Ref } from 'react';
import {
  ActivityIndicator,
  Image,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useLanguage } from '@/hooks/use-language';
import { brand } from '@/theme/brand';

type ScanFrameProps = {
  busy: boolean;
  cameraRef: Ref<CameraView>;
  uri: string | null;
};

function Guide({ width }: { width: number }) {
  const { t } = useLanguage();
  const guideWidth = width * 0.88;
  const guideHeight = guideWidth / 1.42;
  return (
    <View
      className="absolute inset-0 items-center justify-center"
      pointerEvents="none"
    >
      <View
        className="justify-end overflow-hidden border-2 border-white/90"
        style={{ borderRadius: 14, height: guideHeight, width: guideWidth }}
      >
        <View
          className="items-center justify-center border-t-2 border-accent bg-accent/25"
          style={{ height: guideHeight * 0.26 }}
        >
          <Text className="text-[12px] font-bold uppercase tracking-widest text-white">
            {t('Text lines here', 'መስመሮቹ እዚህ')}
          </Text>
        </View>
      </View>
    </View>
  );
}

export function ScanFrame({ busy, cameraRef, uri }: ScanFrameProps) {
  const { t } = useLanguage();
  const accent = useThemeColor('accent');
  const window = useWindowDimensions();
  const width = window.width - brand.space.gutter * 2;
  const height = Math.min(width * 1.15, window.height * 0.52);

  return (
    <View
      className="overflow-hidden bg-black"
      style={{ borderRadius: brand.radius.hero, height }}
    >
      {uri ? (
        <Image className="h-full w-full" resizeMode="cover" source={{ uri }} />
      ) : (
        <CameraView facing="back" ref={cameraRef} style={{ flex: 1 }} />
      )}
      {uri ? null : <Guide width={width} />}
      {busy ? (
        <View className="absolute inset-0 items-center justify-center gap-3 bg-black/55">
          <ActivityIndicator color={accent} size="large" />
          <Text className="text-[17px] font-semibold text-white">
            {t('Reading passport…', 'ፓስፖርቱ እየተነበበ ነው…')}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
