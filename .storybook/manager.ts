import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Tessellate',
    brandImage: './tessellate-wordmark.svg',
    brandUrl: './?path=/docs/overview--docs',
    brandTarget: '_self',
  }),
});
