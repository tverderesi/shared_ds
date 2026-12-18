import assert from 'node:assert/strict';
import { test } from 'node:test';
import { builtStories, checkAccessibility, rerunStory } from './built-stories.mjs';

const variants = ['default', 'range-with-disabled-dates'];
const presentations = [
  ['shadcn', 'light', 'default'],
  ['daisyui', 'light', 'default'],
  ['daisyui', 'dark', 'default'],
  ['custom', 'light', 'default'],
];
const withStory = builtStories('components-calendar', variants);
const surface = '[data-storybook-preview-surface]';

for (const recipe of presentations) {
  for (const variant of variants) {
    test([...recipe, 'calendar', variant].join(' / '), { timeout: 60_000 }, () =>
      withStory(variant, recipe, async (frame, page) => {
        await checkAccessibility(frame, surface);
        const grid = frame.getByRole('grid', { name: 'December 2026' });
        assert.ok(await grid.isVisible());
        const focusedDay = variant === 'default' ? /December 15th/ : /December 17th/;
        const button = grid.getByRole('button', { name: focusedDay });
        assert.equal(await button.evaluate((node) => node.closest('td').getAttribute('aria-selected')), 'true');
        assert.ok(await button.evaluate((node) => {
          const style = getComputedStyle(node);
          return style.backgroundColor !== 'rgba(0, 0, 0, 0)' &&
            style.color !== style.backgroundColor;
        }));
        await page.setViewportSize({ width: 390, height: 830 });
        assert.equal(await frame.locator('.ds-calendar').evaluate((node) => node.scrollWidth <= node.clientWidth), true);
        assert.equal(await frame.getByRole('button', { name: /next month/i }).getAttribute('aria-disabled'), 'true');
        await frame.getByRole('button', { name: /previous month/i }).click();
        await frame.getByRole('grid', { name: 'November 2026' }).waitFor();
        await frame.getByRole('button', { name: /next month/i }).click();
        await grid.waitFor();
        assert.equal(await button.evaluate((node) => node.closest('td').getAttribute('aria-selected')), 'true');
      }),
    );
  }
}

test('Calendar Controls update the real preview and interactions replay', { timeout: 60_000 }, () =>
  withStory('default', presentations[0], async (frame, page, id) => {
    await page.getByRole('tab', { name: /^Controls/ }).click();
    const controls = page.getByRole('tabpanel');
    await controls.getByText('label', { exact: true }).click();
    await frame.getByRole('combobox').first().waitFor({ state: 'detached' });
    await rerunStory(page, id);
    await checkAccessibility(frame, surface);
  }),
);
