import { Link } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { ThemedText } from '../components/ThemedText';
import { useTheme } from '../components/ThemeSwitch/hooks';

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background.primary,
    paddingHorizontal: theme.spacing[2],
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
  title: {
    marginBottom: theme.spacing[1],
  },
  subtitle: {
    marginBottom: theme.spacing[2],
  },
  toggleButton: {
    marginTop: theme.spacing[3],
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[3],
    backgroundColor: theme.colors.button.primary,
  },
  themeLabel: {
    marginBottom: theme.spacing[2],
  },
  navSection: {
    marginTop: theme.spacing[2],
    paddingTop: theme.spacing[2],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.primary,
  },
  navTitle: {
    marginBottom: theme.spacing[1],
  },
  navLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  navLink: {
    marginEnd: theme.spacing[1],
    marginBottom: theme.spacing[2],
    paddingVertical: theme.spacing[2],
    paddingHorizontal: theme.spacing[3],
    borderRadius: 8,
    backgroundColor: theme.colors.button.primary,
    borderWidth: 1,
    borderColor: theme.colors.border.primary,
  },
}));

export default function HomeScreen(): React.JSX.Element {
  const { t } = useTranslation();
  // const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* <ThemedText type="label" style={styles.themeLabel}>
          {t('home.themeLabel')}: {theme}
        </ThemedText> */}
        <ThemedText type="title" style={styles.title}>
          {t('home.title')}
        </ThemedText>
        <ThemedText type="subtitle" style={styles.subtitle}>
          {t('home.subtitle')}
        </ThemedText>
        <ThemeToggleButton />
        <View style={styles.navSection}>
          <ThemedText type="label" style={styles.navTitle}>
            {t('home.navTitle')}
          </ThemedText>
          <View style={styles.navLinks}>
            <Link href="/profile" asChild>
              <Pressable style={styles.navLink}>
                <ThemedText type="link">{t('common.profile')}</ThemedText>
              </Pressable>
            </Link>
            <Link href="/settings" asChild>
              <Pressable style={styles.navLink}>
                <ThemedText type="link">{t('common.settings')}</ThemedText>
              </Pressable>
            </Link>
            <Link href="/about" asChild>
              <Pressable style={styles.navLink}>
                <ThemedText type="link">{t('common.about')}</ThemedText>
              </Pressable>
            </Link>
            <Link href="/gallery" asChild>
              <Pressable style={styles.navLink}>
                <ThemedText type="link">Gallery</ThemedText>
              </Pressable>
            </Link>
            <Link href="/theme" asChild>
              <Pressable style={styles.navLink}>
                <ThemedText type="link">{t('common.theme')}</ThemedText>
              </Pressable>
            </Link>
          </View>
        </View>
      </View>
    </View>
  );
}

const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();
  const nextThemeName = theme === 'light' ? 'dark' : 'light';

  return (
    <Pressable style={styles.toggleButton} onPress={() => toggleTheme()}>
      <ThemedText type="button">
        {t('home.switchTheme', { theme: nextThemeName })}
      </ThemedText>
    </Pressable>
  );
};
