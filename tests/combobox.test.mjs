import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Combobox as Base } from '@base-ui/react/combobox';
import { Combobox, ComboboxInput, ComboboxItem, ComboboxRoot } from '@tverderesi/tessellate/combobox';

test('Combobox offers untouched Base UI parts for grouped or multiple selection', () => {
  assert.equal(ComboboxRoot, Base.Root);
  assert.equal(ComboboxInput, Base.Input);
  assert.equal(ComboboxItem, Base.Item);
});

test('Combobox renders a named input and submits its stable value, not its label', () => {
  const html = renderToStaticMarkup(h(Combobox, {
    items: [{ value: 'next', label: 'Next.js' }, 'Astro'],
    label: 'Framework',
    name: 'framework',
    defaultValue: 'next',
    required: true,
    triggerLabel: 'Framework suggestions',
  }));
  assert.match(html, /<input[^>]*role="combobox"[^>]*aria-label="Framework"[^>]*value="Next.js"/);
  assert.match(html, /<input[^>]*name="framework"[^>]*value="next"/);
  assert.match(html, /<button[^>]*aria-label="Framework suggestions"/);
});
