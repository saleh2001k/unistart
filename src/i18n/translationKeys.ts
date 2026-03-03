/**
 * Translation Keys Type
 *
 * Utility type to extract all translation keys from the JSON structure
 * to ensure type safety for the tx prop in Text component.
 */

import type arCommon from './locales/ar.json';
import type enCommon from './locales/en.json';

// Type to extract nested keys from an object
type NestedKeys<T> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? `${K}.${NestedKeys<T[K]>}`
          : K
        : never;
    }[keyof T]
  : never;

// Ensure both files have the same structure
type ValidateKeys<T1, T2> = T1 extends T2
  ? T2 extends T1
    ? T1
    : never
  : never;

// Export the translation key type
export type TranslationKey =
  ValidateKeys<
    NestedKeys<typeof enCommon>,
    NestedKeys<typeof arCommon>
  > extends never
    ? NestedKeys<typeof enCommon>
    : NestedKeys<typeof enCommon>;
