import { useColorScheme } from 'react-native';
import { BRAND } from './config';

const light = {
  bg: '#f4f6f9',
  card: '#ffffff',
  text: '#0f1b2d',
  muted: '#5b6778',
  border: '#e3e7ee',
  chip: '#ffffff',
  accent: BRAND.red,
  accentSoft: '#fde8e8',
};

const dark: typeof light = {
  bg: '#0d1117',
  card: '#161b22',
  text: '#e8edf3',
  muted: '#9aa5b4',
  border: '#262d37',
  chip: '#1c232d',
  accent: '#ef4444',
  accentSoft: '#3a1a1a',
};

export type Palette = typeof light;

export function usePalette(): Palette & { isDark: boolean } {
  const scheme = useColorScheme();
  return scheme === 'dark' ? { ...dark, isDark: true } : { ...light, isDark: false };
}
