import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PaneResizeHandle } from '@tverderesi/tessellate/pane-resize-handle';

test('the handle exposes the controlled range and the perpendicular separator orientation', () => {
  const markup = renderToStaticMarkup(createElement(PaneResizeHandle, {
    'aria-label': 'Resize details', 'aria-controls': 'details',
    axis: 'y', value: 160, min: 100, max: 400, onValueChange() {},
  }));
  assert.match(markup, /aria-label="Resize details"/);
  assert.match(markup, /aria-controls="details"/);
  assert.match(markup, /role="separator" tabindex="0" aria-orientation="horizontal"/);
  assert.match(markup, /aria-valuemin="100" aria-valuemax="400" aria-valuenow="160"/);
});
