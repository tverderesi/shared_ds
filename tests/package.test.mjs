import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button } from '@tverderesi/tessellate/button';
import { Tooltip, TooltipProvider } from '@tverderesi/tessellate/tooltip';

test('SSR preserves the original trigger and does not add an extra interactive element', () => {
  const html = renderToStaticMarkup(createElement(TooltipProvider, null,
    createElement(Tooltip, { title: 'Project details', body: 'An overview' },
      createElement('a', { href: '/project' }, 'Open project'))));
  assert.equal((html.match(/<a\b/g) ?? []).length, 1);
  assert.match(html, /href="\/project"/);
  assert.doesNotMatch(html, /<button\b|An overview/);
});

test('exports one neutral foundation and two opt-in theme recipes', () => {
  const read = (path) => readFileSync(new URL('../styles/' + path, import.meta.url), 'utf8');
  const base = read('tooltip.css');
  const shadcn = read('shadcn.css');
  const daisy = read('daisyui.css');
  assert.match(base, /var\(--ds-tooltip-background, Canvas\)/);
  assert.doesNotMatch(base, /--color-neutral|var\(--primary/);
  assert.match(shadcn, /var\(--primary,/);
  assert.doesNotMatch(shadcn, /--color-neutral/);
  assert.match(daisy, /var\(--color-neutral,/);
  assert.doesNotMatch(daisy, /var\(--primary/);
  for (const file of ['tooltip.css', 'button.css', 'shadcn.css', 'daisyui.css']) {
    assert.match(import.meta.resolve('@tverderesi/tessellate/styles/' + file), /\.css$/);
  }
});

test('the Button subpath keeps native props and defaults away from form submission', () => {
  const html = renderToStaticMarkup(createElement(Button, { intent: 'secondary', className: 'own', disabled: true }, 'Cancel'));
  assert.match(html, /type="button"/);
  assert.match(html, /class="ds-button own"/);
  assert.match(html, /data-intent="secondary"/);
  assert.match(html, /disabled=""/);
  assert.match(renderToStaticMarkup(createElement(Button, { type: 'submit' }, 'Save')), /type="submit"/);
});

test('KeyboardGrid subpath preserves native list markup and consumer attributes', async () => {
  const { KeyboardGrid, gridColumnCount } = await import('@tverderesi/tessellate/keyboard-grid');
  const html = renderToStaticMarkup(createElement(KeyboardGrid, { className: 'app-grid', 'aria-label': 'Media' },
    createElement('li', null, createElement('button', { 'data-grid-keyboard': '' }, 'Example'))));
  assert.match(html, /<ul class="app-grid" aria-label="Media"><li><button data-grid-keyboard="">Example<\/button><\/li><\/ul>/);
  assert.doesNotMatch(html, /role="grid"/);
  assert.equal(typeof gridColumnCount, 'function');
});
