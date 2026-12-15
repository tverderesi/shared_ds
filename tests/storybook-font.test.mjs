import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('Storybook carries the unmodified shadcn Docs Geist font and its OFL notice', () => {
  const font = readFileSync(new URL('../stories/fonts/geist-latin.woff2', import.meta.url));
  const notice = readFileSync(new URL('../public/fonts/geist-OFL.txt', import.meta.url), 'utf8');
  assert.equal(font.subarray(0, 4).toString('ascii'), 'wOF2');
  assert.equal(createHash('sha256').update(font).digest('hex'), '9b6f5ff45b278c744b5f379a2c4ecbaf858a842b8eaf82ac8d21b699ca16c608');
  assert.match(notice, /Copyright 2024 The Geist Project Authors/);
  assert.match(notice, /SIL Open Font License, Version 1\.1/);
});
