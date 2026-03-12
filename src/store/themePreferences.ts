/**
 * Theme Preferences
 *
 * Synchronous MMKV helpers for reading and writing theme-related user preferences.
 * All functions are pure MMKV reads/writes — no React state, no context, no re-renders.
 */

import { storage, STORAGE_KEYS } from './storage';

export type FontFamilyKey =
  | 'system'
  | 'inter'
  | 'poppins'
  | 'cairo'
  | 'tajawal';
export type ColorTemplateId =
  | 'default'
  | 'ocean'
  | 'forest'
  | 'sunset'
  | 'lavender'
  | 'rose'
  | 'ember';

// ─── Font Family ─────────────────────────────────────────────────────────────

export const getStoredFontFamily = (): FontFamilyKey => {
  const stored = storage.getString(STORAGE_KEYS.FONT_FAMILY);
  if (
    stored === 'inter' ||
    stored === 'poppins' ||
    stored === 'cairo' ||
    stored === 'tajawal' ||
    stored === 'system'
  ) {
    return stored;
  }
  return 'system';
};

export const setStoredFontFamily = (key: FontFamilyKey): void => {
  storage.set(STORAGE_KEYS.FONT_FAMILY, key);
};

export const fontFamilyValues: Record<FontFamilyKey, string> = {
  system: 'System',
  inter: 'Inter',
  poppins: 'Poppins',
  cairo: 'Cairo',
  tajawal: 'Tajawal',
};

// ─── Color Template ───────────────────────────────────────────────────────────

export const getStoredColorTemplate = (): ColorTemplateId => {
  const stored = storage.getString(STORAGE_KEYS.COLOR_TEMPLATE);
  const valid: ColorTemplateId[] = [
    'default',
    'ocean',
    'forest',
    'sunset',
    'lavender',
    'rose',
    'ember',
  ];
  if (stored && valid.includes(stored as ColorTemplateId)) {
    return stored as ColorTemplateId;
  }
  return 'default';
};

export const setStoredColorTemplate = (id: ColorTemplateId): void => {
  storage.set(STORAGE_KEYS.COLOR_TEMPLATE, id);
};

// ─── Reduce Motion ────────────────────────────────────────────────────────────

export const getStoredReduceMotion = (): boolean => {
  return storage.getString(STORAGE_KEYS.REDUCE_MOTION) === 'true';
};

export const setStoredReduceMotion = (value: boolean): void => {
  storage.set(STORAGE_KEYS.REDUCE_MOTION, String(value));
};
