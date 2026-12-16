import assert from 'node:assert/strict';
import { test } from 'node:test';
import { builtStories, checkAccessibility, rerunStory } from './built-stories.mjs';

const variants = ['default', 'search-and-select', 'disabled'];
const presentations = [
  ['shadcn', 'light', 'default'],
  ['daisyui', 'light', 'default'],
  ['daisyui', 'dark', 'default'],
  ['daisyui', 'corporate', 'default'],
  ['custom', 'light', 'default'],
];
const withStory = builtStories('components-combobox', variants);
const surface = '[data-storybook-preview-surface]';
const popup = '[data-slot="combobox-content"]';

for (const presentation of presentations) {
  for (const variant of variants) {
    test([...presentation, 'combobox', variant].join(' / '), { timeout: 60_000 }, () =>
      withStory(variant, presentation, async (frame) => {
        await checkAccessibility(frame, surface);
        const dimensions = await frame.locator('[data-slot="combobox-input-group"]').evaluate((node) => {
          const { width, height } = node.getBoundingClientRect();
          const css = getComputedStyle(node);
          return { width, height, radius: css.borderRadius, daisyRadius: css.getPropertyValue('--radius-field').trim() };
        });
        if (presentation[0] === 'shadcn') {
          assert.equal(dimensions.width, 236.203125);
          assert.equal(dimensions.height, 32);
          assert.equal(dimensions.radius, '10px');
        } else if (presentation[0] === 'daisyui') {
          assert.ok(dimensions.height > 32, 'DaisyUI uses its own field size.');
          assert.ok(dimensions.daisyRadius, 'DaisyUI supplies the active theme’s field radius.');
        } else {
          assert.equal(dimensions.radius, '16px', 'Custom app tokens apply without replacing behavior.');
        }
        if (variant === 'disabled') return;
        const input = frame.getByRole('combobox', { name: 'Framework' });
        await input.focus();
        await input.press('ArrowDown');
        await frame.locator(popup).waitFor();
        assert.equal(await frame.locator('#storybook-root').locator(popup).count(), 0);
        await checkAccessibility(frame, popup);
        if (variant === 'search-and-select') {
          await input.fill('no matching result');
          await frame.getByText('No items found.', { exact: true }).waitFor();
          await checkAccessibility(frame, popup);
        }
        await input.press('Escape');
        assert.equal(await input.getAttribute('aria-expanded'), 'false');
        assert.equal(await input.evaluate((node) => node === document.activeElement), true);
      }),
    );
  }
}

test('Combobox Stories react to manager Controls and replay with the edited labels', { timeout: 60_000 }, () =>
  withStory('search-and-select', presentations[0], async (frame, page, id) => {
    await page.getByRole('tab', { name: /^Controls/ }).click();
    const controls = page.getByRole('tabpanel');
    await controls.locator('#control-placeholder').fill('Choose a framework');
    await controls.locator('#control-emptyText').fill('Nothing matches.');
    const input = frame.getByPlaceholder('Choose a framework');
    await input.fill('not a framework');
    await frame.getByText('Nothing matches.', { exact: true }).waitFor();
    await input.clear();
    await input.press('Escape');
    await rerunStory(page, id);
    await checkAccessibility(frame, surface);
  }),
);
