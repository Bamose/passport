import 'react-native-gesture-handler';
import '../global.css';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useResolvedAppTheme } from '@/hooks/use-resolved-app-theme';
import { AppProviders } from '@/providers/app-providers';

function AppStatusBar() {
  const theme = useResolvedAppTheme();
  return <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />;
}

export default function RootLayout() {
  return (
    <AppProviders>
      <AppStatusBar />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="check" />
      </Stack>
    </AppProviders>
  );
}
