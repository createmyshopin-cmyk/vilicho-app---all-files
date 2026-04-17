import { Theme } from '@/constants/Theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const Colors = {
  light: {
    text: Theme.colors.onSurface,
    background: Theme.colors.surface,
    tint: Theme.colors.primary,
    icon: Theme.colors.onSurfaceVariant,
    tabIconDefault: Theme.colors.onSurfaceVariant,
    tabIconSelected: Theme.colors.primary,
  },
  dark: {
    text: Theme.colors.onSurface,
    background: Theme.colors.surface,
    tint: Theme.colors.primary,
    icon: Theme.colors.onSurfaceVariant,
    tabIconDefault: Theme.colors.onSurfaceVariant,
    tabIconSelected: Theme.colors.primary,
  },
};

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark
) {
  const theme = useColorScheme() ?? 'dark'; // The app is dark mode by design
  const colorFromProps = props[theme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return Colors[theme][colorName];
  }
}
