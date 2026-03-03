import '../i18n/rtl'; // Must be first: sets I18nManager before any component mounts
import '../i18n/i18n';
import '../unistyles';

import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import { SystemBars } from 'react-native-edge-to-edge';
import { enableScreens } from 'react-native-screens';
import {
  StyleSheet,
  UnistylesRuntime,
  useUnistyles,
} from 'react-native-unistyles';

import { ThemeProvider } from '../components/ThemeSwitch/context';
import type { ThemeMode } from '../components/ThemeSwitch/types';
import { LanguageProvider, useLanguage } from '../contexts/LanguageContext';
import { storage, STORAGE_KEYS } from '../store/storage';

const initialTheme = (UnistylesRuntime.themeName ?? 'light') as ThemeMode;

const handleThemeChange = (newTheme: ThemeMode): void => {
  storage.set(STORAGE_KEYS.THEME, newTheme);
  UnistylesRuntime.setAdaptiveThemes(false);
  UnistylesRuntime.setTheme(newTheme);
};

enableScreens();

if (__DEV__) {
  // Load Reactotron configuration in development. We don't want to
  // include this in our production bundle, so we are using `if (__DEV__)`
  // to only execute this in development.
  import('../devtools/ReactotronConfig');
}

function RootLayoutContent(): React.JSX.Element {
  const { locale } = useLanguage();
  const router = useRouter();
  const isRTL = locale === 'ar';
  const direction = (isRTL ? 'rtl' : 'ltr') as 'rtl' | 'ltr';

  useEffect(() => {
    // Restore the navigation stack that was saved before the language-change
    // restart, so the user lands back on the same screen (e.g. Settings) with
    // a working back button.
    const pendingPath = storage.getString(STORAGE_KEYS.NAV_RESTORE_KEY);

    if (pendingPath) {
      // Clear the key by overwriting with empty string (falsy on the next read).
      storage.set(STORAGE_KEYS.NAV_RESTORE_KEY, '');
      if (pendingPath !== '/') {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        router.push(pendingPath as any);
      }
    }
  }, []);

  return (
    <View style={[styles.content, { direction }]}>
      <SystemBarsComponent />
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </View>
  );
}

const SystemBarsComponent = () => {
  const { rt } = useUnistyles();
  const barStyle = rt.themeName === 'dark' ? 'light' : 'dark';

  return (
    <>
      <StatusBar style={barStyle} animated />
      <SystemBars style={barStyle} />
    </>
  );
};

export default function RootLayout(): React.JSX.Element {
  return (
    <LanguageProvider>
      <View style={styles.container}>
        <ThemeProvider
          defaultTheme={initialTheme}
          onThemeChange={handleThemeChange}
        >
          <RootLayoutContent />
        </ThemeProvider>
      </View>
    </LanguageProvider>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  content: {
    flex: 1,
  },
}));
