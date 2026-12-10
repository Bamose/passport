import { type CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { Button } from 'heroui-native';
import { useRef, useState } from 'react';
import { Notice } from '@/components/notice';
import { ScreenShell } from '@/components/screen-shell';
import { useLanguage } from '@/hooks/use-language';
import { useMrzScan } from '@/hooks/use-mrz-scan';
import type { ParsedMrz } from '@/lib/mrz';
import {
  type CapturedPhoto,
  useCheckSession,
} from '@/providers/check-session-provider';
import { CameraPermission } from './camera-permission';
import { ScanFrame } from './scan-frame';

function manualParams(mrz: ParsedMrz | null) {
  return mrz
    ? {
        documentNumber: mrz.documentNumber,
        dateOfBirth: mrz.dateOfBirth,
        dateOfExpiry: mrz.dateOfExpiry,
        issuingState: mrz.issuingState,
      }
    : {};
}

export function ScanScreen() {
  const { t } = useLanguage();
  const { patch } = useCheckSession();
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [photo, setPhoto] = useState<CapturedPhoto | null>(null);
  const [capturing, setCapturing] = useState(false);
  const scan = useMrzScan();
  const title = t('Scan the passport', 'ፓስፖርቱን ስካን ያድርጉ');
  const failed = Boolean(photo && !scan.isPending && !capturing);
  const partial = scan.data?.status === 'invalid' ? scan.data.mrz : null;

  const manualButton = (
    <Button
      onPress={() =>
        router.push({ pathname: '/check/mrz', params: manualParams(partial) })
      }
      size="lg"
      variant="ghost"
    >
      <Button.Label>
        {t('Enter details by hand', 'መረጃውን በእጅ ያስገቡ')}
      </Button.Label>
    </Button>
  );

  if (!permission?.granted) {
    return (
      <CameraPermission
        fallback={manualButton}
        permission={permission}
        request={requestPermission}
        progress="scan"
        title={title}
      />
    );
  }

  const onScan = async () => {
    setCapturing(true);
    scan.reset();
    const result = await cameraRef.current
      ?.takePictureAsync({ base64: true, quality: 0.8 })
      .catch(() => null);
    setCapturing(false);
    if (!result?.base64) {
      return;
    }
    const captured = { uri: result.uri, base64: result.base64 };
    setPhoto(captured);
    patch({ pagePhoto: captured });
    const outcome = await scan.mutateAsync(captured.uri).catch(() => null);
    if (outcome?.status === 'read') {
      patch({ mrz: outcome.mrz });
      router.push('/check/chip');
      setPhoto(null);
    }
  };

  const onRescan = () => {
    scan.reset();
    setPhoto(null);
  };

  const busy = capturing || scan.isPending;

  return (
    <ScreenShell
      cancelable
      footer={
        failed ? (
          <>
            <Button onPress={onRescan} size="lg" variant="primary">
              <Button.Label>{t('Rescan', 'እንደገና ስካን')}</Button.Label>
            </Button>
            {manualButton}
          </>
        ) : (
          <Button
            isDisabled={busy}
            onPress={onScan}
            size="lg"
            variant="primary"
          >
            <Button.Label>
              {busy ? t('Reading…', 'በማንበብ ላይ…') : t('Scan', 'ስካን')}
            </Button.Label>
          </Button>
        )
      }
      progress="scan"
      showBack
      subtitle={t(
        'Open the photo page and fit it in the frame, text lines in the band.',
        'የፎቶ ገጹን ከፍተው በክፈፉ ውስጥ ያስገቡ፤ መስመሮቹ በተሰመረው ቦታ ይሁኑ።',
      )}
      title={title}
    >
      <ScanFrame busy={busy} cameraRef={cameraRef} uri={photo?.uri ?? null} />
      {failed ? (
        <Notice
          body={t(
            'Hold the page flat, avoid glare and keep the two lines inside the band.',
            'ገጹን ጠፍጣፋ ያድርጉ፣ ነጸብራቅን ያስወግዱ፣ ሁለቱ መስመሮች በተሰመረው ቦታ ይሁኑ።',
          )}
          icon="refresh-cw"
          title={t("Couldn't read the passport", 'ፓስፖርቱን ማንበብ አልተቻለም')}
        />
      ) : null}
    </ScreenShell>
  );
}
