import assert from 'node:assert/strict';
import { test } from 'node:test';

import { builtStories, checkAccessibility, rerunStory } from './built-stories.mjs';

const variants = ['default', 'raised', 'destructive'];
const cases = [
  { presentation: ['shadcn', 'light', 'default'], depth: false },
  { presentation: ['daisyui', 'light', 'default'], depth: true },
  { presentation: ['daisyui', 'dark', 'default'], depth: true },
  { presentation: ['daisyui', 'corporate', 'default'], depth: false },
  { presentation: ['custom', 'light', 'default'], depth: false },
  { presentation: ['shadcn', 'light', 'forestask'], depth: false },
];
const selector = '[data-slot="alert"]';
const withStory = builtStories('components-alert', variants);

async function checkShadow(frame, paints) {
  // Compare only backdrop pixels below the border. The visible shadow must
  // survive the real CSS cascade, not just appear as a computed declaration.
  const alert = frame.locator(selector);
  const bounds = await alert.boundingBox();
  assert.ok(bounds, 'Alert must be visible.');
  const clip = {
    x: Math.ceil(bounds.x),
    y: Math.ceil(bounds.y + bounds.height),
    width: Math.floor(bounds.width) - 1,
    height: 10,
  };
  const before = await frame.page().screenshot({ clip, animations: 'disabled' });
  const previous = await alert.getAttribute('style');
  await alert.evaluate((element) => element.style.setProperty('box-shadow', 'none', 'important'));
  try {
    const flat = await frame.page().screenshot({ clip, animations: 'disabled' });
    assert.equal(!before.equals(flat), paints, 'Expected a visible shadow only when the recipe or utility requests one.');
  } finally {
    await alert.evaluate((element, style) => {
      if (style === null) element.removeAttribute('style');
      else element.setAttribute('style', style);
    }, previous);
  }
}

for (const { presentation, depth } of cases) {
  for (const variant of variants) {
    test([...presentation, 'alert', variant].join(' / '), { timeout: 60_000 }, () =>
      withStory(variant, presentation, async (frame) => {
        await checkAccessibility(frame, selector);
        await checkShadow(frame, variant === 'raised' || depth);
      }),
    );
  }
}

test('Alert elevation Controls override the active DaisyUI theme and replay', { timeout: 60_000 }, () =>
  withStory('default', ['daisyui', 'dark', 'default'], async (frame, page, id) => {
    await checkShadow(frame, true);
    await page.getByRole('tab', { name: /^Controls/ }).click();
    const controls = page.getByRole('tabpanel');
    await controls.locator('#control-elevation').selectOption({ label: 'flat' });
    await frame.locator(selector + '.shadow-none').waitFor();
    await rerunStory(page, id);
    await checkShadow(frame, false);
    await checkAccessibility(frame, selector);
  }),
);
