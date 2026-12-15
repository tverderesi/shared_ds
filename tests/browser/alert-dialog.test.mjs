import assert from 'node:assert/strict';
import { test } from 'node:test';
import { builtStories, checkAccessibility, rerunStory } from './built-stories.mjs';

const variants = ['default', 'compact-confirmation'];
const presentations = [
  ['shadcn', 'light', 'default'],
  ['daisyui', 'dark', 'default'],
  ['custom', 'light', 'default'],
  ['shadcn', 'light', 'forestask'],
];
const withStory = builtStories('components-alert-dialog', variants);
const portal = '[data-slot="alert-dialog-content"]';
const launcher = 'Clear sample list';

async function openAndScan(frame, name = 'Clear this sample?') {
  await frame.getByRole('button', { name: launcher }).click();
  const dialog = frame.getByRole('alertdialog', { name });
  await dialog.waitFor();
  assert.equal(await frame.locator('#storybook-root').locator(portal).count(), 0, 'The active modal is portalled.');
  await checkAccessibility(frame, portal);
}

for (const appearance of presentations) {
  for (const variant of variants) {
    test([...appearance, 'alert-dialog', variant].join(' / '), { timeout: 60_000 }, () =>
      withStory(variant, appearance, async (frame) => {
        await checkAccessibility(frame, '[data-storybook-preview-surface]');
        await openAndScan(frame);
      }),
    );
  }
}

test('Alert Dialog Interactions replay with a different title, description, and size', { timeout: 60_000 }, () =>
  withStory('default', presentations[0], async (frame, page, id) => {
    await page.getByRole('tab', { name: /^Controls/ }).click();
    const controls = page.getByRole('tabpanel');
    const title = 'Clear this working copy?';
    const description = 'The original will stay available.';
    await controls.locator('#control-title').fill(title);
    await controls.locator('#control-description').fill(description);
    await controls.locator('#control-size').selectOption({ label: 'sm' });
    await openAndScan(frame, title);
    assert.equal(await frame.getByRole('alertdialog', { name: title }).getAttribute('data-size'), 'sm');
    await frame.getByRole('button', { name: 'Keep list' }).click();
    await frame.getByRole('alertdialog', { name: title }).waitFor({ state: 'hidden' });
    await rerunStory(page, id);
  }),
);

test('Alert Dialog axe rejects an unnamed button inside the open portal', { timeout: 60_000 }, () =>
  withStory('default', presentations[0], async (frame) => {
    await openAndScan(frame);
    await frame.locator(portal).evaluate((dialog) => dialog.append(document.createElement('button')));
    await assert.rejects(checkAccessibility(frame, portal), (error) =>
      error.code === 'ERR_ASSERTION' && error.actual.some(({ id }) => id === 'button-name'),
    );
  }),
);
