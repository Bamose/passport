import { type CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { Button } from 'heroui-native';
import { useEffect, useRef, useState } from 'react';
import { Notice } from '@/components/notice';
import { ScreenShell } from '@/components/screen-shell';
import { useLanguage } from '@/hooks/use-language';
import {
  type CapturedPhoto,
  removeCachedPhoto,
  useCheckSession,
} from '@/providers/check-session-provider';
import { CameraPermission } from './camera-permission';
import { CaptureFrame } from './capture-frame';

const copy = {
  title: ['Capture the traveller', 'የተጓዡን ፊት ያንሱ'],
  subtitle: [
    'Ask the traveller to look at the camera, without glasses or a hat.',
    'ተጓዡ ያለ መነጽር ወይም ኮፍያ ወደ ካሜራው እንዲመለከት ይጠይቁ።',
  ],
  hint: [
    'Face inside the oval, neutral expression.',
    'ፊት በሞላላው ውስጥ፣ በመደበኛ አቀማመጥ።',
  ],
} as const;

export function CaptureScreen() {
  const { t } = useLanguage();
  const { patch, discardPhoto } = useCheckSession();
  const discardRef = useRef(discardPhoto);
  discardRef.current = discardPhoto;
  const draft = useRef<CapturedPhoto | null>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const mounted = useRef(true);
  const [photo, setPhoto] = useState<CapturedPhoto | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const title = t(copy.title[0], copy.title[1]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (draft.current) {
        discardRef.current('live', draft.current.uri);
      }
    };
  }, []);

  if (!permission?.granted) {
    return (
      <CameraPermission
        permission={permission}
        request={requestPermission}
        progress="face"
        title={title}
      />
    );
  }

  const onCapture = async () => {
    setBusy(true);
    setFailed(false);
    try {
      const result = await cameraRef.current?.takePictureAsync({
        base64: true,
        quality: 0.7,
      });
      if (!result?.base64) {
        setFailed(true);
        return;
      }
      const captured = { uri: result.uri, base64: result.base64 };
      if (!mounted.current) {
        removeCachedPhoto(captured);
        return;
      }
      patch({ livePhoto: captured });
      draft.current = captured;
      setPhoto(captured);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const onRetake = () => {
    draft.current = null;
    patch({ livePhoto: null });
    setPhoto(null);
  };

  const onUse = () => {
    draft.current = null;
    router.push('/check/result');
  };

  const footer = photo ? (
    <>
      <Button onPress={onUse} size="lg" variant="primary">
        <Button.Label>{t('Use this photo', 'ይህን ፎቶ ተጠቀም')}</Button.Label>
      </Button>
      <Button onPress={onRetake} size="lg" variant="outline">
        <Button.Label>{t('Retake', 'እንደገና አንሳ')}</Button.Label>
      </Button>
    </>
  ) : (
    <Button isDisabled={busy} onPress={onCapture} size="lg" variant="primary">
      <Button.Label>
        {busy ? t('Capturing…', 'በመነሳት ላይ…') : t('Take photo', 'ፎቶ አንሳ')}
      </Button.Label>
    </Button>
  );

  return (
    <ScreenShell
      cancelable
      footer={footer}
      progress="face"
      showBack
      subtitle={t(copy.subtitle[0], copy.subtitle[1])}
      title={title}
    >
      <CaptureFrame
        cameraRef={cameraRef}
        hint={
          photo
            ? t(
                'Check the photo is sharp and not cut off.',
                'ፎቶው ጥርት ያለ እና ያልተቆረጠ መሆኑን ያረጋግጡ።',
              )
            : t(copy.hint[0], copy.hint[1])
        }
        uri={photo?.uri ?? null}
      />
      {failed ? (
        <Notice
          body={t(
            'Hold the phone steady and try again.',
            'ስልኩን ሳያንቀሳቅሱ ይያዙ እና እንደገና ይሞክሩ።',
          )}
          title={t('Photo not taken', 'ፎቶ አልተነሳም')}
        />
      ) : null}
    </ScreenShell>
  );
}
