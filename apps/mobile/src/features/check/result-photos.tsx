import { View } from 'react-native';
import { PhotoTile } from '@/components/photo-tile';
import { useLanguage } from '@/hooks/use-language';
import { useCheckSession } from '@/providers/check-session-provider';

function jpegUri(base64: string) {
  return `data:image/jpeg;base64,${base64}`;
}

export function ResultPhotos({ chipJpeg }: { chipJpeg: string | null }) {
  const { chip, livePhoto, pagePhoto } = useCheckSession();
  const { t } = useLanguage();
  const chipPortrait =
    chip?.portrait?.mimeType === 'image/jpeg' ? chip.portrait.base64 : null;
  const chipBase64 = chipJpeg ?? chipPortrait;

  return (
    <View className="flex-row gap-3">
      <PhotoTile label={t('Printed', 'የታተመ')} uri={pagePhoto?.uri ?? null} />
      <PhotoTile
        label={t('Chip', 'ቺፕ')}
        placeholder={
          chip
            ? t('Chip photo unavailable', 'የቺፕ ፎቶ የለም')
            : t('No chip', 'ቺፕ የለም')
        }
        uri={chipBase64 ? jpegUri(chipBase64) : null}
      />
      <PhotoTile label={t('Live', 'የተጓዥ')} uri={livePhoto?.uri ?? null} />
    </View>
  );
}
