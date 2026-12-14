import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Select } from '@tverderesi/tessellate/select';
import { Disclosure } from '@tverderesi/tessellate/disclosure';

test('Select keeps native name, selection, disabled and consumer classes', () => {
  const html = renderToStaticMarkup(createElement(Select, {
    'aria-label': 'Sort by', defaultValue: 'title', name: 'sort',
    disabled: true, className: 'select select-bordered',
  }, createElement('option', { value: 'title' }, 'Title')));
  assert.match(html, /<select[^>]*aria-label="Sort by"[^>]*name="sort"[^>]*disabled=""[^>]*class="select select-bordered"/);
  assert.match(html, /<option value="title" selected="">Title<\/option>/);
});

test('Disclosure preserves content, summary label and native default state', () => {
  const html = renderToStaticMarkup(createElement(Disclosure, {
    className: 'group', summary: 'Instructions', summaryProps: { 'aria-label': 'Instructions for Math' },
  }, 'Bring paper.'));
  assert.equal(html, '<details class="group"><summary aria-label="Instructions for Math">Instructions</summary>Bring paper.</details>');
});
