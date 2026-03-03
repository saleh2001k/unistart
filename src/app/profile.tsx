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
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.button.primary,
    opacity: 0.3,
    alignSelf: 'flex-start',
    marginBottom: theme.spacing[2],
  },
  title: {
    fontSize: 22,
    marginBottom: theme.spacing[1],
  },
  email: {
    marginBottom: theme.spacing[1],
  },
  bio: {
    marginBottom: theme.spacing[1],
  },
  memberSince: {
    marginBottom: theme.spacing[1],
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: theme.spacing[2],
    paddingEnd: theme.spacing[1],
  },
  editButton: {
    marginTop: theme.spacing[3],
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[3],
    backgroundColor: theme.colors.button.primary,
  },
}));

export default function ProfileScreen(): React.JSX.Element {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  return (
    <View style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ThemedText type="link">
          {isRTL ? '→' : '←'} {t('common.back')}
        </ThemedText>
      </Pressable>
      <View style={styles.card}>
        <View style={styles.avatar} />
        <ThemedText type="title" style={styles.title}>
          {t('profile.name')}
        </ThemedText>
        <ThemedText type="subtitle" style={styles.email}>
          {t('profile.email')}
        </ThemedText>
        <ThemedText type="body" dimmed style={styles.bio}>
          {t('profile.bio')}
        </ThemedText>
        <ThemedText type="caption" style={styles.memberSince}>
          {t('profile.memberSince')}
        </ThemedText>
        <Pressable style={styles.editButton}>
          <ThemedText type="button">{t('profile.editProfile')}</ThemedText>
        </Pressable>
      </View>
    </View>
  );
}
