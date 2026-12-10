import { Feather } from '@expo/vector-icons';
import type { TrustAnchor } from '@photo-check/contracts';
import { useThemeColor } from 'heroui-native';
import { Text, View } from 'react-native';
import type { CheckVerification } from '@/hooks/use-check-verification';
import { useLanguage } from '@/hooks/use-language';
import { brand } from '@/theme/brand';

const anchorText: Record<TrustAnchor, [string, string]> = {
  'chip-verified': ['Chip photo, signature verified', 'የቺፕ ፎቶ፣ ፊርማው ተረጋግጧል'],
  'chip-unanchored': [
    'Chip photo, issuer certificate missing',
    'የቺፕ ፎቶ፣ የአውጪው ሰርተፍኬት የለም',
  ],
  'issuer-record': ['Issuer enrolment record', 'የአውጪው የምዝገባ መዝገብ'],
  none: ['No trusted reference', 'የታመነ ማመሳከሪያ የለም'],
};

export function ResultVerdictBanner({
  verification,
}: {
  verification: CheckVerification;
}) {
  const { t } = useLanguage();
  const [success, warning] = useThemeColor(['success', 'warning']);
  const { evaluation, durationMs } = verification;
  const clear = evaluation.verdict === 'clear';
  const [anchorEn, anchorAm] = anchorText[evaluation.trustAnchor];

  return (
    <View accessibilityLiveRegion="polite" className="items-center gap-4 py-4">
      <View
        className={`h-24 w-24 items-center justify-center rounded-full ${clear ? 'bg-success/15' : 'bg-warning/15'}`}
      >
        <Feather
          color={clear ? success : warning}
          name={clear ? 'check' : 'alert-triangle'}
          size={44}
        />
      </View>
      <Text className="text-center text-[28px] font-bold leading-[34px] text-foreground">
        {clear
          ? t('No concerns found', 'ችግር አልተገኘም')
          : t('Review needed', 'ግምገማ ያስፈልጋል')}
      </Text>
      <Text className={`text-center ${brand.type.caption}`}>
        {t(anchorEn, anchorAm)} · {(durationMs / 1000).toFixed(1)} s
      </Text>
    </View>
  );
}
