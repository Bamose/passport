import { Tabs } from 'expo-router';
import { TabBar } from '@/components/tab-bar';
import { useLanguage } from '@/hooks/use-language';

export default function TabsLayout() {
  const { t } = useLanguage();
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tabs.Screen name="check" options={{ title: t('Check', 'ምርመራ') }} />
      <Tabs.Screen name="history" options={{ title: t('History', 'ታሪክ') }} />
      <Tabs.Screen
        name="settings"
        options={{ title: t('Settings', 'ቅንብሮች') }}
      />
    </Tabs>
  );
}
