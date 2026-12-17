import assert from 'node:assert/strict';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { test } from 'node:test';
import { Typography } from '@tverderesi/tessellate/typography';

test('Typography preserves app-owned markup and only adds a scoped presentation', () => {
  assert.equal(
    renderToStaticMarkup(h(Typography, { as: 'section', id: 'note', density: 'compact', className: 'app-prose' },
      h('h2', null, 'Release notes'), h('p', { 'data-not-typeset': '' }, 'Own styles'))),
    '<section id="note" class="ds-typeset app-prose" data-density="compact"><h2>Release notes</h2><p data-not-typeset="">Own styles</p></section>',
  );
  assert.match(renderToStaticMarkup(h(Typography, null, 'Note')), /^<article.*?data-density="comfortable"/);
});
