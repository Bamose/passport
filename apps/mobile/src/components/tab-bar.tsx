import { Feather } from '@expo/vector-icons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useThemeColor } from 'heroui-native';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const icons = {
  check: 'shield',
  history: 'clock',
  settings: 'settings',
} as const;

export function TabBar({ descriptors, navigation, state }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const [accent, inactive] = useThemeColor(['accent', 'muted']);

  return (
    <View
      className="flex-row border-t border-separator bg-surface"
      style={{
        paddingBottom: Math.max(insets.bottom, 10),
        paddingTop: 6,
      }}
    >
      {state.routes.map((route, index) => {
        const options = descriptors[route.key]?.options;
        const isFocused = state.index === index;
        const label = options?.title ?? route.name;
        const icon = icons[route.name as keyof typeof icons] ?? 'circle';

        const onPress = () => {
          const event = navigation.emit({
            canPreventDefault: true,
            target: route.key,
            type: 'tabPress',
          });
          if (!(isFocused || event.defaultPrevented)) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <Pressable
            accessibilityLabel={label}
            accessibilityRole="button"
            accessibilityState={{ selected: isFocused }}
            className="min-h-14 flex-1 items-center justify-center gap-1"
            key={route.key}
            onPress={onPress}
          >
            <View
              className={`h-8 w-16 items-center justify-center rounded-full ${isFocused ? 'bg-accent-soft' : ''}`}
            >
              <Feather
                color={isFocused ? accent : inactive}
                name={icon}
                size={20}
              />
            </View>
            <Text
              className={`text-xs font-semibold ${isFocused ? 'text-accent' : 'text-muted'}`}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
