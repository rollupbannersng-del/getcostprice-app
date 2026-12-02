import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { usePalette } from '../lib/theme';

export default function RootLayout() {
  const c = usePalette();
  const base = c.isDark ? DarkTheme : DefaultTheme;
  const theme = {
    ...base,
    colors: { ...base.colors, primary: c.accent, background: c.bg, card: c.card, text: c.text, border: c.border },
  };

  return (
    <SafeAreaProvider>
      <ThemeProvider value={theme}>
        <StatusBar style={c.isDark ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerTintColor: c.accent,
            headerTitleStyle: { color: c.text },
            headerStyle: { backgroundColor: c.card },
            contentStyle: { backgroundColor: c.bg },
            headerBackTitle: 'Back',
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="article/[id]" options={{ title: '' }} />
          <Stack.Screen name="category/[id]" options={{ title: 'Category' }} />
          <Stack.Screen name="search" options={{ title: 'Search' }} />
          <Stack.Screen name="tool/[slug]" options={{ title: 'Calculator' }} />
          <Stack.Screen name="about" options={{ title: 'About' }} />
        </Stack>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
