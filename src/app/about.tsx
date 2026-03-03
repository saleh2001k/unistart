import Constants from 'expo-constants';
import { router } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { ThemedText } from '../components/ThemedText';
import { useLanguage } from '../contexts/LanguageContext';

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: theme.colors.background.primary,
    paddingHorizontal: theme.spacing[2],
    paddingTop: theme.spacing[4],
  },
  card: {
    width: '100%',
    maxWidth: 420,
    padding: theme.spacing[2],
    borderRadius: 16,
    backgroundColor: theme.colors.surface.primary,
    borderWidth: 1,
    borderColor: theme.colors.border.primary,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: theme.spacing[2],
    paddingEnd: theme.spacing[2],
    marginBottom: theme.spacing[2],
  },
  title: {
    marginBottom: theme.spacing[1],
  },
  version: {
    marginBottom: theme.spacing[2],
  },
}));

export default function AboutScreen(): React.JSX.Element {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <View style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ThemedText type="link">
          {isRTL ? '→' : '←'} {t('common.back')}
        </ThemedText>
      </Pressable>
      <View style={styles.card}>
        <ThemedText type="title" style={styles.title}>
          {t('about.appName')}
        </ThemedText>
        <ThemedText type="subtitle" style={styles.version}>
          {t('about.version')} {version}
        </ThemedText>
        <ThemedText type="body" dimmed>
          {t('about.description')}
        </ThemedText>
      </View>
    </View>
  );
}
