import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Textarea } from '@tverderesi/tessellate/textarea';

test('Textarea preserves native multiline form attributes without additional markup', () => {
  const markup = renderToStaticMarkup(createElement(Textarea, {
    id: 'notes', name: 'notes', rows: 3, maxLength: 300, readOnly: true,
    className: 'app-textarea', defaultValue: 'One\nTwo', 'aria-describedby': 'notes-help',
  }));
  assert.equal(markup, '<textarea id="notes" name="notes" rows="3" maxLength="300" readOnly="" class="app-textarea" aria-describedby="notes-help">One\nTwo</textarea>');
});
