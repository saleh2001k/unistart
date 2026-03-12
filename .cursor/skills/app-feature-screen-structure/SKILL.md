---
name: app-feature-screen-structure
description: How to create screens in this Expo Router app: route files in src/app are thin wrappers that only render the feature component; all styling and logic live in src/features. Use when adding a new screen, new tab, or new route, or when the user asks how screens or features are structured.
---

# App vs Feature Screen Structure

This app splits **routing** (Expo Router in `src/app`) from **UI and logic** (feature modules in `src/features`). Follow this whenever creating or editing screens.

## Rule: Screen vs Layout

- **Screen** = a route file that shows one page. It must be a **thin wrapper**: import the feature component and render it. No styling, no business logic, no layout logic in the app file.
- **Layout** = `_layout.tsx` only. Contains navigator setup (tabs, stack, etc.), not screen content.

## App dir (`src/app`)

Route files are **only** a default export that renders the feature:

```tsx
import { Settings } from '@/features/main';

export default function SettingsScreen() {
  return <Settings />;
}
```

- Do **not** put styles, hooks, or business logic in app route files.
- Do **not** inline JSX beyond `return <FeatureComponent />`.
- Use the correct feature import path (e.g. `@/features/main`, `@/features/pets`, `@/features/auth`).

## Features dir (`src/features`)

All **styling and logic** live here, per feature:

- `screens/` — full-screen components (the ones app routes render).
- `components/` — shared UI for that feature.
- `hooks/` — feature-specific hooks.
- `types.ts` — feature types.
- `index.ts` — re-exports (e.g. `export { Settings } from './screens/settings'`).

When adding a new screen:

1. Create or use a feature folder (e.g. `main`, `pets`, `profile`, `auth`).
2. Add the screen component in that feature’s `screens/` (and export it from the feature’s `index.ts`).
3. Put all styles and logic in that feature (Unistyles, hooks, etc.).
4. In `src/app`, add a route file that only imports and renders that screen component.

## Checklist for a new screen

- [ ] Feature has a screen component in `src/features/<feature>/screens/` with all UI and logic.
- [ ] Feature exports the screen from `src/features/<feature>/index.ts`.
- [ ] App has a route file in `src/app/...` that only does: `import { ScreenName } from '@/features/...'; export default function RouteScreen() { return <ScreenName />; }`.
- [ ] No styles or business logic in the app route file.

## Summary

| Location        | Contains                                      |
|----------------|-----------------------------------------------|
| `src/app/*.tsx` (screens) | Import from `@/features/*` + `return <Feature />` only |
| `src/app/_layout.tsx`     | Navigator (tabs, stack), no screen content    |
| `src/features/<name>/`    | screens, components, hooks, types, all style and logic |
