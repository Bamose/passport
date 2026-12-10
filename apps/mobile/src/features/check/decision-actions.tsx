import {
  needsOverrideReason,
  type OfficerDecision,
  type Verdict,
} from '@photo-check/contracts';
import { Button } from 'heroui-native';
import { useState } from 'react';
import { useLanguage } from '@/hooks/use-language';
import type { DecisionInput } from '@/hooks/use-record-decision';
import { OverrideReasonPicker } from './override-reason-picker';

type DecisionActionsProps = {
  disabled: boolean;
  verdict: Verdict;
  onDecide: (input: DecisionInput) => void;
};

export function DecisionActions({
  disabled,
  verdict,
  onDecide,
}: DecisionActionsProps) {
  const { t } = useLanguage();
  const [override, setOverride] = useState<OfficerDecision | null>(null);

  const decide = (decision: OfficerDecision) => {
    if (needsOverrideReason(verdict, decision)) {
      setOverride(decision);
      return;
    }
    onDecide({ decision, overrideReasonCode: null });
  };

  if (override) {
    return (
      <OverrideReasonPicker
        decision={override}
        disabled={disabled}
        onCancel={() => setOverride(null)}
        onPick={(code) =>
          onDecide({ decision: override, overrideReasonCode: code })
        }
      />
    );
  }

  const admit = (
    <Button
      isDisabled={disabled}
      key="admit"
      onPress={() => decide('admit')}
      size="lg"
      variant={verdict === 'clear' ? 'primary' : 'outline'}
    >
      <Button.Label>{t('Admit', 'ፍቀድ')}</Button.Label>
    </Button>
  );
  const refer = (
    <Button
      isDisabled={disabled}
      key="refer"
      onPress={() => decide('refer')}
      size="lg"
      variant={verdict === 'clear' ? 'outline' : 'primary'}
    >
      <Button.Label>
        {t('Refer to secondary', 'ለሁለተኛ ደረጃ ምርመራ አስተላልፍ')}
      </Button.Label>
    </Button>
  );

  return <>{verdict === 'clear' ? [admit, refer] : [refer, admit]}</>;
}
