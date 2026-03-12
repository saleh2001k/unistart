/**
 * Theme Definitions
 *
 * Defines the complete theme structure using design tokens.
 * Each theme provides semantic color mappings and component-specific styles.
 */

import type { PrimaryPalette } from './colorTemplates';
import { borderRadius, colors, shadows, spacing, typography } from './tokens';

// Base theme structure that all themes extend
const createBaseTheme = (fontFamily?: string) => ({
  typography: fontFamily
    ? {
        ...typography,
        fontFamily: {
          ...typography.fontFamily,
          primary: fontFamily,
        },
        heading: {
          h1: { ...typography.heading.h1, fontFamily },
          h2: { ...typography.heading.h2, fontFamily },
          h3: { ...typography.heading.h3, fontFamily },
          h4: { ...typography.heading.h4, fontFamily },
          h5: { ...typography.heading.h5, fontFamily },
          h6: { ...typography.heading.h6, fontFamily },
        },
      }
    : typography,
  spacing,
  borderRadius,
  shadows,

  // Component-specific tokens
  components: {
    button: {
      height: {
        sm: 32,
        md: 40,
        lg: 48,
        xl: 56,
      },
      padding: {
        sm: { horizontal: spacing[3], vertical: spacing[2] },
        md: { horizontal: spacing[4], vertical: spacing[3] },
        lg: { horizontal: spacing[6], vertical: spacing[4] },
        xl: { horizontal: spacing[8], vertical: spacing[5] },
      },
    },
    input: {
      height: {
        sm: 32,
        md: 40,
        lg: 48,
      },
      padding: {
        horizontal: spacing[3],
        vertical: spacing[2],
      },
    },
    card: {
      padding: spacing[4],
      borderRadius: borderRadius.lg,
    },
  },
});

export type ThemeOptions = {
  palette?: PrimaryPalette;
  fontFamily?: string;
};

// Light theme factory
export const createLightTheme = (options?: ThemeOptions) => {
  const p = options?.palette ?? null;

  return {
    ...createBaseTheme(options?.fontFamily),
    colors: {
      // Background colors
      background: {
        primary: colors.background.default,
        secondary: p ? p.lightest : colors.primary.lightest,
        tertiary: colors.gray[100],
        elevated: colors.white,
        overlay: 'rgba(0, 0, 0, 0.5)',
        gray100: colors.background.gray100,
        gray400: colors.background.gray400,
      },

      // Surface colors
      surface: {
        primary: colors.white,
        secondary: p ? p.lightest : colors.primary.lightest,
        tertiary: colors.gray[100],
        accent: p ? p.lighter : colors.primary.lighter,
        error: colors.red.lightest,
        warning: colors.orange.lightest,
        success: colors.green.lightest,
        info: colors.secondary.lightest,
      },

      // Text colors
      text: {
        primary: colors.text.primary2,
        primary2: colors.text.primary2,
        secondary: colors.text.secondary,
        secondary2: colors.text.secondary2,
        additional: p ? p.dark : colors.text.additional,
        tertiary: colors.gray[500],
        disabled: colors.gray[400],
        inverse: colors.text.primary,
        accent: colors.secondary.primary,
        error: colors.red.primary,
        warning: colors.orange.primary,
        success: colors.green.primary,
        info: colors.secondary.light,
        white: colors.white,
        black: colors.black,
      },

      button: {
        primary: p ? p.primary : colors.button.primary,
        primaryPressed: p ? p.dark : colors.button.primaryPressed,
        primaryButtonStroke: p ? p.dark : colors.button.primaryButtonStroke,
        primaryText: colors.button.primaryText,
        disabled: colors.button.disabled,
        disabledText: colors.button.disabledText,
        secondary: colors.button.secondary,
        secondaryPressed: colors.button.secondaryPressed,
        secondaryButtonStroke: colors.button.secondaryButtonStroke,
        secondaryText: colors.button.secondaryText,
      },

      // Border colors
      border: {
        primary: colors.line.border,
        secondary: colors.line.divider,
        divider: colors.line.divider,
        accent: p ? p.light : colors.primary.light,
        error: colors.red.light,
        warning: colors.orange.light,
        success: colors.green.light,
        info: colors.secondary.lighter,
      },

      // Interactive colors
      interactive: {
        primary: {
          default: p ? p.primary : colors.primary.primary,
          hover: p ? p.dark : colors.primary.dark,
          pressed: p ? p.dark : colors.primary.dark,
          disabled: colors.gray[300],
        },
        secondary: {
          default: colors.secondary.primary,
          hover: colors.secondary.light,
          pressed: colors.secondary.dark,
          disabled: colors.gray[200],
        },
        destructive: {
          default: colors.red.primary,
          hover: colors.red.dark,
          pressed: colors.red.dark,
          disabled: colors.gray[300],
        },
      },

      // Status colors
      status: {
        error: colors.red.primary,
        warning: colors.orange.primary,
        success: colors.green.primary,
        info: colors.secondary.light,
      },

      // Alert colors
      alert: {
        error: colors.red,
        warning: colors.orange,
        success: colors.green,
      },

      // Additional colors for light mode
      additional: colors.additional.light,

      // Raw color tokens for direct access
      raw: colors,
    },
  } as const;
};

// Dark theme factory
export const createDarkTheme = (options?: ThemeOptions) => {
  const p = options?.palette ?? null;

  return {
    ...createBaseTheme(options?.fontFamily),
    colors: {
      // Background colors
      background: {
        primary: colors.background.dark,
        secondary: colors.secondary.primary,
        tertiary: colors.gray[900],
        elevated: colors.secondary.primary,
        overlay: 'rgba(0, 0, 0, 0.7)',
        gray100: colors.background.gray100,
        gray400: colors.background.gray400,
      },

      // Surface colors
      surface: {
        primary: colors.secondary.primary,
        secondary: colors.secondary.dark,
        tertiary: colors.gray[700],
        accent: colors.secondary.light,
        error: colors.red.dark,
        warning: colors.orange.dark,
        success: colors.green.dark,
        info: colors.secondary.light,
      },

      // Text colors
      text: {
        primary: colors.text.primary,
        primary2: colors.text.primary2,
        secondary: colors.text.secondary,
        secondary2: colors.text.secondary2,
        additional: colors.text.additional,
        tertiary: colors.gray[400],
        disabled: colors.gray[500],
        inverse: colors.text.primary2,
        accent: p ? p.primary : colors.primary.primary,
        error: colors.red.light,
        warning: colors.orange.light,
        success: colors.green.light,
        info: colors.secondary.lighter,
        white: colors.white,
        black: colors.black,
      },

      button: {
        primary: p ? p.dark : colors.button.primaryDark,
        primaryPressed: p ? p.dark : colors.button.primaryDark,
        primaryButtonStroke: p ? p.dark : colors.button.primaryButtonStroke,
        primaryText: colors.button.primaryText,
        disabled: colors.button.disabled,
        disabledText: colors.button.disabledText,
        secondary: colors.button.secondaryDark,
        secondaryPressed: colors.button.secondaryPressed,
        secondaryButtonStroke: colors.button.secondaryButtonStroke,
        secondaryText: colors.button.secondaryText,
      },

      // Border colors
      border: {
        primary: colors.line.borderDark,
        secondary: colors.line.dividerDark,
        divider: colors.line.dividerDark,
        accent: p ? p.primary : colors.primary.primary,
        error: colors.red.primary,
        warning: colors.orange.primary,
        success: colors.green.primary,
        info: colors.secondary.lighter,
      },

      // Interactive colors
      interactive: {
        primary: {
          default: p ? p.primary : colors.primary.primary,
          hover: p ? p.dark : colors.primary.dark,
          pressed: p ? p.dark : colors.primary.dark,
          disabled: colors.gray[600],
        },
        secondary: {
          default: colors.secondary.light,
          hover: colors.secondary.lighter,
          pressed: colors.secondary.primary,
          disabled: colors.gray[700],
        },
        destructive: {
          default: colors.red.primary,
          hover: colors.red.dark,
          pressed: colors.red.dark,
          disabled: colors.gray[600],
        },
      },

      // Status colors
      status: {
        error: colors.red.light,
        warning: colors.orange.light,
        success: colors.green.light,
        info: colors.secondary.lighter,
      },

      // Alert colors
      alert: {
        error: colors.red,
        warning: colors.orange,
        success: colors.green,
      },

      // Additional colors for dark mode
      additional: colors.additional.dark,

      // Raw color tokens for direct access
      raw: colors,
    },
  } as const;
};

// Default themes (backward compatibility)
export const lightTheme = createLightTheme();
export const darkTheme = createDarkTheme();

// Export all themes
export const createThemes = (options?: ThemeOptions) => ({
  light: createLightTheme(options),
  dark: createDarkTheme(options),
});

// Default themes object
export const themes = createThemes();

// Theme names type
export type ThemeName = keyof typeof themes;
