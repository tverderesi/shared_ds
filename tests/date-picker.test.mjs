import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DatePicker } from '@tverderesi/tessellate/date-picker';
import { componentDocumentation } from '../docs/component-documentation.mjs';
import { datePickerExample } from '../docs/date-picker-example.mjs';

const render = (props) => renderToStaticMarkup(h(DatePicker, {
  label: 'Due date', placeholder: 'Pick a date', name: 'due', onValueChange() {}, ...props,
}));

test('Date Picker shows the civil date and submits it without localization', () => {
  const html = render({ value: '2026-12-19' });
  assert.match(html, /December 19, 2026/);
  assert.match(html, /type="hidden" name="due" value="2026-12-19"/);
  assert.match(html, /type="button"/);
  assert.equal(componentDocumentation['shadcn/date-picker'].example, datePickerExample);
});

test('Date Picker rejects overflow dates and does not submit a disabled control', () => {
  assert.match(render({ value: '2026-02-29' }), /type="hidden" name="due" value=""/);
  assert.match(render({ value: '2024-02-29' }), /type="hidden" name="due" value="2024-02-29"/);
  assert.match(render({ value: '2026-12-19', disabled: true }), /disabled="" name="due"/);
  assert.doesNotMatch(render({ value: '', name: undefined }), /type="hidden"/);
});
