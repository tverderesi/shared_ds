import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Checkbox } from '@tverderesi/tessellate/checkbox';
import { Progress } from '@tverderesi/tessellate/progress';

test('Checkbox retains a native control, name, value and checked/disabled attrs', () => {
  const html = renderToStaticMarkup(h('label', null, h(Checkbox, {
    name: 'done', value: 'yes', defaultChecked: true, disabled: true,
  }), h('span', null, 'Completed')));
  for (const attr of ['type="checkbox"', 'name="done"', 'value="yes"', 'checked=""', 'disabled=""']) {
    assert.ok(html.includes(attr), attr);
  }
  assert.match(html, /\/><span>Completed<\/span><\/label>$/);
});

test('Progress permits determinate zero and leaves value absent when indeterminate', () => {
  const determinate = renderToStaticMarkup(h(Progress, { max: 3, value: 0, 'aria-label': 'Tasks complete' }));
  assert.match(determinate, /max="3"/);
  assert.match(determinate, /value="0"/);
  assert.match(determinate, /aria-label="Tasks complete"/);
  assert.doesNotMatch(renderToStaticMarkup(h(Progress, { 'aria-label': 'Loading' })), /value=/);
});
