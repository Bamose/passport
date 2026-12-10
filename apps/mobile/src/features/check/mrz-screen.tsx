import { router, useLocalSearchParams } from 'expo-router';
import { Button } from 'heroui-native';
import { useState } from 'react';
import { Notice } from '@/components/notice';
import { ScreenShell } from '@/components/screen-shell';
import { useLanguage } from '@/hooks/use-language';
import { isYymmdd } from '@/lib/mrz';
import { useCheckSession } from '@/providers/check-session-provider';
import { MrzField } from './mrz-field';

type Fields = {
  documentNumber: string;
  dateOfBirth: string;
  dateOfExpiry: string;
  issuingState: string;
};

const keys = [
  'documentNumber',
  'dateOfBirth',
  'dateOfExpiry',
  'issuingState',
] as const;

function invalidFields(fields: Fields) {
  return {
    documentNumber: !/^[A-Z0-9<]{1,9}$/.test(fields.documentNumber),
    dateOfBirth: !isYymmdd(fields.dateOfBirth),
    dateOfExpiry: !isYymmdd(fields.dateOfExpiry),
    issuingState: !/^[A-Z<]{3}$/.test(fields.issuingState),
  };
}

export function MrzScreen() {
  const { patch } = useCheckSession();
  const { t } = useLanguage();
  const params = useLocalSearchParams<Partial<Fields>>();
  const [fields, setFields] = useState<Fields>({
    documentNumber: params.documentNumber ?? '',
    dateOfBirth: params.dateOfBirth ?? '',
    dateOfExpiry: params.dateOfExpiry ?? '',
    issuingState: params.issuingState ?? 'ETH',
  });
  const [checked, setChecked] = useState(false);
  const invalid = invalidFields(fields);
  const hasError = keys.some((key) => invalid[key]);
  const set = (key: keyof Fields) => (value: string) =>
    setFields((current) => ({ ...current, [key]: value }));

  const onContinue = () => {
    setChecked(true);
    if (hasError) {
      return;
    }
    patch({ mrz: fields });
    router.push('/check/chip');
  };

  return (
    <ScreenShell
      cancelable
      footer={
        <Button onPress={onContinue} size="lg" variant="primary">
          <Button.Label>{t('Continue', 'ቀጥል')}</Button.Label>
        </Button>
      }
      progress="scan"
      showBack
      subtitle={t(
        'Fix what the scan could not read. These unlock the chip.',
        'ስካኑ ያላነበበውን ያስተካክሉ። እነዚህ ቺፑን ይከፍታሉ።',
      )}
      title={t('Check the details', 'መረጃውን ያረጋግጡ')}
    >
      <MrzField
        error={checked && invalid.documentNumber}
        label={t('Passport number', 'የፓስፖርት ቁጥር')}
        maxLength={9}
        onChange={set('documentNumber')}
        placeholder="EP1234567"
        value={fields.documentNumber}
      />
      <MrzField
        error={checked && invalid.dateOfBirth}
        label={t('Date of birth (YYMMDD)', 'የትውልድ ቀን (ዓዓወወቀቀ)')}
        maxLength={6}
        numeric
        onChange={set('dateOfBirth')}
        placeholder="900315"
        value={fields.dateOfBirth}
      />
      <MrzField
        error={checked && invalid.dateOfExpiry}
        label={t('Expiry date (YYMMDD)', 'የሚያበቃበት ቀን (ዓዓወወቀቀ)')}
        maxLength={6}
        numeric
        onChange={set('dateOfExpiry')}
        placeholder="300314"
        value={fields.dateOfExpiry}
      />
      <MrzField
        error={checked && invalid.issuingState}
        label={t('Issuing country', 'ያወጣው አገር')}
        maxLength={3}
        onChange={set('issuingState')}
        placeholder="ETH"
        value={fields.issuingState}
      />
      {checked && hasError ? (
        <Notice
          icon="alert-circle"
          title={t('Check the highlighted fields', 'የተለዩትን መስኮች ያረጋግጡ')}
        />
      ) : null}
    </ScreenShell>
  );
}
