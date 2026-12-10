import {
  type OfficerDecision,
  type OverrideReasonCode,
  overrideReasons,
} from '@photo-check/contracts';
import { Button } from 'heroui-native';
import { Text, View } from 'react-native';
import { useLanguage } from '@/hooks/use-language';

type OverrideReasonPickerProps = {
  decision: OfficerDecision;
  disabled: boolean;
  onCancel: () => void;
  onPick: (code: OverrideReasonCode) => void;
};

const codes = Object.keys(overrideReasons) as OverrideReasonCode[];

export function OverrideReasonPicker({
  decision,
  disabled,
  onCancel,
  onPick,
}: OverrideReasonPickerProps) {
  const { t } = useLanguage();

  return (
    <View className="gap-2">
      <Text className="text-base font-semibold text-foreground">
        {decision === 'admit'
          ? t('Why admit against the advisory?', 'ምክሩን በመቃወም ለምን ይፈቅዳሉ?')
          : t('Why refer against the advisory?', 'ምክሩን በመቃወም ለምን ያስተላልፋሉ?')}
      </Text>
      <Text className="text-sm text-muted">
        {t(
          'A reason is required and recorded with the check.',
          'ምክንያት ያስፈልጋል፤ ከምርመራው ጋር ይመዘገባል።',
        )}
      </Text>
      {codes.map((code) => (
        <Button
          isDisabled={disabled}
          key={code}
          onPress={() => onPick(code)}
          variant="outline"
        >
          <Button.Label>
            {t(overrideReasons[code].en, overrideReasons[code].am)}
          </Button.Label>
        </Button>
      ))}
      <Button isDisabled={disabled} onPress={onCancel} variant="ghost">
        <Button.Label>{t('Back to decision', 'ወደ ውሳኔ ተመለስ')}</Button.Label>
      </Button>
    </View>
  );
}
