import assert from 'node:assert/strict';
import { test } from 'node:test';
import { builtStories, checkAccessibility, rerunStory } from './built-stories.mjs';

const accordionSelector = '[data-slot="accordion"]';
const variants = ['default', 'multiple-open', 'one-always-open', 'disabled-panel'];
const presentations = [
  ['shadcn', 'light', 'default'],
  ['daisyui', 'dark', 'default'],
  ['custom', 'light', 'default'],
  ['shadcn', 'light', 'forestask'],
];

const withStory = builtStories('components-accordion', variants);
const checkAccordion = (frame) => checkAccessibility(frame, accordionSelector);

for (const presentation of presentations) {
  for (const variant of variants) {
    const name = [...presentation, variant].join(' / ');
    test(name, { timeout: 60_000 }, () => withStory(variant, presentation, checkAccordion));
  }
}

test('the browser gate rejects an unnamed button in the Accordion', { timeout: 60_000 }, async () => {
  await withStory('default', presentations[0], async (frame) => {
    // Mutate a disposable browser page, not the fixture or implementation.
    await frame.locator(accordionSelector).evaluate((accordion) => {
      accordion.append(document.createElement('button'));
    });
    await assert.rejects(checkAccordion(frame), (error) =>
      error.code === 'ERR_ASSERTION' && error.actual.some(({ id }) => id === 'button-name'),
    );
  });
});

const shippingTitle = 'What are your shipping options?';
const returnsTitle = 'What is your return policy?';
const contactTitle = 'How can I contact customer support?';

const changedControls = [
  ['multiple-open', async (page) => {
    await page.getByRole('checkbox', { name: returnsTitle, exact: true }).check();
    await page.getByRole('checkbox', { name: shippingTitle, exact: true }).uncheck();
  }, async (frame) => {
    await frame.getByRole('region', { name: returnsTitle }).waitFor();
    await frame.getByRole('region', { name: shippingTitle }).waitFor({ state: 'hidden' });
  }],
  ['one-always-open', async (page) => {
    await page.getByRole('tabpanel').getByRole('combobox').selectOption({ label: returnsTitle });
  }, async (frame) => {
    await frame.getByRole('button', { name: returnsTitle, expanded: true, disabled: true }).waitFor();
  }],
  ['disabled-panel', async (page) => {
    await page.getByRole('tabpanel').getByRole('combobox').selectOption({ label: contactTitle });
  }, async (frame) => {
    await frame.getByRole('button', { name: contactTitle, disabled: true }).waitFor();
    assert.ok(await frame.getByRole('button', { name: returnsTitle }).isEnabled());
  }],
];

for (const [variant, change, verify] of changedControls) {
  test('manager Controls and Interactions replay / ' + variant, { timeout: 60_000 }, () =>
    withStory(variant, presentations[0], async (frame, page, id) => {
      await page.getByRole('tab', { name: /^Controls/ }).click();
      await change(page);
      await verify(frame);
      await rerunStory(page, id);
      await verify(frame);
      await checkAccordion(frame);
    }),
  );
}
