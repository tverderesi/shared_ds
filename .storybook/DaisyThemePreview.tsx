import daisyThemes from 'daisyui/theme/object';
import { resolveDaisyTheme } from './daisy-theme';

export function DaisyThemePreview({ theme, paintCanvas }: { theme: unknown; paintCanvas: boolean }) {
  const tokens = Object.entries(daisyThemes[resolveDaisyTheme(theme)])
    .map(([key, value]) => `${key}:${value};`)
    .join('');
  const canvas = paintCanvas
    ? 'body.sb-show-main { background: var(--color-base-100); color: var(--color-base-content); }'
    : '';

  // Root tokens also reach content rendered in a portal.
  return <style>{`:root{${tokens}}${canvas}`}</style>;
}
