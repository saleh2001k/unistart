# Unistart

A production-ready **Expo** starter with **Unistyles** for type-safe, theme-aware styling. Includes i18n (EN/AR + RTL), light/dark/system themes, MMKV storage, and a clean app shell you can build on.

## Tech stack

| Area | Stack |
|------|--------|
| **Framework** | Expo SDK 55, Expo Router (file-based) |
| **Styling** | react-native-unistyles (themes, breakpoints) |
| **State** | Zustand, MMKV (persistence) |
| **i18n** | i18next + react-i18next (EN, AR, RTL) |
| **Dev** | TypeScript, ESLint, Prettier, Husky, Commitlint, Reactotron |

## Prerequisites

- **Node** 20+
- **Bun** (enforced via `only-allow bun` in `package.json`)
- iOS: Xcode, CocoaPods  
- Android: Android Studio, JDK 17

## Quick start

```bash
bun install
bun start          # Expo dev server (dev client)
bun run android    # Run on Android
bun run ios        # Run on iOS
bun run web        # Run on web
```

## Project structure

```
unistart/
├── index.ts                 # App entry (registers root component)
├── app.json                 # Expo config (name, slug, icons, plugins)
├── package.json             # Scripts, deps (bun)
├── tsconfig.json
├── metro.config.cjs
├── babel.config.cjs
├── declarations.d.ts
│
├── assets/
│   ├── images/              # App icon, adaptive icon, favicon, splash
│   └── onboarding/          # Onboarding assets (SVG/PNG)
│
├── scripts/
│   ├── generate-apk-and-install   # Build & install Android APK
│   ├── reset-project.js
│   └── builds/                    # Generated APK output (gitignored in practice)
│
├── src/
│   ├── app/                 # Expo Router screens (file-based routes)
│   │   ├── _layout.tsx      # Root layout: ThemeProvider, LanguageProvider, Stack, RTL
│   │   ├── index.tsx        # Home
│   │   ├── about.tsx
│   │   ├── profile.tsx
│   │   ├── settings.tsx
│   │   └── gallery/
│   │       ├── index.tsx    # Gallery list
│   │       └── [id].tsx     # Gallery detail (dynamic)
│   │
│   ├── components/
│   │   ├── ThemeSwitch/     # Theme (light/dark/system) UI + context
│   │   │   ├── context.tsx
│   │   │   ├── theme.tsx / theme.web.tsx
│   │   │   ├── hooks.ts, helpers.ts, conf.ts, types.ts
│   │   └── ThemedText.tsx
│   │
│   ├── contexts/
│   │   └── LanguageContext.tsx   # Locale (en/ar) + RTL, persisted via storage
│   │
│   ├── devtools/
│   │   ├── ReactotronConfig.ts
│   │   ├── ReactotronClient.ts
│   │   └── ReactotronClient.web.ts
│   │
│   ├── hooks/
│   │   ├── index.ts
│   │   ├── useAppState.ts
│   │   ├── useBackHandler.ts
│   │   ├── useDebounce.ts
│   │   └── useKeyboard.ts
│   │
│   ├── i18n/
│   │   ├── i18n.ts          # i18next init, resources (en, ar)
│   │   ├── rtl.ts           # I18nManager RTL (import first in _layout)
│   │   ├── translationKeys.ts
│   │   └── locales/
│   │       ├── en.json
│   │       └── ar.json
│   │
│   ├── services/
│   │   ├── index.ts
│   │   ├── hapticService.ts
│   │   └── loggingService.ts
│   │
│   ├── store/
│   │   └── storage.ts       # MMKV instance + STORAGE_KEYS (theme, locale, nav restore)
│   │
│   ├── theme/
│   │   ├── index.ts         # Re-exports
│   │   ├── breakpoints.ts   # Unistyles breakpoints
│   │   ├── themes.ts        # createThemes(), light/dark semantic colors
│   │   ├── tokens.ts        # spacing, colors, typography, borderRadius, shadows
│   │   ├── types.ts
│   │   ├── fonts.ts
│   │   └── icons.tsx
│   │
│   ├── unistyles.ts         # Unistyles config: themes, breakpoints, stored theme, adaptive
│   ├── utils/
│   │   ├── dimensions.ts
│   │   ├── formatting.ts
│   │   ├── platform.ts
│   │   └── validation.ts
│   │
│   ├── react-native.d.ts
│   └── unistyles.ts
│
├── .husky/
│   ├── pre-commit           # Lint-staged
│   └── commit-msg           # Commitlint
├── .vscode/settings.json
├── .prettierrc.cjs
├── .prettierignore
├── commitlint.config.js
└── eslint.config.js
```

## Main concepts

### Unistyles

- **Entry:** `src/unistyles.ts` is imported in `_layout.tsx` before any UI. It calls `StyleSheet.configure()` with:
  - **Themes:** from `src/theme/themes.ts` (light/dark, design tokens).
  - **Breakpoints:** from `src/theme/breakpoints.ts`.
  - **Settings:** `initialTheme` or `adaptiveThemes: true`, using stored preference from MMKV.
- **Types:** `react-native-unistyles` is augmented in `unistyles.ts` with your theme and breakpoint types so `createStyleSheet(theme => ({ ... }))` and breakpoint usage are type-safe.

### Theming (light / dark / system)

- **Storage:** Theme mode is stored in MMKV under `STORAGE_KEYS.THEME` and read on app init (see `unistyles.ts` and `_layout.tsx`).
- **UI:** `ThemeSwitch` (context + hooks) lets users pick light/dark/system; `onThemeChange` updates storage and `UnistylesRuntime.setTheme()`.

### i18n & RTL

- **RTL:** `src/i18n/rtl.ts` is imported first in `_layout.tsx` to set `I18nManager` before render. Layout uses `direction` from locale (e.g. `ar` → RTL).
- **Language:** `LanguageContext` wraps the app; locale is persisted in MMKV. Changing language can trigger a restart; `STORAGE_KEYS.NAV_RESTORE_KEY` restores the last route.

### Storage (MMKV)

- **Keys:** `src/store/storage.ts` defines `STORAGE_KEYS`: theme, locale, and nav restore path. Use these for any new persisted keys.

### Scripts

| Script | Description |
|--------|-------------|
| `bun start` | Expo start with dev client |
| `bun run android` / `ios` | Run native app |
| `bun run android:device` / `ios:device` | Run on physical device |
| `bun run web` | Start web |
| `bun run prebuild` | Clean prebuild (both platforms) |
| `bun run android:apk` | Build APK via `scripts/generate-apk-and-install` |
| `bun run lint` / `lint:fix` | ESLint |

## Configuration

- **App identity:** `app.json` → `expo.name`, `expo.slug`, `expo.scheme`, and native `bundleIdentifier` / `package`.
- **Locales:** `app.json` → `expo-localization` plugin lists supported locales (e.g. `en`, `ar`).
- **Splash:** `app.json` → `expo-splash-screen` plugin (image, colors, dark variant).

## License

Private / unlicensed unless you add one.
