import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  staticDirs: ['../public'],
  stories: ['../stories/Overview.mdx', '../stories/ComponentReference.mdx', '../stories/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  storySorts: [
    { order: ['Overview', 'Component reference', 'Components'] },
    { method: 'alphabetical', locales: 'en' },
  ],
};
export default config;
