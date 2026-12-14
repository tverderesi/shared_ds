import assert from 'node:assert/strict';
import test from 'node:test';
import { Command } from '@tverderesi/tessellate/command';
import { Command as Cmdk } from 'cmdk';
import { useCommandPalette } from '@tverderesi/tessellate/use-command-palette';

test('command retains the existing cmdk parts and the palette hook stays a separate opt-in', () => {
  assert.strictEqual(Command, Cmdk);
  assert.strictEqual(Command.Input, Cmdk.Input);
  assert.equal(typeof useCommandPalette, 'function');
});
