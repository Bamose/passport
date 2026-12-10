import { Feather } from '@expo/vector-icons';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { type HeroUINativeConfig, HeroUINativeProvider } from 'heroui-native';
import { type PropsWithChildren, useEffect, useMemo, useState } from 'react';
import { AppState } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useSyncChecks } from '@/hooks/use-sync-checks';
import { CheckSessionProvider } from '@/providers/check-session-provider';
import { SettingsProvider } from '@/providers/settings-provider';
import { isTransientError } from '@/services/api-request';

function AuditSync() {
  const { mutate } = useSyncChecks();
  useEffect(() => {
    const retry = () => {
      if (AppState.currentState === 'active') {
        mutate();
      }
    };
    retry();
    const timer = setInterval(retry, 30_000);
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        retry();
      }
    });
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, [mutate]);
  return null;
}

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        gcTime: 5 * 60_000,
        networkMode: 'always',
        refetchOnWindowFocus: false,
        retry: (count, error) => count < 1 && isTransientError(error),
        staleTime: 30_000,
      },
      mutations: { networkMode: 'always', retry: false },
    },
  });
}

function ThemedHeroUIProvider({ children }: PropsWithChildren) {
  const insets = useSafeAreaInsets();

  const config = useMemo<HeroUINativeConfig>(
    () => ({
      devInfo: { stylingPrinciples: false },
      textProps: { maxFontSizeMultiplier: 1.4, minimumFontScale: 0.9 },
      toast: {
        defaultProps: { placement: 'top', variant: 'default' },
        insets: {
          bottom: insets.bottom + 12,
          left: 16,
          right: 16,
          top: insets.top + 8,
        },
        maxVisibleToasts: 2,
      },
    }),
    [insets.top, insets.bottom],
  );

  return (
    <HeroUINativeProvider config={config}>{children}</HeroUINativeProvider>
  );
}

export function AppProviders({ children }: PropsWithChildren) {
  const [queryClient] = useState(createQueryClient);
  const [fontsLoaded] = useFonts(Feather.font);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <ThemedHeroUIProvider>
          <QueryClientProvider client={queryClient}>
            <AuditSync />
            <SettingsProvider>
              <CheckSessionProvider>{children}</CheckSessionProvider>
            </SettingsProvider>
          </QueryClientProvider>
        </ThemedHeroUIProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}
