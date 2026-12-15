import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Command, CommandMenu } from '@tverderesi/tessellate/command';
import { Command as Cmdk } from 'cmdk';
import { useCommandPalette } from '@tverderesi/tessellate/use-command-palette';

test('command retains the existing cmdk parts and the palette hook stays a separate opt-in', () => {
  assert.strictEqual(Command, Cmdk);
  assert.strictEqual(Command.Input, Cmdk.Input);
  assert.equal(typeof useCommandPalette, 'function');
});

test('CommandMenu uses the real cmdk label and hides its decorative group divider', () => {
  const groups = [
    { group: 'Suggestions', items: [{ name: 'Calendar' }] },
    { group: 'Settings', items: [{ name: 'Profile' }] },
  ];
  const markup = renderToStaticMarkup(createElement(CommandMenu, {
    inputLabel: 'Search activities',
    label: 'Different label',
    items: groups,
  }));
  assert.match(markup, /<label [^>]*cmdk-label=""[^>]*>Search activities<\/label>/);
  assert.match(markup, /<input [^>]*aria-labelledby=/);
  assert.match(markup, /<div [^>]*data-slot="command-separator"[^>]*aria-hidden="true"/);
});
