import type { CheckLights } from '@photo-check/contracts';
import { AppCard } from '@/components/app-card';
import { LightRow } from '@/components/light-row';
import { useLanguage } from '@/hooks/use-language';
import { amLightLabels, lightKeys, lightLabels } from '@/lib/check-labels';

export function ResultLightsCard({ lights }: { lights: CheckLights }) {
  const { t } = useLanguage();

  return (
    <AppCard title={t('Checks', 'ምርመራዎች')}>
      {lightKeys.map((key) => (
        <LightRow
          key={key}
          label={t(lightLabels[key], amLightLabels[key])}
          light={lights[key]}
        />
      ))}
    </AppCard>
  );
}
