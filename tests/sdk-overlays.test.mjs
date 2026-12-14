import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PopupSelect } from '../dist/PopupSelect.js';
import { Tooltip } from '../dist/SdkTooltip.js';

test('SDK Tooltip composes one existing labeled link and exposes plain text', () => {
  const markup = renderToStaticMarkup(h(Tooltip, {
    text: 'Currently visible to readers',
    className: 'consumer-tip',
    arrow: { className: 'consumer-arrow' },
  }, h('a', { href: '/details' }, 'Open details')));
  assert.equal(markup.match(/<a\b/g)?.length, 1);
  assert.match(markup, /<a[^>]*aria-describedby=/);
  assert.match(markup, /<a[^>]*href="\/details"/);
  assert.doesNotMatch(markup, /<button\b/);
  assert.match(markup, /role="tooltip"/);
  assert.match(markup, /class="consumer-tip"/);
  assert.match(markup, /Currently visible to readers/);
  assert.doesNotMatch(markup, /class="ds-/);
});

test('PopupSelect provides its supplied accessible name and localized selected label on first render', () => {
  const markup = renderToStaticMarkup(h(PopupSelect, {
    label: 'Idioma',
    name: 'locale',
    value: 'pt',
    onValueChange: () => assert.fail('Rendering must not commit a value.'),
    options: [{ value: 'en', label: 'Inglês' }, { value: 'pt', label: 'Português' }],
    classes: { trigger: 'custom-trigger', value: 'custom-value' },
  }));
  assert.match(markup, /role="combobox"/);
  assert.match(markup, /aria-label="Idioma"/);
  assert.match(markup, /aria-expanded="false"/);
  assert.match(markup, /class="custom-trigger"/);
  assert.match(markup, /class="custom-value"[^>]*>Português</);
  assert.match(markup, /<textarea[^>]*name="locale"[^>]*>pt<\/textarea>/);
  assert.doesNotMatch(markup, /class="ds-/);
});
