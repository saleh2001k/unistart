import { createMMKV } from 'react-native-mmkv';

export const STORAGE_KEYS = {
  NAV_RESTORE_KEY: 'nav_restore_path',
  THEME: 'theme', // light, dark, system
  LOCALE: 'locale', // en, ar
  FONT_FAMILY: 'font_family', // system, inter, poppins
  COLOR_TEMPLATE: 'color_template', // default, ocean, forest, sunset, lavender, rose, ember
  REDUCE_MOTION: 'reduce_motion', // 'true' | 'false'
} as const;

export const storage = createMMKV();
