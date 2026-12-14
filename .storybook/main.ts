import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../stories/Overview.mdx', '../stories/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
};
export default config;
