import { View } from 'react-native';
import { AppCard } from '@/components/app-card';
import { useLanguage } from '@/hooks/use-language';
import { useSettings } from '@/providers/settings-provider';
import { type Appearance, appearances } from '@/services/settings-storage';
import { SettingsOption } from './settings-option';

const appearanceCopy: Record<
  Appearance,
  { en: [string, string]; am: [string, string] }
> = {
  system: {
    en: ['System', 'Follow the phone setting'],
    am: ['የስልኩ ቅንብር', 'የስልኩን ቅንብር ይከተላል'],
  },
  light: {
    en: ['Light', 'Best in bright halls and daylight'],
    am: ['ብሩህ', 'በብሩህ አዳራሽ እና በቀን ብርሃን ተስማሚ'],
  },
  dark: {
    en: ['Dark', 'Less glare at night or in dim booths'],
    am: ['ጨለማ', 'በሌሊት ወይም በደብዛዛ ቦታ ነጸብራቅ ይቀንሳል'],
  },
};

export function AppearanceCard() {
  const { settings, update } = useSettings();
  const { language, t } = useLanguage();

  if (!settings) {
    return null;
  }

  return (
    <AppCard title={t('Appearance', 'ገጽታ')}>
      <View className="gap-2">
        {appearances.map((appearance) => {
          const [label, caption] =
            language === 'am'
              ? appearanceCopy[appearance].am
              : appearanceCopy[appearance].en;
          return (
            <SettingsOption
              caption={caption}
              key={appearance}
              label={label}
              onPress={() => update({ appearance })}
              selected={settings.appearance === appearance}
            />
          );
        })}
      </View>
    </AppCard>
  );
}
