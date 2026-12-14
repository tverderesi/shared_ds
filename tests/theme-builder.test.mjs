import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { contrastRatio, declarations, presets, renderCss } from '../site/theme/tokens.mjs';

test('theme export matches preview tokens in all three recipes', () => {
  for (const [style, preset] of Object.entries(presets)) {
    const css = renderCss(style, preset);
    assert.match(css, /@import "@tverderesi\/tessellate\/styles\/button\.css"/);
    assert.match(css, /@import "@tverderesi\/tessellate\/styles\/tooltip\.css"/);
    for (const [key, val] of Object.entries(declarations(preset))) assert.ok(css.includes(`${key}: ${val};`), key);
    assert.match(css, /\.tessellate-prose h3/);
    assert.equal(css.includes(`/styles/${style}.css`), style !== 'custom');
  }
});

test('updates color and the complete opt-in type scale without mutating recipe defaults', () => {
  const values = { ...presets.shadcn, primary: '#ff00ff', textSize: '20', radius: '18', font: 'serif' };
  const css = renderCss('shadcn', values);
  for (const [key, value] of [
    ['button-background', '#ff00ff'], ['tooltip-radius', '18px'],
  ]) assert.ok(css.includes(`--ds-${key}: ${value};`));
  assert.match(css, /--tessellate-font-sans: Georgia, ui-serif, serif/);
  assert.match(css, /--tessellate-h1-size: 43px/);
  assert.notEqual(presets.shadcn.primary, values.primary);
});

test('exports only known recipes and constrained token values', () => {
  assert.throws(() => renderCss('../daisyui', presets.shadcn), /Unsupported recipe/);
  assert.throws(() => declarations({ ...presets.shadcn, font: 'url(unsafe)' }), /Unsupported font/);
  assert.throws(() => declarations({ ...presets.shadcn, primary: '#123;}' }), /hex color/);
  assert.throws(() => declarations({ ...presets.shadcn, radius: '29' }), /supported range/);
});

test('reports WCAG text contrast and begins with readable preset pairs', () => {
  assert.equal(contrastRatio('#000000', '#ffffff'), 21);
  assert.equal(contrastRatio('#ffffff', '#ffffff'), 1);
  for (const preset of Object.values(presets)) for (const [a, b] of [['primary','onPrimary'],['secondary','onSecondary'],['tooltip','onTooltip']]) {
    assert.ok(contrastRatio(preset[a], preset[b]) >= 4.5);
  }
});

test('shadcn semantic palette overrides are optional and exclusive to its recipe', () => {
  assert.doesNotMatch(renderCss('shadcn', presets.shadcn), /  --primary:/);
  assert.match(renderCss('shadcn', presets.shadcn, { includeShadcnTokens: true }), /  --primary: #5b3f9e;/);
  assert.doesNotMatch(renderCss('daisyui', presets.daisyui, { includeShadcnTokens: true }), /  --primary:/);
});
