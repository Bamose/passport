import type { PermissionResponse } from 'expo-camera';
import { Button } from 'heroui-native';
import type { ReactNode } from 'react';
import { Linking } from 'react-native';
import { Notice } from '@/components/notice';
import type { FlowStep } from '@/components/progress-bar';
import { ScreenShell } from '@/components/screen-shell';
import { useLanguage } from '@/hooks/use-language';

type CameraPermissionProps = {
  fallback?: ReactNode;
  permission: PermissionResponse | null;
  request: () => void;
  progress: FlowStep;
  title: string;
};

export function CameraPermission({
  fallback,
  permission,
  request,
  progress,
  title,
}: CameraPermissionProps) {
  const { t } = useLanguage();
  const blocked = permission ? !permission.canAskAgain : false;

  return (
    <ScreenShell
      cancelable
      footer={
        <>
          <Button
            onPress={() => {
              if (blocked) {
                Linking.openSettings().catch(() => undefined);
                return;
              }
              request();
            }}
            size="lg"
            variant="primary"
          >
            <Button.Label>
              {blocked
                ? t('Open phone settings', 'የስልክ ቅንብሮችን ክፈት')
                : t('Allow camera', 'ለካሜራ ፈቃድ ስጥ')}
            </Button.Label>
          </Button>
          {fallback}
        </>
      }
      progress={progress}
      showBack
      title={title}
    >
      <Notice
        body={
          blocked
            ? t(
                'Camera access was turned off. Turn it on for this app in the phone settings.',
                'የካሜራ ፈቃድ ጠፍቷል። በስልኩ ቅንብሮች ውስጥ ለዚህ መተግበሪያ ያብሩት።',
              )
            : t(
                'Photos are used only for this check and are deleted afterwards.',
                'ፎቶዎቹ ለዚህ ምርመራ ብቻ ያገለግላሉ፤ ከዚያ በኋላ ይሰረዛሉ።',
              )
        }
        icon="camera"
        title={t('Camera access needed', 'የካሜራ ፈቃድ ያስፈልጋል')}
      />
    </ScreenShell>
  );
}
