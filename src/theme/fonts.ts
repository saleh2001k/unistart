/**
 * Font Configuration
 *
 * This file defines the font families used in the design system.
 * Poppins and SF Pro Display are the primary font families.
 */

export const fonts = {
  // Primary font families
  poppins: 'Poppins',
  sfProDisplay: 'SF Pro Display',

  // System fallbacks
  system:
    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
} as const;

export type FontFamily = keyof typeof fonts;
