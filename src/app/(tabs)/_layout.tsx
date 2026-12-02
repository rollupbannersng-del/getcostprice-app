import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { Pressable, type ColorValue } from 'react-native';
import { usePalette } from '../../lib/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

function icon(name: IconName) {
  return ({ color, size }: { color: ColorValue; size: number }) => <Ionicons name={name} color={typeof color === "string" ? color : undefined} size={size} />;
}

export default function TabLayout() {
  const c = usePalette();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: c.accent,
        tabBarInactiveTintColor: c.muted,
        tabBarStyle: { backgroundColor: c.card, borderTopColor: c.border },
        headerStyle: { backgroundColor: c.card },
        headerTitleStyle: { color: c.text, fontWeight: '700' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'GetCostPrice',
          tabBarLabel: 'Home',
          tabBarIcon: icon('home-outline'),
          headerRight: () => (
            <Pressable onPress={() => router.push('/about')} accessibilityLabel="About GetCostPrice" hitSlop={12} style={{ marginRight: 16 }}>
              <Ionicons name="information-circle-outline" size={24} color={c.text} />
            </Pressable>
          ),
        }}
      />
      <Tabs.Screen name="categories" options={{ title: 'Categories', tabBarIcon: icon('grid-outline') }} />
      <Tabs.Screen name="tools" options={{ title: 'Calculators', tabBarIcon: icon('calculator-outline') }} />
      <Tabs.Screen name="saved" options={{ title: 'Saved', tabBarIcon: icon('bookmark-outline') }} />
    </Tabs>
  );
}
