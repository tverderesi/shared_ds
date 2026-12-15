import './DaisyThemeToolbar';
import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Tessellate',
    brandImage: './tessellate-wordmark.svg',
    brandUrl: './?path=/docs/overview--docs',
    brandTarget: '_self',
    colorPrimary: '#201944',
    colorSecondary: '#5943bb',
    appBg: '#f8f6ff',
    appContentBg: '#fff',
    appPreviewBg: '#fff',
    appBorderColor: '#ded7f3',
    appBorderRadius: 8,
    textColor: '#201944',
    textMutedColor: '#615780',
    barTextColor: '#544969',
    barSelectedColor: '#4d35ae',
    barHoverColor: '#4d35ae',
    barBg: '#fbf9ff',
    inputBg: '#fff',
    inputBorder: '#9689b2',
    inputTextColor: '#201944',
    inputBorderRadius: 8,
  }),
});
