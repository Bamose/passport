import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Uniwind } from 'uniwind';

import {
  type AppSettings,
  loadSettings,
  saveSettings,
} from '@/services/settings-storage';

type SettingsContextValue = {
  settings: AppSettings | null;
  update: (patch: Partial<Omit<AppSettings, 'deviceId'>>) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: PropsWithChildren) {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadSettings()
      .then((loaded) => {
        Uniwind.setTheme(loaded.appearance);
        setSettings(loaded);
      })
      .catch(() => undefined)
      .finally(() => setReady(true));
  }, []);

  const update = useCallback(
    (patch: Partial<Omit<AppSettings, 'deviceId'>>) => {
      if (patch.appearance) {
        Uniwind.setTheme(patch.appearance);
      }
      setSettings((current) => {
        if (!current) {
          return current;
        }
        const next = { ...current, ...patch };
        saveSettings(next).catch(() => undefined);
        return next;
      });
    },
    [],
  );

  return (
    <SettingsContext.Provider value={{ settings, update }}>
      {ready ? children : null}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used inside SettingsProvider');
  }
  return context;
}
