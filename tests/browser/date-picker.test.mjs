import assert from 'node:assert/strict';
import { test } from 'node:test';
import { builtStories, checkAccessibility, rerunStory } from './built-stories.mjs';

const variants = ['default', 'disabled', 'saved-civil-date'];
const recipes = [
  ['shadcn', 'light', 'default'],
  ['daisyui', 'light', 'default'],
  ['daisyui', 'dark', 'default'],
  ['custom', 'light', 'default'],
];
const withStory = builtStories('components-date-picker', variants);
const surface = '[data-storybook-preview-surface]';
const panelSelector = '.ds-date-picker-popover';
const civilReady = '[data-civil-date-ready]';

for (const recipe of recipes) {
  for (const variant of variants) {
    test([...recipe, 'date picker', variant].join(' / '), { timeout: 60_000 }, () =>
      withStory(variant, recipe, async (frame, page) => {
        await checkAccessibility(frame, surface);
        const saved = variant === 'saved-civil-date';
        const trigger = frame.getByRole('button', { name: saved ? /Due date December/ : 'Date Pick a date' });
        if (variant === 'disabled') {
          assert.ok(await trigger.isDisabled());
          assert.equal(await frame.getByRole('dialog').count(), 0);
          return;
        }
        await page.setViewportSize({ width: 390, height: 830 });
        await trigger.focus();
        await page.keyboard.press('Enter');
        const popup = frame.getByRole('dialog', { name: saved ? 'Due date' : 'Date' });
        await popup.waitFor();
        await checkAccessibility(frame, panelSelector);
        const popupBounds = await popup.boundingBox();
        assert.ok(popupBounds && popupBounds.x >= 0 && popupBounds.x + popupBounds.width <= 390);
        const focused = popup.getByRole('button', { name: saved ? /December 19th/ : /December 15th/ });
        await frame.waitForFunction((text) => document.activeElement?.getAttribute('aria-label')?.includes(text),
          saved ? 'December 19th' : 'December 15th', { timeout: 5_000 });
        assert.ok(await focused.isVisible());
        await page.keyboard.press('ArrowRight');
        await page.keyboard.press('Enter');
        await popup.waitFor({ state: 'detached' });
        const newTrigger = frame.getByRole('button', { name: saved ? /Due date December 20/ : /Date December 16/ });
        assert.ok(await newTrigger.evaluate((node) => document.activeElement === node));
      }),
    );
  }
}

for (const timezoneId of ['America/Sao_Paulo', 'Pacific/Auckland']) {
  test('civil date survives save, page reload and clear in ' + timezoneId, { timeout: 60_000 }, () =>
    withStory('saved-civil-date', recipes[0], async (current, page) => {
      const reload = async () => {
        await page.reload();
        await page.locator(civilReady).waitFor();
      };
      const open = async (day) => {
        await current.getByRole('button', { name: new RegExp('Due date December ' + day) }).click();
        const selected = current.getByRole('button', { name: new RegExp('December ' + day + 'th') });
        assert.equal(await selected.evaluate((node) => node.closest('td').getAttribute('aria-selected')), 'true');
      };
      await open(19);
      await current.getByRole('button', { name: /December 20th/ }).click();
      await current.getByRole('button', { name: 'Save date' }).click();
      const result = () => current.getByRole('status', { name: 'Saved due date' });
      assert.equal(await result().textContent(), '2026-12-20');
      await reload();
      await open(20);
      await page.keyboard.press('Escape');
      await current.getByRole('button', { name: 'Clear due date' }).click();
      assert.ok(await current.getByRole('button', { name: 'Due date Pick a date' }).evaluate((node) => document.activeElement === node));
      await current.getByRole('button', { name: 'Save date' }).click();
      assert.equal(await result().textContent(), 'Not set');
      assert.equal(await current.locator('input[name="due"]').inputValue(), '');
      await reload();
      await current.getByRole('button', { name: 'Due date Pick a date' }).waitFor();
    }, { timezoneId, standaloneReady: civilReady }),
  );
}

test('Date Picker Controls update the rendered trigger and replay', { timeout: 60_000 }, () =>
  withStory('default', recipes[0], async (frame, page, id) => {
    await page.getByRole('tab', { name: /^Controls/ }).click();
    const editor = page.getByRole('tabpanel').locator('#control-placeholder');
    await editor.fill('Choose a day');
    await editor.blur();
    await frame.getByRole('button', { name: 'Date Choose a day' }).waitFor();
    await rerunStory(page, id);
    await checkAccessibility(frame, surface);
  }),
);
