import { getLocales } from 'expo-localization';
import * as Updates from 'expo-updates';
import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { I18nManager, Platform, Settings } from 'react-native';
import RNRestart from 'react-native-restart-newarch';

import i18n from '../i18n/i18n';
import { storage, STORAGE_KEYS } from '../store/storage';

// RTL is initialized synchronously in src/i18n/rtl.ts (imported before this
// module in _layout.tsx). This context only needs to keep JS state in sync.

export type Locale = 'en' | 'ar';

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale, returnPath?: string) => Promise<void>;
  isRTL: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLocale(): Locale {
  const code = getLocales()[0]?.languageCode ?? 'en';
  return code === 'ar' ? 'ar' : 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const stored = storage.getString(STORAGE_KEYS.LOCALE);
    const initial =
      (stored === 'ar' || stored === 'en' ? stored : null) ??
      getInitialLocale();
    i18n.changeLanguage(initial);
    return initial;
  });

  const setLocale = useCallback(
    async (newLocale: Locale, returnPath?: string) => {
      if (newLocale !== 'en' && newLocale !== 'ar') return;

      storage.set(STORAGE_KEYS.LOCALE, newLocale);

      if (returnPath) {
        storage.set(STORAGE_KEYS.NAV_RESTORE_KEY, returnPath);
      }

      i18n.changeLanguage(newLocale);
      setLocaleState(newLocale);

      if (Platform.OS === 'web') return;

      const isRTL = newLocale === 'ar';
      I18nManager.allowRTL(true);
      I18nManager.forceRTL(isRTL);

      // iOS: tell UIKit the app's language so UINavigationController flips its
      // animation direction and swipe-back gesture edge on the next FULL restart.
      // I18nManager alone only affects Yoga layout — it has no effect on native
      // UIKit components. AppleLanguages is the canonical iOS mechanism for this.
      if (Platform.OS === 'ios') {
        Settings.set({ AppleLanguages: [newLocale] });
      }

      try {
        if (__DEV__) {
          RNRestart.restart();
        } else {
          await Updates.reloadAsync();
        }
      } catch {
        // Native module or Updates may be unavailable (e.g. Expo Go)
      }
    },
    [],
  );

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      isRTL: locale === 'ar',
    }),
    [locale, setLocale],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
