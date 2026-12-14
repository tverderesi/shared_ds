export const presets = Object.freeze({
  shadcn: Object.freeze({
    primary: '#5b3f9e', onPrimary: '#ffffff', secondary: '#eae3fa', onSecondary: '#262039',
    tooltip: '#302347', onTooltip: '#fcf9ff', focus: '#5836a1',
    font: 'system', radius: '8', textSize: '16', leading: '1.55', weight: '650',
  }),
  daisyui: Object.freeze({
    primary: '#176942', onPrimary: '#ffffff', secondary: '#f5e0cb', onSecondary: '#492920',
    tooltip: '#233c33', onTooltip: '#f4fff2', focus: '#1b8352',
    font: 'humanist', radius: '15', textSize: '17', leading: '1.6', weight: '700',
  }),
  custom: Object.freeze({
    primary: '#b13b3c', onPrimary: '#ffffff', secondary: '#f1dfdb', onSecondary: '#492321',
    tooltip: '#452323', onTooltip: '#fff8f1', focus: '#9f3637',
    font: 'serif', radius: '4', textSize: '17', leading: '1.65', weight: '600',
  }),
});

const stacks = Object.freeze({
  system: 'system-ui, sans-serif',
  humanist: '"Trebuchet MS", system-ui, sans-serif',
  serif: 'Georgia, ui-serif, serif',
  mono: 'ui-monospace, monospace',
});
const colors = ['primary', 'onPrimary', 'secondary', 'onSecondary', 'tooltip', 'onTooltip', 'focus'];
const limits = { radius: [0, 28], textSize: [14, 22], leading: [1.25, 1.85], weight: [400, 800] };

function validated(values) {
  if (!Object.hasOwn(stacks, values.font)) throw new Error('Unsupported font.');
  for (const field of colors) {
    if (!/^#[a-f0-9]{6}$/i.test(values[field])) throw new Error('Expected a six-digit hex color.');
  }
  for (const [field, [min, max]] of Object.entries(limits)) {
    const number = Number(values[field]);
    if (!/^\d+(?:\.\d+)?$/.test(values[field]) || number < min || number > max) {
      throw new Error('Expected a value within the supported range.');
    }
  }
  return values;
}

export function declarations(values) {
  const { primary, onPrimary, secondary, onSecondary, tooltip, onTooltip, focus, radius, textSize, leading, weight, font } = validated(values);
  const heading = (ratio) => `${Math.round(Number(textSize) * ratio * 10) / 10}px`;
  return {
    '--ds-button-background': primary,
    '--ds-button-foreground': onPrimary,
    '--ds-button-secondary-background': secondary,
    '--ds-button-secondary-foreground': onSecondary,
    '--ds-button-hover': `color-mix(in srgb, ${primary} 88%, ${onPrimary})`,
    '--ds-button-hover-foreground': onPrimary,
    '--ds-button-secondary-hover': `color-mix(in srgb, ${secondary} 92%, ${onSecondary})`,
    '--ds-button-secondary-hover-foreground': onSecondary,
    '--ds-button-focus': focus,
    '--ds-button-radius': `${radius}px`,
    '--ds-tooltip-background': tooltip,
    '--ds-tooltip-foreground': onTooltip,
    '--ds-tooltip-radius': `${radius}px`,
    '--tessellate-font-sans': stacks[font],
    '--tessellate-font-mono': 'ui-monospace, monospace',
    '--tessellate-text-size': `${textSize}px`,
    '--tessellate-leading': leading,
    '--tessellate-h1-size': heading(2.15),
    '--tessellate-h2-size': heading(1.45),
    '--tessellate-h3-size': heading(1.18),
    '--tessellate-heading-weight': weight,
  };
}

function shadcnSemantics({ primary, onPrimary, secondary, onSecondary, tooltip, onTooltip, focus, radius }) {
  return {
    '--primary': primary,
    '--primary-foreground': onPrimary,
    '--secondary': secondary,
    '--secondary-foreground': onSecondary,
    '--popover': tooltip,
    '--popover-foreground': onTooltip,
    '--ring': focus,
    '--radius': `${radius}px`,
  };
}

export function renderCss(style, values, { includeShadcnTokens = false } = {}) {
  if (!Object.hasOwn(presets, style)) throw new Error('Unsupported recipe.');
  const imports = ['button', 'tooltip', ...(style === 'custom' ? [] : [style])];
  const tokens = declarations(values);
  const semantic = style === 'shadcn' && includeShadcnTokens ? Object.entries(shadcnSemantics(values)) : [];
  return [
    `/* Tessellate: ${style} styling. This file belongs to your app. */`,
    ...imports.map((id) => `@import "@tverderesi/tessellate/styles/${id}.css";`),
    '',
    ':root {',
    ...Object.entries(tokens).map(([key, value]) => `  ${key}: ${value};`),
    ...(semantic.length ? ['', '  /* Optional: also override your app’s shadcn semantic tokens. */',
      ...semantic.map(([key, value]) => `  ${key}: ${value};`)] : []),
    '}',
    '',
    '/* Optional typography: add .tessellate-prose to a region, not the whole app. */',
    '.tessellate-prose {',
    '  font-family: var(--tessellate-font-sans);',
    '  font-size: var(--tessellate-text-size);',
    '  line-height: var(--tessellate-leading);',
    '}',
    '.tessellate-prose :is(h1, h2, h3) {',
    '  font-weight: var(--tessellate-heading-weight);',
    '  line-height: 1.15;',
    '}',
    '.tessellate-prose h1 { font-size: var(--tessellate-h1-size); }',
    '.tessellate-prose h2 { font-size: var(--tessellate-h2-size); }',
    '.tessellate-prose h3 { font-size: var(--tessellate-h3-size); }',
    '.tessellate-prose :is(code, pre) { font-family: var(--tessellate-font-mono); }',
    '',
  ].join('\n');
}

function luminance(hex) {
  const channels = [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16) / 255);
  const [r, g, b] = channels.map((v) => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return .2126 * r + .7152 * g + .0722 * b;
}

export function contrastRatio(a, b) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + .05) / (dark + .05);
}
