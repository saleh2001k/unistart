import { createMMKV } from 'react-native-mmkv';

export const STORAGE_KEYS = {
  NAV_RESTORE_KEY: 'nav_restore_path',
  THEME: 'theme', // light, dark, system
  LOCALE: 'locale', // en, ar
} as const;

export const storage = createMMKV();
