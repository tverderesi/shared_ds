import React from 'react';
import { addons, types, useGlobals } from 'storybook/manager-api';
import { styled } from 'storybook/theming';
import { daisyThemeNames, isDaisyTheme, resolveDaisyTheme } from './daisy-theme';

const ThemeLabel = styled.label(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  paddingInline: 6,
  fontSize: 12,
  fontWeight: 600,
  color: theme.barTextColor,
}));

const ThemeSelect = styled.select(({ theme }) => ({
  height: 28,
  maxWidth: 112,
  paddingInline: 6,
  border: `1px solid ${theme.input.border}`,
  borderRadius: theme.input.borderRadius,
  background: theme.input.background,
  color: theme.input.color,
  font: 'inherit',
  ':focus-visible': {
    outline: `2px solid ${theme.color.secondary}`,
    outlineOffset: 1,
  },
}));

function DaisyThemeTool() {
  const [globals, updateGlobals] = useGlobals();
  if (globals.recipe !== 'daisyui' || (globals.appTheme ?? 'default') !== 'default') return null;

  return (
    <ThemeLabel>
      DaisyUI theme
      <ThemeSelect
        value={resolveDaisyTheme(globals.daisyTheme)}
        onChange={(event) => {
          const theme = event.currentTarget.value;
          if (isDaisyTheme(theme)) updateGlobals({ daisyTheme: theme });
        }}
      >
        {daisyThemeNames.map((theme) => <option key={theme} value={theme}>{theme}</option>)}
      </ThemeSelect>
    </ThemeLabel>
  );
}

addons.register('tessellate/daisy-theme', () => {
  addons.add('tessellate/daisy-theme/toolbar', {
    type: types.TOOL,
    title: 'DaisyUI theme',
    match: ({ viewMode }) => viewMode === 'story' || viewMode === 'docs',
    render: DaisyThemeTool,
  });
});
