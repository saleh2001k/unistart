/* eslint-disable @typescript-eslint/no-empty-object-type */
/**
 * Unistyles Configuration
 *
 * This file configures Unistyles with themes, breakpoints, and settings.
 * Import this file in your App.tsx to initialize the styling system.
 */

import { Platform } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { storage, STORAGE_KEYS } from './store/storage';
import { breakpoints, createThemes } from './theme';

// Create themes with default font scale initially
const themes = createThemes();

// Declare the Unistyles module types
type AppBreakpoints = typeof breakpoints;
type AppThemes = typeof themes;

// Get stored theme preference from MMKV
const getStoredThemeMode = (): 'light' | 'dark' | 'system' => {
  try {
    const storedData = storage.getString(STORAGE_KEYS.THEME);
    if (storedData) {
      // Plain string format written by the theme toggle button
      if (storedData === 'light' || storedData === 'dark') {
        return storedData;
      }
      // Legacy JSON format: { state: { themeMode: '...' } }
      const parsed = JSON.parse(storedData);
      return parsed?.state?.themeMode || 'system';
    }
  } catch {
    // Silently fall back to default
  }
  return 'system'; // Default to system theme
};

const storedThemeMode = getStoredThemeMode();

// Get the initial theme for web (adaptiveThemes has timing issues on web)
const getWebInitialTheme = (): 'light' | 'dark' => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }
  return 'light';
};

// Configure Unistyles with themes and breakpoints
StyleSheet.configure({
  themes,
  breakpoints,
  settings: {
    // On web, adaptiveThemes has timing issues during module initialization
    // So we manually detect the color scheme and set initialTheme instead
    ...(Platform.OS === 'web'
      ? {
          initialTheme:
            storedThemeMode === 'system'
              ? getWebInitialTheme()
              : storedThemeMode,
        }
      : storedThemeMode === 'system'
        ? { adaptiveThemes: true }
        : { initialTheme: storedThemeMode }),
  },
});

// Augment the Unistyles types with our custom themes and breakpoints
declare module 'react-native-unistyles' {
  export interface UnistylesBreakpoints extends AppBreakpoints {}
  export interface UnistylesThemes extends AppThemes {}
}
