import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button } from '@tverderesi/tessellate/button';

test('asChild uses a single link and omits native button attributes', () => {
  const html = renderToStaticMarkup(h(Button, { asChild: true, intent: 'secondary', className: 'shared' },
    h('a', { href: '/help', className: 'link' }, 'Help')));
  assert.equal(html, '<a href="/help" class="ds-button shared link" data-slot="button" data-intent="secondary" data-size="default">Help</a>');
});

test('unstyled uses the consumer classes and retains native button type', () => {
  const html = renderToStaticMarkup(h(Button, { unstyled: true, className: 'ui button', type: 'submit' }, 'Save'));
  assert.equal(html, '<button type="submit" class="ui button">Save</button>');
});

test('a slotted native button retains the child’s native disabled state', () => {
  const html = renderToStaticMarkup(h(Button, { asChild: true, unstyled: true },
    h('button', { disabled: true, type: 'button' }, 'Unavailable')));
  assert.match(html, /^<button disabled="" type="button">Unavailable<\/button>$/);
});
