import { router, usePathname } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { ThemedText } from '../components/ThemedText';
import type { Locale } from '../contexts/LanguageContext';
import { useLanguage } from '../contexts/LanguageContext';

const styles = StyleSheet.create((theme, rt) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
    paddingHorizontal: theme.spacing[2],
    paddingTop: rt.insets.top,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: theme.spacing[2],
    paddingEnd: theme.spacing[1],
    marginBottom: theme.spacing[2],
  },
  section: {
    marginBottom: theme.spacing[3],
  },
  sectionTitle: {
    marginBottom: theme.spacing[1],
  },
  sectionDescription: {
    marginBottom: theme.spacing[3],
  },
  optionButtonText: {
    textAlign: 'center' as const,
  },
  languageRow: {
    flexDirection: 'row' as const,
  },
  optionButton: {
    flex: 1,
    paddingVertical: theme.spacing[2],
    paddingHorizontal: theme.spacing[3],
    borderRadius: 8,
    backgroundColor: theme.colors.button.primary,
    marginEnd: theme.spacing[2],
  },
  optionButtonLast: {
    marginEnd: 0,
  },
  optionButtonInactive: {
    backgroundColor: theme.colors.surface.primary,
    borderWidth: 1,
    borderColor: theme.colors.border.primary,
  },
  optionButtonTextInactive: {
    color: theme.colors.text.primary,
  },
}));

export default function SettingsScreen(): React.JSX.Element {
  const { t } = useTranslation();
  const { locale, setLocale, isRTL } = useLanguage();
  const pathname = usePathname();

  const handleSetLocale = (newLocale: Locale) => {
    if (newLocale !== locale) {
      setLocale(newLocale, pathname);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ThemedText type="link">
          {isRTL ? '→' : '←'} {t('common.back')}
        </ThemedText>
      </Pressable>
      <View style={styles.section}>
        <ThemedText type="heading" style={styles.sectionTitle}>
          {t('settings.languageSection')}
        </ThemedText>
        <ThemedText type="body" dimmed style={styles.sectionDescription}>
          {t('settings.languageDescription')}
        </ThemedText>
        <View style={styles.languageRow}>
          <Pressable
            style={[
              styles.optionButton,
              locale !== 'en' && styles.optionButtonInactive,
            ]}
            onPress={() => handleSetLocale('en')}
          >
            <ThemedText
              type="button"
              style={[
                styles.optionButtonText,
                locale !== 'en' && styles.optionButtonTextInactive,
              ]}
            >
              {t('settings.english')}
            </ThemedText>
          </Pressable>
          <Pressable
            style={[
              styles.optionButton,
              styles.optionButtonLast,
              locale !== 'ar' && styles.optionButtonInactive,
            ]}
            onPress={() => handleSetLocale('ar')}
          >
            <ThemedText
              type="button"
              style={[
                styles.optionButtonText,
                locale !== 'ar' && styles.optionButtonTextInactive,
              ]}
            >
              {t('settings.arabic')}
            </ThemedText>
          </Pressable>
        </View>
      </View>
      <View style={styles.section}>
        <ThemedText type="heading" style={styles.sectionTitle}>
          {t('settings.notifications')}
        </ThemedText>
        <ThemedText type="body" dimmed style={styles.sectionDescription}>
          {t('settings.notificationsDescription')}
        </ThemedText>
      </View>
      <View style={styles.section}>
        <ThemedText type="heading" style={styles.sectionTitle}>
          {t('settings.privacy')}
        </ThemedText>
        <ThemedText type="body" dimmed style={styles.sectionDescription}>
          {t('settings.privacyDescription')}
        </ThemedText>
      </View>
    </View>
  );
}
