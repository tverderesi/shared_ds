import daisyThemes from 'daisyui/theme/object';

export type DaisyTheme = keyof typeof daisyThemes;

export const daisyThemeNames = [
  'light',
  'dark',
  ...(Object.keys(daisyThemes) as DaisyTheme[]).filter((name) => name !== 'light' && name !== 'dark').sort(),
] as const;

export function isDaisyTheme(theme: unknown): theme is DaisyTheme {
  return typeof theme === 'string' && Object.hasOwn(daisyThemes, theme);
}

export function resolveDaisyTheme(theme: unknown): DaisyTheme {
  return isDaisyTheme(theme) ? theme : 'light';
}
