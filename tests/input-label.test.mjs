import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Field } from '@tverderesi/tessellate/field';
import { Input } from '@tverderesi/tessellate/input';
import { Label } from '@tverderesi/tessellate/label';

test('standalone Label and Input retain consumer attributes without an extra wrapper', () => {
  const html = renderToStaticMarkup(h('div', null,
    h(Label, { htmlFor: 'search', className: 'sr-only', 'data-slot': 'label' }, 'Find'),
    h(Input, { id: 'search', name: 'q', type: 'search', defaultValue: 'demo', 'data-slot': 'input' })));
  assert.match(html, /^<div><label[^>]*for="search"[^>]*>Find<\/label><input[^>]*id="search"[^>]*\/><\/div>$/);
  for (const attr of ['class="sr-only"', 'data-slot="label"', 'data-slot="input"', 'type="search"', 'value="demo"']) {
    assert.ok(html.includes(attr), attr);
  }
});

test('Field accepts a label class without forwarding it to its root or changing the control name', () => {
  const html = renderToStaticMarkup(h(Field, {
    label: 'Search', labelClassName: 'sr-only', controlId: 'lookup',
    renderControl: props => h(Input, { ...props, name: 'q' }),
  }));
  assert.match(html, /^<div><label for="lookup" class="sr-only">Search<\/label><input id="lookup" name="q"\/><\/div>$/);
});
