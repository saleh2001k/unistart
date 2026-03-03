/**
 * Design System Tokens
 *
 * This file contains the core design tokens that form the foundation
 * of our design system. These tokens are used across all themes.
 */

import { LinearTransition } from 'react-native-reanimated';

export const LINEAR_TRANSITION = LinearTransition.damping(100);

// export const GESTURE_DIRECTION =

// Minimal color palette
export const colors = {
  // Base colors
  black: '#000000',
  white: '#FFFFFF',

  // Gray scale
  gray: {
    50: '#FAFAFA', // GRAY 000
    100: '#F5F5F5', // GRAY 100
    200: '#EEEEEE', // GRAY 200
    300: '#E0E0E0', // GRAY 300
    400: '#BDBDBD', // GRAY 400
    500: '#9E9E9E', // GRAY 500
    600: '#494C58', // GRAY 600
    700: '#2B2E39', // GRAY 700
    800: '#12141A', // GRAY 800
    900: '#060B15', // GRAY 900
    950: '#0A0A0A',
  },

  // Primary colors (Yellow/Orange)
  primary: {
    dark: '#FFC50E',
    primary: '#FFD44D',
    light: '#FFE180',
    lighter: '#FFEDB3',
    lightest: '#FFF9E5',
  },

  button: {
    primary: '#FFD44D',
    primaryPressed: '#FFD44D',
    primaryDark: '#FFC50E',
    primaryButtonStroke: '#edb707',
    primaryText: '#4E3B00',
    disabled: '#EEEEEE',
    disabledText: '#BDBDBD',
    secondary: '#F5F5F5',
    secondaryButtonStroke: '#B6BEFF',
    secondaryDark: '##DDF2F7',
    secondaryPressed: '#F5F5F5',
    secondaryText: '#161616',
  },

  // Secondary colors (Blue/Teal)
  secondary: {
    dark: '#081D22',
    primary: '#0E333C',
    light: '#2892AC',
    lighter: '#53BDD7',
    lightest: '#DDF2F7',
  },

  // Text colors
  text: {
    primary: '#FFFFFF',
    primary2: '#161616',
    secondary: '#7B7B8D',
    secondary2: '#A8A8B8',
    additional: '#4E3B00',
  },

  // Line/Border colors
  line: {
    border: '#EEEEEE',
    divider: '#F0F0F0',
    borderDark: '#242E2E',
    dividerDark: '#1E2121',
  },

  // Background colors
  background: {
    default: '#FFFFFF',
    gray100: '#121414',
    gray400: '#DDDDDD',
    dark: '#03070E',
  },

  // Alert colors - Red
  red: {
    dark: '#A31814',
    primary: '#C61B0F',
    light: '#F04539',
    lighter: '#F69088',
    lightest: '#FCDAD7',
  },

  // Alert colors - Orange
  orange: {
    dark: '#DE8107',
    primary: '#F89B21',
    light: '#FBC784',
    lighter: '#FDDEB5',
    lightest: '#FEF4E6',
  },

  // Alert colors - Green
  green: {
    dark: '#219E54',
    primary: '#37C06F',
    light: '#97EEBB',
    lighter: '#E7FCEE',
    lightest: '#F1FFF6',
  },

  // Additional colors
  additional: {
    light: {
      1: '#FEE799',
      2: '#FFE0DC',
      3: '#FFF3D3',
      4: '#EDF8E7',
      5: '#FDF3F0',
      6: '#FCF7EC',
      7: '#EFF7FF',
    },
    dark: {
      1: '#1C131B',
      2: '#171921',
      3: '#141F21',
      4: '#121E2E',
      5: '#201C1F',
    },
  },
} as const;

// Typography tokens
export const typography = {
  fontFamily: {
    primary: 'Poppins',
    display: 'SF Pro Display',
    mono: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
  },

  // Heading styles
  heading: {
    h1: {
      fontSize: 40,
      fontWeight: '700' as const, // Bold
      fontFamily: 'Poppins',
    },
    h2: {
      fontSize: 32,
      fontWeight: '700' as const, // Bold
      fontFamily: 'Poppins',
    },
    h3: {
      fontSize: 28,
      fontWeight: '600' as const, // SemiBold
      fontFamily: 'Poppins',
    },
    h4: {
      fontSize: 24,
      fontWeight: '700' as const, // Bold
      fontFamily: 'Poppins',
    },
    h5: {
      fontSize: 20,
      fontWeight: '700' as const, // Bold
      fontFamily: 'Poppins',
    },
    h6: {
      fontSize: 18,
      fontWeight: '700' as const, // Bold
      fontFamily: 'Poppins',
    },
  },

  // Body text styles
  body: {
    xlarge: {
      fontSize: 18,
      fontFamily: 'SF Pro Display',
      variants: {
        bold: { fontWeight: '700' as const },
        semibold: { fontWeight: '600' as const },
        medium: { fontWeight: '500' as const },
        regular: { fontWeight: '400' as const },
      },
    },
    large: {
      fontSize: 16,
      fontFamily: 'SF Pro Display',
      variants: {
        bold: { fontWeight: '700' as const },
        semibold: { fontWeight: '600' as const },
        medium: { fontWeight: '500' as const },
        regular: { fontWeight: '400' as const },
      },
    },
    medium: {
      fontSize: 14,
      fontFamily: 'SF Pro Display',
      variants: {
        bold: { fontWeight: '700' as const },
        semibold: { fontWeight: '600' as const },
        medium: { fontWeight: '500' as const },
        regular: { fontWeight: '400' as const },
      },
    },
    small: {
      fontSize: 12,
      fontFamily: 'SF Pro Display',
      variants: {
        bold: { fontWeight: '700' as const },
        semibold: { fontWeight: '600' as const },
        medium: { fontWeight: '500' as const },
        regular: { fontWeight: '400' as const },
      },
    },
    xsmall: {
      fontSize: 10,
      fontFamily: 'SF Pro Display',
      variants: {
        bold: { fontWeight: '700' as const },
        semibold: { fontWeight: '600' as const },
        medium: { fontWeight: '500' as const },
        regular: { fontWeight: '400' as const },
      },
    },
  },

  // Caption styles
  caption: {
    large: {
      fontSize: 12,
      fontFamily: 'SF Pro Display',
      variants: {
        bold: { fontWeight: '700' as const },
        semibold: { fontWeight: '600' as const },
        medium: { fontWeight: '500' as const },
        regular: { fontWeight: '400' as const },
      },
    },
    small: {
      fontSize: 10,
      fontFamily: 'SF Pro Display',
      variants: {
        bold: { fontWeight: '700' as const },
        semibold: { fontWeight: '600' as const },
        medium: { fontWeight: '500' as const },
        regular: { fontWeight: '400' as const },
      },
    },
  },

  // Legacy fontSize (for backward compatibility)
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
    '6xl': 60,
    '7xl': 72,
    '8xl': 96,
    '9xl': 128,
  },

  fontWeight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    black: '900',
  },

  lineHeight: {
    none: 10,
    tight: 12,
    snug: 14,
    normal: 16,
    relaxed: 18,
    loose: 20,
  },

  letterSpacing: {
    tighter: -0.05,
    tight: -0.025,
    normal: 0,
    wide: 0.025,
    wider: 0.05,
    widest: 0.1,
  },
} as const;

// Spacing tokens
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  11: 44,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  28: 112,
  32: 128,
  36: 144,
  40: 160,
  44: 176,
  48: 192,
  52: 208,
  56: 224,
  60: 240,
  64: 256,
  72: 288,
  80: 320,
  96: 384,
} as const;

// Border radius tokens
export const borderRadius = {
  none: 0,
  sm: 2,
  base: 4,
  md: 6,
  lg: 8,
  xl: 12,
  '2xl': 16,
  '3xl': 24,
  full: 9999,
} as const;

// Border width tokens
export const borderWidth = {
  0: 0,
  1: 1,
  2: 2,
  4: 4,
  8: 8,
} as const;

// Shadow tokens
export const shadows = {
  sm: {
    boxShadow: '0px 1px 2px 0px rgba(0, 0, 0, 0.05)',
  },
  base: {
    boxShadow: '0px 1px 3px 0px rgba(0, 0, 0, 0.1)',
  },
  md: {
    boxShadow: '0px 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  lg: {
    boxShadow: '0px 10px 15px -3px rgba(0, 0, 0, 0.1)',
  },
  xl: {
    boxShadow: '0px 20px 25px -5px rgba(0, 0, 0, 0.1)',
  },
  '2xl': {
    boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.15)',
  },
} as const;

// Z-index tokens
export const zIndex = {
  hide: -1,
  auto: 'auto',
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  skipLink: 1600,
  toast: 1700,
  tooltip: 1800,
} as const;

// Opacity tokens
export const opacity = {
  0: 0,
  5: 0.05,
  10: 0.1,
  20: 0.2,
  25: 0.25,
  30: 0.3,
  40: 0.4,
  50: 0.5,
  60: 0.6,
  70: 0.7,
  75: 0.75,
  80: 0.8,
  90: 0.9,
  95: 0.95,
  100: 1,
} as const;

// Animation durations
export const duration = {
  75: 75,
  100: 100,
  150: 150,
  200: 200,
  300: 300,
  500: 500,
  700: 700,
  1000: 1000,
} as const;

// Easing curves
export const easing = {
  linear: 'linear',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
} as const;
