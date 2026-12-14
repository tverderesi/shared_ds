import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Field } from '@tverderesi/tessellate/field';

test('a styled consumer retains the control wrapper without extra markup', () => {
  const markup = renderToStaticMarkup(h(Field, {
    label: 'Email', className: 'field', controlId: 'fixture-email',
    renderControl: props => h('div', { className: 'ui input' },
      h('input', { name: 'email', ...props })),
  }));
  assert.equal(markup, '<div class="field"><label for="fixture-email">Email</label><div class="ui input"><input id="fixture-email" name="email"/></div></div>');
});

test('labels are unique and descriptions and errors are linked to the same control', () => {
  const markup = renderToStaticMarkup(h('div', null,
    h(Field, { label: 'First', renderControl: props => h('input', props) }),
    h(Field, {
      label: 'Second', description: 'Optional note', error: 'Try again', describedBy: 'page-hint',
      renderControl: props => h('textarea', props),
    })));
  const ids = Array.from(markup.matchAll(/<label for="([^"]+)"/g), match => match[1]);
  assert.equal(ids.length, 2);
  assert.notEqual(ids[0], ids[1]);
  assert.ok(markup.includes('aria-invalid="true"'));
  const tail = markup.match(/aria-describedby="page-hint ([^ ]+) ([^"]+)"/);
  assert.ok(tail);
  assert.ok(markup.includes(`id="${tail[1]}">Optional note`));
  assert.ok(markup.includes(`id="${tail[2]}">Try again`));
});

test('the consumer can name its own control and render invalid state without adding error markup', () => {
  const markup = renderToStaticMarkup(h(Field, {
    controlId: 'name', invalid: true, error: false,
    renderControl: props => h('input', { 'aria-label': 'Name', ...props }),
  }));
  assert.ok(markup.includes('aria-invalid="true"'));
  assert.ok(!markup.includes('<label') && !markup.includes('aria-describedby'));
});
