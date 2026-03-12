import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Switch, View } from 'react-native';
import {
  StyleSheet,
  UnistylesRuntime,
  useUnistyles,
} from 'react-native-unistyles';

import { ThemedText } from '../components/ThemedText';
import { useTheme } from '../components/ThemeSwitch/hooks';
import { ThemeMode } from '../components/ThemeSwitch/types';
import {
  type ColorTemplateId,
  type FontFamilyKey,
  getStoredColorTemplate,
  getStoredFontFamily,
  getStoredReduceMotion,
  setStoredColorTemplate,
  setStoredFontFamily,
  setStoredReduceMotion,
} from '../store/themePreferences';
import { colorTemplates, getColorTemplate } from '../theme/colorTemplates';
import { createDarkTheme, createLightTheme } from '../theme/themes';

// ─── Types ────────────────────────────────────────────────────────────────────

type FontOption = {
  key: FontFamilyKey;
  labelKey: string;
  fontFamily: string | undefined;
  previewText: string;
};

// ─── Constants ────────────────────────────────────────────────────────────────

const FONT_OPTIONS: FontOption[] = [
  {
    key: 'system',
    labelKey: 'theme.fontSystem',
    fontFamily: undefined,
    previewText: 'Aa 123 — The quick brown fox',
  },
  {
    key: 'inter',
    labelKey: 'theme.fontInter',
    fontFamily: 'Inter',
    previewText: 'Aa 123 — The quick brown fox',
  },
  {
    key: 'poppins',
    labelKey: 'theme.fontPoppins',
    fontFamily: 'Poppins',
    previewText: 'Aa 123 — The quick brown fox',
  },
  {
    key: 'cairo',
    labelKey: 'theme.fontCairo',
    fontFamily: 'Cairo',
    previewText: 'أأ ١٢٣ — الثعلب البني السريع',
  },
  {
    key: 'tajawal',
    labelKey: 'theme.fontTajawal',
    fontFamily: 'Tajawal',
    previewText: 'أأ ١٢٣ — الثعلب البني السريع',
  },
];

const TEMPLATE_LABEL_KEYS: Record<string, string> = {
  default: 'theme.templateDefault',
  ocean: 'theme.templateOcean',
  forest: 'theme.templateForest',
  sunset: 'theme.templateSunset',
  lavender: 'theme.templateLavender',
  rose: 'theme.templateRose',
  ember: 'theme.templateEmber',
};

const getFontFamilyString = (key: FontFamilyKey): string | undefined => {
  if (key === 'inter') return 'Inter';
  if (key === 'poppins') return 'Poppins';
  if (key === 'cairo') return 'Cairo';
  if (key === 'tajawal') return 'Tajawal';
  return undefined; // system
};

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function ThemeScreen(): React.JSX.Element {
  const { isDark, setTheme } = useTheme();
  const { theme: uniTheme } = useUnistyles();
  const { t } = useTranslation();

  const [selectedTemplate, setSelectedTemplate] = useState<ColorTemplateId>(
    () => getStoredColorTemplate(),
  );
  const [selectedFont, setSelectedFont] = useState<FontFamilyKey>(() =>
    getStoredFontFamily(),
  );
  const [reduceMotion, setReduceMotion] = useState<boolean>(() =>
    getStoredReduceMotion(),
  );

  // ── Appearance ────────────────────────────────────────────────────────────

  const handleThemeSelect = useCallback(
    (mode: ThemeMode) => {
      setTheme(mode);
    },
    [setTheme],
  );

  // ── Color Template ────────────────────────────────────────────────────────

  const handleTemplateSelect = useCallback(
    (templateId: ColorTemplateId) => {
      setSelectedTemplate(templateId);
      setStoredColorTemplate(templateId);

      const template = getColorTemplate(templateId);
      const fontFamily = getFontFamilyString(selectedFont);
      const paletteOptions =
        templateId === 'default' ? undefined : { palette: template.palette };

      UnistylesRuntime.updateTheme('light', () =>
        createLightTheme({ ...paletteOptions, fontFamily }),
      );
      UnistylesRuntime.updateTheme('dark', () =>
        createDarkTheme({ ...paletteOptions, fontFamily }),
      );
    },
    [selectedFont],
  );

  // ── Font Family ───────────────────────────────────────────────────────────

  const handleFontSelect = useCallback(
    (key: FontFamilyKey) => {
      setSelectedFont(key);
      setStoredFontFamily(key);

      const fontFamily = getFontFamilyString(key);
      const template = getColorTemplate(selectedTemplate);
      const paletteOptions =
        selectedTemplate === 'default'
          ? undefined
          : { palette: template.palette };

      UnistylesRuntime.updateTheme('light', () =>
        createLightTheme({ ...paletteOptions, fontFamily }),
      );
      UnistylesRuntime.updateTheme('dark', () =>
        createDarkTheme({ ...paletteOptions, fontFamily }),
      );
    },
    [selectedTemplate],
  );

  // ── Reduce Motion ─────────────────────────────────────────────────────────

  const handleReduceMotionToggle = useCallback((value: boolean) => {
    setReduceMotion(value);
    setStoredReduceMotion(value);
  }, []);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ThemedText type="link">← {t('common.back')}</ThemedText>
      </Pressable>

      <ThemedText type="title" style={styles.pageTitle}>
        {t('theme.title')}
      </ThemedText>

      {/* ── MODE ─────────────────────────────────────────────────────────── */}
      <Section title={t('theme.mode')}>
        <View style={styles.row}>
          <ModeButton
            label={t('theme.light')}
            active={!isDark}
            onPress={() => handleThemeSelect(ThemeMode.Light)}
          />
          <View style={styles.rowGap} />
          <ModeButton
            label={t('theme.dark')}
            active={isDark}
            onPress={() => handleThemeSelect(ThemeMode.Dark)}
          />
        </View>
      </Section>

      {/* ── COLOR TEMPLATES ──────────────────────────────────────────────── */}
      <Section title={t('theme.colorTemplates')}>
        <View style={styles.templateGrid}>
          {colorTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              label={t(
                TEMPLATE_LABEL_KEYS[template.id] ?? 'theme.templateDefault',
              )}
              selected={selectedTemplate === template.id}
              isDark={isDark}
              onPress={() =>
                handleTemplateSelect(template.id as ColorTemplateId)
              }
            />
          ))}
        </View>
      </Section>

      {/* ── FONT FAMILY ──────────────────────────────────────────────────── */}
      <Section title={t('theme.fontFamily')}>
        {FONT_OPTIONS.map((opt) => (
          <FontRow
            key={opt.key}
            label={t(opt.labelKey)}
            fontFamily={opt.fontFamily}
            previewText={opt.previewText}
            selected={selectedFont === opt.key}
            onPress={() => handleFontSelect(opt.key)}
          />
        ))}
      </Section>

      {/* ── ACCESSIBILITY ────────────────────────────────────────────────── */}
      <Section title={t('theme.accessibility')}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <ThemedText type="body">{t('theme.reduceMotion')}</ThemedText>
            <ThemedText type="caption" dimmed>
              {t('theme.reduceMotionDesc')}
            </ThemedText>
          </View>
          <Switch
            value={reduceMotion}
            onValueChange={handleReduceMotionToggle}
            trackColor={{
              false: uniTheme.colors.border.primary,
              true: uniTheme.colors.interactive.primary.default,
            }}
            style={styles.switch}
          />
        </View>
      </Section>
    </ScrollView>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <View style={sectionStyles.wrapper}>
      <ThemedText type="label" style={sectionStyles.title}>
        {title.toUpperCase()}
      </ThemedText>
      <View style={sectionStyles.card}>{children}</View>
    </View>
  );
}

function ModeButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}): React.JSX.Element {
  return (
    <Pressable
      style={[modeStyles.button, active && modeStyles.buttonActive]}
      onPress={onPress}
    >
      <ThemedText
        type="button"
        style={[modeStyles.label, active && modeStyles.labelActive]}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}

function TemplateCard({
  template,
  label,
  selected,
  isDark,
  onPress,
}: {
  template: (typeof colorTemplates)[0];
  label: string;
  selected: boolean;
  isDark: boolean;
  onPress: () => void;
}): React.JSX.Element {
  const bg = isDark ? template.preview.darkBg : template.preview.lightBg;

  return (
    <Pressable
      style={[
        templateStyles.card,
        { backgroundColor: bg },
        selected && templateStyles.cardSelected,
      ]}
      onPress={onPress}
    >
      <View
        style={[
          templateStyles.accentDot,
          { backgroundColor: template.preview.accent },
        ]}
      />
      <ThemedText type="caption" style={templateStyles.name} numberOfLines={1}>
        {label}
      </ThemedText>
      {selected && (
        <View style={templateStyles.checkmark}>
          <ThemedText type="caption" style={templateStyles.checkIcon}>
            ✓
          </ThemedText>
        </View>
      )}
    </Pressable>
  );
}

function FontRow({
  label,
  fontFamily,
  previewText,
  selected,
  onPress,
}: {
  label: string;
  fontFamily: string | undefined;
  previewText: string;
  selected: boolean;
  onPress: () => void;
}): React.JSX.Element {
  return (
    <Pressable
      style={[fontStyles.row, selected && fontStyles.rowSelected]}
      onPress={onPress}
    >
      <View style={fontStyles.info}>
        <ThemedText
          type="body"
          style={[fontStyles.name, fontFamily ? { fontFamily } : undefined]}
        >
          {label}
        </ThemedText>
        <ThemedText
          type="caption"
          dimmed
          style={[fontStyles.preview, fontFamily ? { fontFamily } : undefined]}
        >
          {previewText}
        </ThemedText>
      </View>
      {selected && (
        <View style={fontStyles.check}>
          <ThemedText type="caption" style={fontStyles.checkIcon}>
            ✓
          </ThemedText>
        </View>
      )}
    </Pressable>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme, rt) => ({
  scroll: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  content: {
    paddingTop: rt.insets.top + theme.spacing[2],
    paddingBottom: rt.insets.bottom + theme.spacing[8],
    paddingHorizontal: theme.spacing[4],
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: theme.spacing[2],
    marginBottom: theme.spacing[2],
  },
  pageTitle: {
    marginBottom: theme.spacing[4],
  },
  row: {
    flexDirection: 'row' as const,
  },
  rowGap: {
    width: theme.spacing[2],
  },
  templateGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: theme.spacing[2],
  },
  settingRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    paddingVertical: theme.spacing[1],
  },
  settingInfo: {
    flex: 1,
    marginEnd: theme.spacing[3],
  },
  switch: {},
}));

const sectionStyles = StyleSheet.create((theme) => ({
  wrapper: {
    marginBottom: theme.spacing[5],
  },
  title: {
    color: theme.colors.text.tertiary,
    marginBottom: theme.spacing[2],
    letterSpacing: 0.8,
  },
  card: {
    backgroundColor: theme.colors.surface.primary,
    borderRadius: theme.borderRadius['2xl'],
    borderWidth: 1,
    borderColor: theme.colors.border.primary,
    padding: theme.spacing[3],
  },
}));

const modeStyles = StyleSheet.create((theme) => ({
  button: {
    flex: 1,
    paddingVertical: theme.spacing[3],
    borderRadius: theme.borderRadius.xl,
    alignItems: 'center' as const,
    backgroundColor: theme.colors.background.tertiary,
    borderWidth: 1,
    borderColor: theme.colors.border.primary,
  },
  buttonActive: {
    backgroundColor: theme.colors.button.primary,
    borderColor: theme.colors.button.primaryButtonStroke,
  },
  label: {
    color: theme.colors.text.secondary,
  },
  labelActive: {
    color: theme.colors.button.primaryText,
    fontWeight: '600' as const,
  },
}));

const templateStyles = StyleSheet.create((theme) => ({
  card: {
    width: '47%' as const,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[3],
    borderRadius: theme.borderRadius.xl,
    borderWidth: 2,
    borderColor: theme.colors.border.primary,
    alignItems: 'center' as const,
    gap: theme.spacing[2],
  },
  cardSelected: {
    borderColor: theme.colors.interactive.primary.default,
    borderWidth: 2,
  },
  accentDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  name: {
    color: theme.colors.text.primary,
    fontWeight: '500' as const,
  },
  checkmark: {
    position: 'absolute' as const,
    top: theme.spacing[1],
    right: theme.spacing[2],
  },
  checkIcon: {
    color: theme.colors.interactive.primary.default,
    fontWeight: '700' as const,
  },
}));

const fontStyles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[2],
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing[1],
  },
  rowSelected: {
    backgroundColor: theme.colors.background.secondary,
  },
  info: {
    flex: 1,
    gap: theme.spacing[1],
  },
  name: {
    fontWeight: '600' as const,
  },
  preview: {},
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.interactive.primary.default,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  checkIcon: {
    color: theme.colors.button.primaryText,
    fontWeight: '700' as const,
  },
}));
