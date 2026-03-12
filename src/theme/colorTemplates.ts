/**
 * Color Templates
 *
 * Preset color palettes that can be applied to both the light and dark themes.
 * Each template defines a primary accent color scale. The existing theme factories
 * use these to override the default yellow (#FFD44D) palette.
 */

export type PrimaryPalette = {
  dark: string;
  primary: string;
  light: string;
  lighter: string;
  lightest: string;
};

export type ColorTemplate = {
  id: string;
  name: string;
  /** Primary accent scale — overrides colors.primary in both themes */
  palette: PrimaryPalette;
  /** Short hex previews used for swatch cards in the UI */
  preview: {
    lightBg: string;
    darkBg: string;
    accent: string;
  };
};

export const colorTemplates: ColorTemplate[] = [
  {
    id: 'default',
    name: 'Default',
    palette: {
      dark: '#FFC50E',
      primary: '#FFD44D',
      light: '#FFE180',
      lighter: '#FFEDB3',
      lightest: '#FFF9E5',
    },
    preview: {
      lightBg: '#FFFFFF',
      darkBg: '#03070E',
      accent: '#FFD44D',
    },
  },
  {
    id: 'ocean',
    name: 'Ocean',
    palette: {
      dark: '#0077B6',
      primary: '#00B4D8',
      light: '#48CAE4',
      lighter: '#90E0EF',
      lightest: '#E0F7FA',
    },
    preview: {
      lightBg: '#F0FBFF',
      darkBg: '#010C14',
      accent: '#00B4D8',
    },
  },
  {
    id: 'forest',
    name: 'Forest',
    palette: {
      dark: '#1B7A3E',
      primary: '#2ECC71',
      light: '#82E0AA',
      lighter: '#ABEBC6',
      lightest: '#EAFAF1',
    },
    preview: {
      lightBg: '#F2FDF6',
      darkBg: '#020E06',
      accent: '#2ECC71',
    },
  },
  {
    id: 'sunset',
    name: 'Sunset',
    palette: {
      dark: '#D4540A',
      primary: '#F97316',
      light: '#FB923C',
      lighter: '#FDBA74',
      lightest: '#FFF1E6',
    },
    preview: {
      lightBg: '#FFF8F2',
      darkBg: '#100601',
      accent: '#F97316',
    },
  },
  {
    id: 'lavender',
    name: 'Lavender',
    palette: {
      dark: '#6D28D9',
      primary: '#8B5CF6',
      light: '#A78BFA',
      lighter: '#C4B5FD',
      lightest: '#EDE9FE',
    },
    preview: {
      lightBg: '#FAF8FF',
      darkBg: '#07020F',
      accent: '#8B5CF6',
    },
  },
  {
    id: 'rose',
    name: 'Rose',
    palette: {
      dark: '#BE185D',
      primary: '#EC4899',
      light: '#F472B6',
      lighter: '#FBCFE8',
      lightest: '#FDF2F8',
    },
    preview: {
      lightBg: '#FFF5F9',
      darkBg: '#120008',
      accent: '#EC4899',
    },
  },
  {
    id: 'ember',
    name: 'Ember',
    palette: {
      dark: '#B91C1C',
      primary: '#EF4444',
      light: '#F87171',
      lighter: '#FCA5A5',
      lightest: '#FEF2F2',
    },
    preview: {
      lightBg: '#FFF5F5',
      darkBg: '#120000',
      accent: '#EF4444',
    },
  },
];

export const getColorTemplate = (id: string): ColorTemplate => {
  return colorTemplates.find((t) => t.id === id) ?? colorTemplates[0]!;
};
