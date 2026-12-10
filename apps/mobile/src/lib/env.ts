import Constants from 'expo-constants';

const extra = (Constants.expoConfig?.extra ?? {}) as {
  apiUrl?: string;
  appVariant?: string;
};

const appVariant = extra.appVariant ?? 'development';
const devHost = Constants.expoConfig?.hostUri?.split(':')[0];

export const env = {
  apiUrl: extra.apiUrl ?? `http://${devHost ?? '10.0.2.2'}:5688`,
  apiKey: process.env.EXPO_PUBLIC_API_KEY ?? '',
  appVariant,
  demoAllowed: appVariant !== 'production',
  mockHardware:
    appVariant !== 'production' &&
    process.env.EXPO_PUBLIC_MOCK_HARDWARE === 'true',
};
