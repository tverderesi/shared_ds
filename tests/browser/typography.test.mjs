import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { typographyContent } from '../../docs/typography-example.mjs';
import { builtStories, checkAccessibility, rerunStory } from './built-stories.mjs';

const variants = ['default', 'compact'];
const presentations = [
  ['shadcn', 'light', 'default'],
  ['daisyui', 'light', 'default'],
  ['daisyui', 'dark', 'default'],
  ['daisyui', 'corporate', 'default'],
  ['custom', 'light', 'default'],
];
const withStory = builtStories('components-typography', variants);
const surface = '[data-storybook-preview-surface]';

for (const presentation of presentations) {
  for (const variant of variants) {
    test([...presentation, 'typography', variant].join(' / '), { timeout: 60_000 }, () =>
      withStory(variant, presentation, async (frame) => {
        const article = frame.getByRole('article', { name: typographyContent.title });
        const rhythm = await article.evaluate((node) => {
          const css = getComputedStyle(node);
          const lead = getComputedStyle(node.querySelector('h1'));
          const link = getComputedStyle(node.querySelector('a'));
          return { leading: parseFloat(css.lineHeight) / parseFloat(css.fontSize), headingIsLarger: parseFloat(lead.fontSize) > parseFloat(css.fontSize), underline: link.textDecorationLine };
        });
        assert.ok(Math.abs(rhythm.leading - (variant === 'compact' ? 1.6 : 1.75)) < 0.002);
        assert.equal(rhythm.headingIsLarger, true);
        assert.match(rhythm.underline, /underline/);
        await checkAccessibility(frame, surface);
        const link = article.getByRole('link');
        await article.evaluate((node) => { node.tabIndex = -1; node.focus(); });
        await article.press('Tab');
        assert.equal(await link.evaluate((node) => node === document.activeElement), true);
        assert.equal(await link.evaluate((node) => getComputedStyle(node).outlineStyle), 'solid');
      }),
    );
  }
}

test('Typography responds to the Storybook manager and its updated story replays', { timeout: 60_000 }, () =>
  withStory('default', presentations[0], async (frame, page, id) => {
    await page.getByRole('tab', { name: /^Controls/ }).click();
    const controls = page.getByRole('tabpanel');
    await controls.locator('#control-title').fill('Revised field notes');
    await controls.getByText('compact', { exact: true }).click();
    await frame.getByRole('article', { name: 'Revised field notes' }).waitFor();
    assert.equal(await frame.getByRole('article').getAttribute('data-density'), 'compact');
    await rerunStory(page, id);
    await checkAccessibility(frame, surface);
  }),
);

test('Typography stays scoped and keeps existing blocks stable as prose grows', { timeout: 60_000 }, () =>
  withStory('default', presentations[0], async (frame, page) => {
    await page.setViewportSize({ width: 390, height: 800 });
    const article = frame.getByRole('article', { name: typographyContent.title });
    const result = await article.evaluate((node) => {
      const heading = node.querySelector('h1');
      const before = heading.getBoundingClientRect().top;
      const code = node.querySelector('code');
      const outside = code.cloneNode(true);
      node.after(outside);
      const optedOut = document.createElement('div');
      optedOut.setAttribute('data-not-typeset', '');
      const ignored = code.cloneNode(true);
      optedOut.append(ignored);
      node.append(optedOut, document.createElement('hr'));
      return {
        stable: before === heading.getBoundingClientRect().top,
        noHorizontalOverflow: node.scrollWidth <= node.clientWidth,
        articleCode: getComputedStyle(code).backgroundColor,
        outOfScope: getComputedStyle(outside).backgroundColor,
        optedOut: getComputedStyle(ignored).backgroundColor,
      };
    });
    assert.equal(result.stable, true);
    assert.equal(result.noHorizontalOverflow, true);
    assert.notEqual(result.articleCode, 'rgba(0, 0, 0, 0)');
    assert.equal(result.outOfScope, 'rgba(0, 0, 0, 0)');
    assert.equal(result.optedOut, result.outOfScope);
  }),
);

// Optional exact comparison against the separately fetched, pinned MIT source.
if (process.env.TESSELLATE_TYPESET_REFERENCE) {
  test('default shadcn article matches the pinned Typeset rules on the same markup', { timeout: 60_000 }, () =>
    withStory('default', presentations[0], async (frame) => {
      const article = frame.getByRole('article', { name: typographyContent.title });
      await frame.evaluate(() => document.fonts.ready.then(() => undefined));
      const initial = await article.screenshot({ animations: 'disabled' });
      await frame.addStyleTag({ content: await readFile(process.env.TESSELLATE_TYPESET_REFERENCE, 'utf8') });
      await article.evaluate((node) => {
        // Supply the same semantic palette/font contract the upstream file expects.
        node.classList.replace('ds-typeset', 'typeset');
        for (const [token, value] of [
          ['--color-foreground', 'var(--foreground, currentColor)'],
          ['--color-muted-foreground', 'var(--muted-foreground, color-mix(in oklab, currentColor 60%, transparent))'],
          ['--color-border', 'var(--border, color-mix(in oklab, currentColor 20%, transparent))'],
          ['--color-muted', 'var(--muted, color-mix(in oklab, currentColor 8%, transparent))'],
          ['--font-heading', 'inherit'],
          ['--font-mono', 'ui-monospace, monospace'],
        ]) {
          if (!getComputedStyle(node).getPropertyValue(token).trim()) node.style.setProperty(token, value);
        }
      });
      const reference = await article.screenshot({ animations: 'disabled' });
      assert.equal(Buffer.compare(initial, reference), 0, 'The two article crops should be pixel-identical.');
    }),
  );
}
