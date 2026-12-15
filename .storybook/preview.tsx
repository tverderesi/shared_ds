import { useGlobals } from 'storybook/preview-api';
import { ComponentDocsPage } from './ComponentDocs';
import { DaisyThemePreview } from './DaisyThemePreview';
import type { Preview } from '@storybook/react-vite';
import { TooltipProvider } from '../src/Tooltip';
import '../styles/button.css';
import '../styles/tooltip.css';
import './samples.css';
import './app-themes.css';
import shadcn from '../styles/shadcn.css?inline';
import daisyui from '../styles/daisyui.css?inline';

const appThemes = [
  { value: 'default', title: 'Recipe default' },
  { value: 'mgmt', title: 'Mgmt.app' },
  { value: 'forestask', title: 'Forestask' },
  { value: 'hiworld', title: 'HiWorld' },
  { value: 'drive-catalog', title: 'Drive Catalog' },
];

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    appTheme: {
      description: 'App theme for the canvas',
      toolbar: { icon: 'circlehollow', items: appThemes, dynamicTitle: true },
    },
    recipe: {
      description: 'Style recipe for the consumer',
      toolbar: { icon: 'paintbrush', items: [
        { value: 'shadcn', title: 'shadcn' },
        { value: 'daisyui', title: 'DaisyUI' },
        { value: 'custom', title: 'Custom app theme' },
      ] },
    },
  },
  initialGlobals: { recipe: 'shadcn', daisyTheme: 'light', appTheme: 'default' },
  parameters: {
    docs: { page: ComponentDocsPage },
    options: { storySort: { order: ['Overview', 'Component reference', 'Components'] } },
  },
  decorators: [
    (Story, { viewMode, title }) => {
      const [globals, updateGlobals] = useGlobals();
      const appTheme = appThemes.find((theme) => theme.value === globals.appTheme)?.value;
      const hasAppTheme = appTheme !== undefined && appTheme !== 'default';
      return (
        <TooltipProvider>
          {hasAppTheme && <span hidden data-app-theme={appTheme} />}
          {globals.recipe === 'shadcn' && <style>{shadcn}</style>}
          {globals.recipe === 'daisyui' && (
            <>
              <style>{daisyui}</style>
              <DaisyThemePreview
                theme={globals.daisyTheme}
                onThemeChange={viewMode === 'story' && !hasAppTheme ? (daisyTheme) => updateGlobals({ daisyTheme }) : undefined}
              />
            </>
          )}
          {globals.recipe === 'custom' && <style>{`
            :root {
              --ds-tooltip-background: #233348;
              --ds-tooltip-foreground: #fff;
              --ds-tooltip-border: #708aa8;
              --ds-tooltip-radius: 1rem;
              --ds-button-background: #d6ecda;
              --ds-button-foreground: #183120;
              --ds-button-border: #76927c;
              --ds-button-radius: 1rem;
              --ds-button-hover: #b9ddc1;
              --ds-button-hover-foreground: #183120;
            }
          `}</style>}
          {title.startsWith('Components/') ? (
            <div className="ds-canvas-example" data-recipe={String(globals.recipe)}>
              <Story />
            </div>
          ) : <Story />}
        </TooltipProvider>
      );
    },
  ],
};
export default preview;
