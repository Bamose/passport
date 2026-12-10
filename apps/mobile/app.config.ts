import type { ConfigContext, ExpoConfig } from 'expo/config';

const APP_NAME = 'Photo Check';
const SLUG = 'photo-check';
const PACKAGE_NAME = 'et.photocheck.officer';
const SCHEME = 'photocheck';
const EAS_PROJECT_ID = 'aa7cfdb8-cc8c-4343-8552-79da67af869b';

type Variant = 'development' | 'staging' | 'production';

const VARIANT_API_DEFAULTS: Record<Variant, { apiUrl?: string }> = {
  development: {},
  staging: { apiUrl: 'http://10.0.2.2:5688' },
  production: { apiUrl: 'http://10.0.2.2:5688' },
};

function getVariant(): Variant {
  const raw = process.env.APP_VARIANT;
  return raw === 'staging' || raw === 'production' ? raw : 'development';
}

function getDynamicConfig(variant: Variant) {
  if (variant === 'production') {
    return { name: APP_NAME, id: PACKAGE_NAME, scheme: SCHEME };
  }
  const suffix = variant === 'staging' ? 'staging' : 'dev';
  return {
    name: `${APP_NAME} ${variant === 'staging' ? 'Staging' : 'Dev'}`,
    id: `${PACKAGE_NAME}.${suffix}`,
    scheme: `${SCHEME}-${suffix}`,
  };
}

export default ({ config }: ConfigContext): ExpoConfig => {
  const variant = getVariant();
  const dynamic = getDynamicConfig(variant);
  const apiUrl = (
    process.env.EXPO_PUBLIC_API_URL ?? VARIANT_API_DEFAULTS[variant].apiUrl
  )?.replace(/\/$/, '');

  return {
    ...config,
    name: dynamic.name,
    slug: SLUG,
    version: '0.1.0',
    owner: 'baamose',
    scheme: dynamic.scheme,
    orientation: 'portrait',
    userInterfaceStyle: 'automatic',
    icon: './assets/icon.png',
    newArchEnabled: true,
    ios: {
      ...config.ios,
      supportsTablet: true,
      bundleIdentifier: dynamic.id,
      infoPlist: {
        ...config.ios?.infoPlist,
        NSCameraUsageDescription:
          'Photo Check uses the camera to photograph the passport data page and the traveller.',
      },
    },
    android: {
      ...config.android,
      package: dynamic.id,
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#047857',
      },
      permissions: ['android.permission.CAMERA', 'android.permission.NFC'],
    },
    plugins: [
      ...(config.plugins ?? []),
      'expo-router',
      'expo-secure-store',
      [
        'expo-camera',
        {
          cameraPermission:
            'Photo Check uses the camera to photograph the passport data page and the traveller.',
          recordAudioAndroid: false,
        },
      ],
      [
        'expo-build-properties',
        {
          android: { usesCleartextTraffic: true },
          ios: { deploymentTarget: '15.5' },
        },
      ],
    ],
    experiments: { typedRoutes: true },
    extra: {
      ...config.extra,
      apiUrl,
      appVariant: variant,
      eas: { projectId: EAS_PROJECT_ID },
    },
  };
};
