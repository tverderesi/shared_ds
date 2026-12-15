import React from 'react';
import { Palette } from 'lucide-react';
import { Select } from 'storybook/internal/components';
import { addons, types, useGlobals } from 'storybook/manager-api';
import { daisyThemeNames, isDaisyTheme, resolveDaisyTheme } from './daisy-theme';

const options = daisyThemeNames.map((theme) => ({ value: theme, title: theme }));

function DaisyThemeTool() {
  const [globals, updateGlobals, storyGlobals] = useGlobals();
  if (globals.recipe !== 'daisyui' || (globals.appTheme ?? 'default') !== 'default') return null;

  return (
    <Select
      ariaLabel="DaisyUI theme"
      tooltip="DaisyUI theme"
      icon={<Palette size={14} aria-hidden="true" />}
      defaultOptions={resolveDaisyTheme(globals.daisyTheme)}
      disabled={'daisyTheme' in storyGlobals}
      options={options}
      onSelect={(theme) => {
        if (isDaisyTheme(theme)) updateGlobals({ daisyTheme: theme });
      }}
    />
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
