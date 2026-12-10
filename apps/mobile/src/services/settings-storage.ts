import type { MorphMode } from '@photo-check/contracts';
import { randomUUID } from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

export const mockScenarios = [
  'genuine',
  'photo-swap',
  'impostor',
  'morph',
  'tampered-chip',
  'no-chip',
] as const;

export type MockScenario = (typeof mockScenarios)[number];

export const appearances = ['system', 'light', 'dark'] as const;

export type Appearance = (typeof appearances)[number];

export type AppSettings = {
  appearance: Appearance;
  language: 'en' | 'am';
  morphMode: MorphMode;
  mockScenario: MockScenario;
  deviceId: string;
};

const KEY = 'photo-check.settings';

const defaults: Omit<AppSettings, 'deviceId'> = {
  appearance: 'system',
  language: 'en',
  morphMode: 'silent',
  mockScenario: 'genuine',
};

export async function loadSettings(): Promise<AppSettings> {
  const raw = await SecureStore.getItemAsync(KEY);
  const stored = raw ? (JSON.parse(raw) as Partial<AppSettings>) : {};
  const settings: AppSettings = {
    ...defaults,
    ...stored,
    appearance: appearances.includes(stored.appearance as Appearance)
      ? (stored.appearance as Appearance)
      : defaults.appearance,
    deviceId: stored.deviceId ?? randomUUID(),
  };

  if (!stored.deviceId) {
    await SecureStore.setItemAsync(KEY, JSON.stringify(settings));
  }

  return settings;
}

export async function saveSettings(settings: AppSettings) {
  await SecureStore.setItemAsync(KEY, JSON.stringify(settings));
}
