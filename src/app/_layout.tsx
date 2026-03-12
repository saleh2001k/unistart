/* eslint-disable @typescript-eslint/no-require-imports */
import '../i18n/rtl'; // Must be first: sets I18nManager before any component mounts
import '../i18n/i18n';
import '../unistyles';

import { useFonts } from 'expo-font';
import { Stack, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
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

SplashScreen.preventAutoHideAsync();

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
  }, [router]);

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
  const [fontsLoaded, fontError] = useFonts({
    'Inter-Regular': require('../../assets/fonts/Inter-Regular.ttf'),
    'Inter-Bold': require('../../assets/fonts/Inter-Bold.ttf'),
    'Poppins-Regular': require('../../assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Bold': require('../../assets/fonts/Poppins-Bold.ttf'),
    'Cairo-Regular': require('../../assets/fonts/Cairo-Regular.ttf'),
    'Cairo-Bold': require('../../assets/fonts/Cairo-Bold.ttf'),
    'Tajawal-Regular': require('../../assets/fonts/Tajawal-Regular.ttf'),
    'Tajawal-Bold': require('../../assets/fonts/Tajawal-Bold.ttf'),
  });

  useEffect(() => {
    // Hide splash whether fonts loaded successfully or failed — never stay stuck
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return <View style={styles.container} />;
  }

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
