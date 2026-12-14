import daisyThemes from 'daisyui/theme/object';
import type { ChangeEvent } from 'react';

type DaisyTheme = keyof typeof daisyThemes;
const themeNames = Object.keys(daisyThemes) as DaisyTheme[];
const orderedThemes = ['light', 'dark', ...themeNames
  .filter((name) => name !== 'light' && name !== 'dark')
  .sort()] as DaisyTheme[];

export function DaisyThemePreview({
  theme,
  onThemeChange,
}: {
  theme: unknown;
  onThemeChange?: (theme: DaisyTheme) => void;
}) {
  const selected = typeof theme === 'string' && Object.hasOwn(daisyThemes, theme)
    ? theme as DaisyTheme
    : 'light';
  const tokens = Object.entries(daisyThemes[selected])
    .map(([key, value]) => `${key}:${value};`)
    .join('');

  function change(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.currentTarget.value;
    if (Object.hasOwn(daisyThemes, value)) onThemeChange?.(value as DaisyTheme);
  }

  return (
    <>
      {/* Root tokens also reach Tooltip content rendered in a portal. */}
      <style>{`:root{${tokens}}`}</style>
      {onThemeChange && (
        <>
          <style>{`body.sb-show-main { background: var(--color-base-100); color: var(--color-base-content); }`}</style>
          <label className="ds-daisy-preview-control">
            DaisyUI theme
            <select value={selected} onChange={change}>
              {orderedThemes.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
        </>
      )}
    </>
  );
}
