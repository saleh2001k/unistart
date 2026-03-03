import { createDarkTheme, createLightTheme } from '@/theme/themes';

import type { ThemeColors } from './types';
import { AnimationType, EasingType } from './types';

type AppThemeLight = ReturnType<typeof createLightTheme>;
type AppThemeDark = ReturnType<typeof createDarkTheme>;

function themeToFlatColors(theme: AppThemeLight | AppThemeDark): ThemeColors {
  const c = theme.colors;
  return {
    background: c.background.primary,
    foreground: c.text.primary,
    card: c.surface.primary,
    text: c.text.primary,
    textSecondary: c.text.secondary,
    border: c.border.primary,
    primary: c.button.primary,
    primaryForeground: c.button.primaryText,
    secondary: c.button.secondary,
    secondaryForeground: c.button.secondaryText,
    accent: c.interactive.primary.default,
    accentForeground: c.button.primaryText,
    destructive: c.status.error,
    destructiveForeground: c.text.white,
    muted: c.surface.secondary,
    mutedForeground: c.text.tertiary,
    success: c.status.success,
    warning: c.status.warning,
    info: c.status.info,
  };
}

export const lightColors: ThemeColors = themeToFlatColors(createLightTheme());
export const darkColors: ThemeColors = themeToFlatColors(createDarkTheme());

export const DEFAULT_ANIMATION_DURATION = 300;
export const DEFAULT_ANIMATION_TYPE = AnimationType.WipeDown;
export const DEFAULT_SWITCH_DELAY = 80;
export const DEFAULT_EASING = EasingType.EaseOut;
