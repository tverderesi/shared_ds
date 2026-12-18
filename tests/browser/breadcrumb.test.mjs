import assert from 'node:assert/strict';
import { test } from 'node:test';
import { builtStories, checkAccessibility, rerunStory } from './built-stories.mjs';

const selector = '[data-slot="breadcrumb"]';
const variants = ['default', 'custom-separator'];
const recipes = [
  ['shadcn', 'light', 'default'],
  ['daisyui', 'light', 'default'],
  ['daisyui', 'dark', 'default'],
  ['custom', 'light', 'default'],
];
const withStory = builtStories('components-breadcrumb', variants);

for (const recipe of recipes) {
  for (const variant of variants) {
    test([...recipe, variant, 'breadcrumb'].join(' / '), { timeout: 60_000 }, () =>
      withStory(variant, recipe, async (frame) => {
        const style = await frame.locator(selector).evaluate((nav) => {
          const list = nav.querySelector('ol');
          const parent = list.querySelector('a');
          const divider = list.querySelector('[data-slot="breadcrumb-separator"]');
          const current = list.querySelector('[aria-current="page"]');
          const { paddingInlineStart, marginBlockStart, marginBlockEnd, listStyleType, columnGap } = getComputedStyle(list);
          const { color, textDecorationLine } = getComputedStyle(parent);
          return {
            paddingInlineStart, marginBlockStart, marginBlockEnd, listStyleType, columnGap, color, textDecorationLine,
            listColor: getComputedStyle(list).color,
            currentColor: getComputedStyle(current).color,
            dividerSize: divider.querySelector('svg')?.getBoundingClientRect().width,
            pseudoSize: getComputedStyle(divider, '::before').width,
            dividerText: divider.textContent,
          };
        });
        const daisy = recipe[0] === 'daisyui';
        assert.equal(style.paddingInlineStart, daisy ? '4px' : '0px');
        assert.equal(style.marginBlockStart, '0px');
        assert.equal(style.marginBlockEnd, '0px');
        assert.equal(style.listStyleType, 'none');
        assert.equal(style.color, style.listColor, 'Link must not inherit the browser’s blue');
        assert.equal(style.textDecorationLine, 'none');
        if (recipe[0] === 'shadcn') {
          assert.equal(style.columnGap, '6px');
          assert.notEqual(style.currentColor, style.color, 'Current page must have stronger visual emphasis');
        }
        if (variant === 'default') {
          assert.equal(style.dividerSize, daisy ? 0 : 14);
          if (daisy) assert.equal(style.pseudoSize, '6px');
        } else {
          assert.equal(style.dividerText, '/');
          assert.equal(style.pseudoSize, 'auto', 'Custom separator must not have a second chevron');
        }
        await checkAccessibility(frame, selector);
      }),
    );
  }
}

test('manager Controls update the visible breadcrumb, then Interactions replay', { timeout: 60_000 }, () =>
  withStory('default', recipes[0], async (frame, page, id) => {
    await page.getByRole('tab', { name: /^Controls/ }).click();
    await page.getByRole('row', { name: /^currentPage / }).getByRole('textbox').fill('Release notes');
    await page.getByRole('radio', { name: 'slash', exact: true }).check();
    await frame.getByRole('link', { name: 'Release notes', current: 'page' }).waitFor();
    await rerunStory(page, id);
    assert.deepEqual(await frame.locator('[data-slot="breadcrumb-separator"]').allTextContents(), ['/', '/']);
    await checkAccessibility(frame, selector);
  }),
);
