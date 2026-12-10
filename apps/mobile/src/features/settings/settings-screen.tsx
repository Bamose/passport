import type { MorphMode } from '@photo-check/contracts';
import { View } from 'react-native';

import { AppCard } from '@/components/app-card';
import { ScreenShell } from '@/components/screen-shell';
import { useLanguage } from '@/hooks/use-language';
import { env } from '@/lib/env';
import { useSettings } from '@/providers/settings-provider';
import { nfcStatus } from '@/services/passport-reader';
import { type MockScenario, mockScenarios } from '@/services/settings-storage';
import { AppearanceCard } from './appearance-card';
import { InfoRow, SettingsOption } from './settings-option';

const morphModes: {
  value: MorphMode;
  en: [string, string];
  am: [string, string];
}[] = [
  { value: 'off', en: ['Off', 'Not scored'], am: ['ጠፍቷል', 'አይመዘንም'] },
  {
    value: 'silent',
    en: ['Silent', 'Scored and logged, not shown (start here)'],
    am: ['በዝምታ', 'ይመዘናል፣ ይመዘገባል፣ አይታይም (ከዚህ ይጀምሩ)'],
  },
  {
    value: 'advisory',
    en: ['Advisory', 'Shown to the officer as an amber warning'],
    am: ['ምክር', 'ለባለሥልጣኑ እንደ ቢጫ ማስጠንቀቂያ ይታያል'],
  },
];

const scenarioLabel: Record<MockScenario, [string, string]> = {
  genuine: ['Genuine', 'እውነተኛ'],
  'photo-swap': ['Photo swap', 'የፎቶ ቅያሪ'],
  impostor: ['Impostor', 'አስመሳይ'],
  morph: ['Morph', 'የተቀላቀለ ፎቶ'],
  'tampered-chip': ['Tampered chip', 'የተነካካ ቺፕ'],
  'no-chip': ['No chip', 'ቺፕ የለም'],
};

export function SettingsScreen() {
  const { settings, update } = useSettings();
  const { t } = useLanguage();

  if (!settings) {
    return null;
  }

  return (
    <ScreenShell
      eyebrow={t('Device', 'መሣሪያ')}
      inTabs
      title={t('Settings', 'ቅንብሮች')}
    >
      <AppearanceCard />
      <AppCard
        subtitle={t(
          'Amharic text is draft and requires review.',
          'የአማርኛ ጽሑፉ ረቂቅ ነው፤ ግምገማ ያስፈልገዋል።',
        )}
        title={t('Language', 'ቋንቋ')}
      >
        <View className="gap-2">
          <SettingsOption
            label="English"
            onPress={() => update({ language: 'en' })}
            selected={settings.language === 'en'}
          />
          <SettingsOption
            label="አማርኛ"
            onPress={() => update({ language: 'am' })}
            selected={settings.language === 'am'}
          />
        </View>
      </AppCard>
      <AppCard
        subtitle={t(
          'NIST recommends silent pilots before showing morph alerts.',
          'NIST የተቀላቀለ ፎቶ ማስጠንቀቂያ ከማሳየቱ በፊት በዝምታ መሞከርን ይመክራል።',
        )}
        title={t('Morph check', 'የተቀላቀለ ፎቶ ምርመራ')}
      >
        <View className="gap-2">
          {morphModes.map((mode) => (
            <SettingsOption
              caption={t(mode.en[1], mode.am[1])}
              key={mode.value}
              label={t(mode.en[0], mode.am[0])}
              onPress={() => update({ morphMode: mode.value })}
              selected={settings.morphMode === mode.value}
            />
          ))}
        </View>
      </AppCard>
      {env.appVariant === 'development' && env.mockHardware ? (
        <AppCard
          subtitle={t(
            'Developer builds only. Picks the outcome used without a reader.',
            'ለገንቢ ግንባታ ብቻ። ያለ አንባቢ የሚጠቀመውን ውጤት ይመርጣል።',
          )}
          title={t('Developer: test case', 'ገንቢ፦ የሙከራ ሁኔታ')}
        >
          <View className="gap-2">
            {mockScenarios.map((scenario) => (
              <SettingsOption
                key={scenario}
                label={t(...scenarioLabel[scenario])}
                onPress={() => update({ mockScenario: scenario })}
                selected={settings.mockScenario === scenario}
              />
            ))}
          </View>
        </AppCard>
      ) : null}
      <AppCard title={t('About this device', 'ስለዚህ መሣሪያ')}>
        <InfoRow label="API" value={env.apiUrl} />
        {nfcStatus() === 'mock' ? null : (
          <InfoRow label="NFC" value={nfcStatus()} />
        )}
        <InfoRow label={t('Variant', 'ዓይነት')} value={env.appVariant} />
        <InfoRow
          label={t('Device ID', 'የመሣሪያ መለያ')}
          value={settings.deviceId.slice(0, 8)}
        />
      </AppCard>
    </ScreenShell>
  );
}
