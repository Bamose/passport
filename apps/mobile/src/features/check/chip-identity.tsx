import { Feather } from '@expo/vector-icons';
import { useThemeColor } from 'heroui-native';
import { Image, Text, View } from 'react-native';
import { useLanguage } from '@/hooks/use-language';
import type { ChipRead } from '@/services/passport-reader';
import { brand } from '@/theme/brand';

function formatDate(yymmdd: string, kind: 'birth' | 'expiry') {
  if (!/^\d{6}$/.test(yymmdd)) {
    return yymmdd;
  }
  const yy = Number(yymmdd.slice(0, 2));
  const thisYear = new Date().getFullYear() % 100;
  const year = kind === 'expiry' || yy <= thisYear ? 2000 + yy : 1900 + yy;
  return `${yymmdd.slice(4, 6)}/${yymmdd.slice(2, 4)}/${year}`;
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View className="gap-0.5">
      <Text className={brand.type.label}>{label}</Text>
      <Text className={brand.type.body}>{value || '-'}</Text>
    </View>
  );
}

export function ChipIdentity({ chip }: { chip: ChipRead }) {
  const { t } = useLanguage();
  const success = useThemeColor('success');
  const muted = useThemeColor('muted');
  const portrait =
    chip.portrait?.mimeType === 'image/jpeg' ? chip.portrait.base64 : null;
  const name = [chip.givenNames, chip.surname].filter(Boolean).join(' ');

  return (
    <View className="gap-6">
      <View className="flex-row items-center gap-2">
        <Feather color={success} name="check-circle" size={20} />
        <Text className="text-[17px] font-semibold text-success">
          {t('Chip read', 'ቺፑ ተነቧል')}
        </Text>
      </View>
      <View className="flex-row gap-5">
        <View
          className="h-36 w-28 items-center justify-center overflow-hidden bg-default"
          style={{ borderRadius: brand.radius.photo }}
        >
          {portrait ? (
            <Image
              className="h-full w-full"
              source={{ uri: `data:image/jpeg;base64,${portrait}` }}
            />
          ) : (
            <Feather color={muted} name="user" size={36} />
          )}
        </View>
        <View className="flex-1 justify-center gap-1">
          <Text className={brand.type.heading}>{name}</Text>
          <Text className={brand.type.caption}>{chip.documentNumber}</Text>
        </View>
      </View>
      <View className="flex-row flex-wrap gap-x-8 gap-y-4">
        <Field label={t('Nationality', 'ዜግነት')} value={chip.nationality} />
        <Field
          label={t('Date of birth', 'የትውልድ ቀን')}
          value={formatDate(chip.dateOfBirth, 'birth')}
        />
        <Field
          label={t('Expires', 'የሚያበቃበት')}
          value={formatDate(chip.dateOfExpiry, 'expiry')}
        />
      </View>
    </View>
  );
}
