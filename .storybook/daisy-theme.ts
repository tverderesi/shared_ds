import daisyThemes from 'daisyui/theme/object';

export type DaisyTheme = keyof typeof daisyThemes;

const daisyThemeNames = [
  'light',
  'dark',
  ...(Object.keys(daisyThemes) as DaisyTheme[]).filter((name) => name !== 'light' && name !== 'dark').sort(),
] as const;

// The upstream registry declares the scheme; theme names and colors are not guesses.
const schemeOrder = ['light', 'dark'];
const rank = (scheme: string) => {
  const index = schemeOrder.indexOf(scheme);
  return index < 0 ? schemeOrder.length : index;
};

export const daisyThemeOptions = daisyThemeNames
  .map((theme) => ({ theme, scheme: daisyThemes[theme]['color-scheme'] }))
  .sort((a, b) => rank(a.scheme) - rank(b.scheme))
  .map(({ theme, scheme }) => ({
    theme,
    scheme: scheme.charAt(0).toUpperCase() + scheme.slice(1),
  }));

export function isDaisyTheme(theme: unknown): theme is DaisyTheme {
  return typeof theme === 'string' && Object.hasOwn(daisyThemes, theme);
}

export function resolveDaisyTheme(theme: unknown): DaisyTheme {
  return isDaisyTheme(theme) ? theme : 'light';
}
