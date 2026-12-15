import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const script = readFileSync(new URL('../public/legacy-storybook-links.js', import.meta.url), 'utf8');

function normalize(href) {
  const replacements = [];
  const state = { selected: true };
  const window = { location: { href }, history: { state, replaceState(...args) { replacements.push(args); } } };
  vm.runInNewContext(script, { window, URL });
  if (!replacements.length) return href;
  assert.equal(replacements.length, 1);
  assert.equal(replacements[0][0], state);
  return replacements[0][2];
}

test('old manager and iframe links preserve args, globals, extras and unrelated hashes', () => {
  const old = 'https://example.test/storybook/?path=%2Fstory%2Fshadcn-ui-command--keyboard-and-search&args=value%3AA%2BB%3Bnote%3Atwo+words&globals=recipe%3Adaisyui%3BdaisyTheme%3Adark&flag=1&flag=2&next=https%3A%2F%2Fother.example#other-section';
  const normalized = new URL(normalize(old));
  assert.equal(normalized.origin, 'https://example.test');
  assert.equal(normalized.searchParams.get('path'), '/story/components-command--keyboard-and-search');
  assert.equal(normalized.hash, '#other-section');
  for (const name of ['args','globals','flag','next']) {
    assert.deepEqual(normalized.searchParams.getAll(name), new URL(old).searchParams.getAll(name));
  }
  const frame = new URL(normalize('https://example.test/storybook/iframe.html?viewMode=docs&id=shadcn-ui-field--docs#api-shadcn-field'));
  assert.equal(frame.searchParams.get('id'), 'components-field--docs');
  assert.equal(frame.searchParams.get('viewMode'), 'docs');
  assert.equal(frame.hash, '#api-field');
});

test('only the known former IDs, with the appropriate view, are rewritten', () => {
  const unchanged = [
    'https://example.test/storybook/?path=/docs/components-field--docs',
    'https://example.test/storybook/?path=/docs/shadcn-ui-field--unknown',
    'https://example.test/storybook/?path=/docs/shadcn-ui-unknown--docs',
    'https://example.test/storybook/?path=/docs/shadcn-ui-field--with-description',
    'https://example.test/storybook/?path=/docs/shadcn-ui-field--docs&path=/story/shadcn-ui-field--default',
    'https://example.test/storybook/?path=https://other.example/docs/shadcn-ui-field--docs',
    'https://example.test/storybook/?path=//other.example/docs/shadcn-ui-field--docs',
    'https://example.test/storybook/?path=/docs/component-reference--docs#api-shadcn-unknown',
  ];
  for (const href of unchanged) assert.equal(normalize(href), href);
});
