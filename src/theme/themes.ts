/**
 * Theme Definitions
 *
 * Defines the complete theme structure using design tokens.
 * Each theme provides semantic color mappings and component-specific styles.
 */

import { borderRadius, colors, shadows, spacing, typography } from './tokens';

// Base theme structure that all themes extend
const createBaseTheme = () => ({
  typography,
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

// Light theme factory
export const createLightTheme = () =>
  ({
    ...createBaseTheme(),
    colors: {
      // Background colors
      background: {
        primary: colors.background.default,
        secondary: colors.primary.lightest,
        tertiary: colors.gray[100],
        elevated: colors.white,
        overlay: 'rgba(0, 0, 0, 0.5)',
        gray100: colors.background.gray100,
        gray400: colors.background.gray400,
      },

      // Surface colors
      surface: {
        primary: colors.white,
        secondary: colors.primary.lightest,
        tertiary: colors.gray[100],
        accent: colors.primary.lighter,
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
        additional: colors.text.additional,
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
        primary: colors.button.primary,
        primaryPressed: colors.button.primaryPressed,
        primaryButtonStroke: colors.button.primaryButtonStroke,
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
        accent: colors.primary.light,
        error: colors.red.light,
        warning: colors.orange.light,
        success: colors.green.light,
        info: colors.secondary.lighter,
      },

      // Interactive colors
      interactive: {
        primary: {
          default: colors.primary.primary,
          hover: colors.primary.dark,
          pressed: colors.primary.dark,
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
  }) as const;

// Dark theme factory
export const createDarkTheme = () =>
  ({
    ...createBaseTheme(),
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
        accent: colors.primary.primary,
        error: colors.red.light,
        warning: colors.orange.light,
        success: colors.green.light,
        info: colors.secondary.lighter,
        white: colors.white,
        black: colors.black,
      },
      button: {
        primary: colors.button.primaryDark,
        primaryPressed: colors.button.primaryDark,
        primaryButtonStroke: colors.button.primaryButtonStroke,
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
        accent: colors.primary.primary,
        error: colors.red.primary,
        warning: colors.orange.primary,
        success: colors.green.primary,
        info: colors.secondary.lighter,
      },

      // Interactive colors
      interactive: {
        primary: {
          default: colors.primary.primary,
          hover: colors.primary.dark,
          pressed: colors.primary.dark,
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
  }) as const;
// Default themes (backward compatibility)
export const lightTheme = createLightTheme();
export const darkTheme = createDarkTheme();

// Export all themes
export const createThemes = () => ({
  light: createLightTheme(),
  dark: createDarkTheme(),
});

// Default themes object
export const themes = createThemes();

// Theme names type
export type ThemeName = keyof typeof themes;
