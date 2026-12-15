import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { after, before, test } from 'node:test';

import daisyThemes from 'daisyui/theme/object';
import { chromium } from 'playwright';
import { preview } from 'vite';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const accordionSelector = '[data-slot="accordion"]';
const variants = ['default', 'multiple-open', 'one-always-open', 'disabled-panel'];
const presentations = [
  ['shadcn', 'light', 'default'],
  ['daisyui', 'dark', 'default'],
  ['custom', 'light', 'default'],
  ['shadcn', 'light', 'forestask'],
];

let server;
let browser;
let root;

before(async () => {
  // Serve the final deployable site, not a Storybook development server.
  const site = resolve('site-static');
  server = await preview({
    configFile: false,
    appType: 'mpa',
    build: { outDir: site },
    preview: { host: '127.0.0.1', port: 0, strictPort: true },
  });

  root = new URL('/storybook/', server.resolvedUrls.local[0]);
  const response = await fetch(new URL('index.json', root));
  assert.ok(response.ok, 'Build the site with npm run build-site before running the browser suite.');
  const index = await response.json();
  for (const variant of variants) {
    const id = 'components-accordion--' + variant;
    assert.equal(index.entries[id]?.type, 'story', 'Missing built story: ' + id);
  }

  browser = await chromium.launch();
});

after(async () => {
  try {
    await browser?.close();
  } finally {
    if (server) {
      const closed = once(server.httpServer, 'close');
      server.httpServer.close();
      server.httpServer.closeAllConnections();
      await closed;
    }
  }
});

async function withStory(variant, [recipe, daisyTheme, appTheme], verify) {
  const id = 'components-accordion--' + variant;
  const page = await browser.newPage({
    viewport: { width: 1363, height: 1100 },
    reducedMotion: 'reduce',
    colorScheme: 'light',
  });
  const uncaught = [];
  page.on('pageerror', (error) => uncaught.push(error.message));
  try {
    // The manager and preview iframe communicate through Storybook's channel.
    // Record terminal events from the known, same-origin preview only.
    await page.addInitScript(() => {
      window.tessellateStoryStatus = {};
      window.tessellateStoryPlayed = {};
      window.tessellateStoryErrors = [];
      window.addEventListener('message', ({ data, origin, source }) => {
        if (origin !== location.origin || source !== document.getElementById('storybook-preview-iframe')?.contentWindow) return;
        try {
          const message = typeof data === 'string' ? JSON.parse(data) : data;
          const { event } = message ?? {};
          const result = event?.args?.[0];
          if (event?.type === 'storyRenderPhaseChanged' && result?.newPhase === 'playing') {
            // A Controls-only render can finish just before a requested replay begins.
            delete window.tessellateStoryStatus[result.storyId];
            window.tessellateStoryPlayed[result.storyId] = true;
          }
          if (['playFunctionThrewException', 'storyThrewException', 'storyErrored',
            'unhandledErrorsWhilePlaying'].includes(event?.type)) {
            window.tessellateStoryErrors.push({ type: event.type, result });
          }
          if (event?.type === 'storyFinished' && typeof result?.storyId === 'string') {
            window.tessellateStoryStatus[result.storyId] = result.status;
          }
        } catch {
          // Other browser messages may not be Storybook events.
        }
      });
    });
    const storyUrl = new URL(root);
    storyUrl.searchParams.set('path', '/story/' + id);
    storyUrl.searchParams.set('globals', 'recipe:' + recipe + ';daisyTheme:' + daisyTheme + ';appTheme:' + appTheme);
    await page.goto(storyUrl.href, { timeout: 20_000 });
    await assertPlayPassed(page, id, id + ' (' + recipe + '/' + appTheme + ')');
    const iframe = await page.locator('#storybook-preview-iframe').elementHandle();
    const frame = await iframe?.contentFrame();
    assert.ok(frame, 'Expected the Storybook preview iframe.');
    assert.equal(await frame.locator(accordionSelector).count(), 1, 'Expected exactly one rendered Accordion.');
    const surface = frame.locator('[data-storybook-preview-surface]');
    assert.equal(await surface.getAttribute('data-recipe'), recipe);
    if (recipe === 'daisyui') {
      const baseColor = await frame.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue('--color-base-100').trim(),
      );
      assert.equal(baseColor, daisyThemes[daisyTheme]['--color-base-100'], 'Wrong DaisyUI theme.');
    }
    const activeAppTheme = await frame.locator('[data-app-theme]').evaluateAll((themes) =>
      themes.map((theme) => theme.getAttribute('data-app-theme')),
    );
    assert.deepEqual(activeAppTheme, appTheme === 'default' ? [] : [appTheme], 'Wrong app theme.');
    await verify(frame, page, id);
    assert.deepEqual(uncaught, [], 'Unexpected browser exceptions');
  } finally {
    await page.close();
  }
}

async function assertPlayPassed(page, id, label) {
  const status = await page.waitForFunction(
    (storyId) => {
      const status = window.tessellateStoryStatus?.[storyId];
      if ((status && window.tessellateStoryPlayed[storyId]) || window.tessellateStoryErrors?.length) {
        return {
          status,
          played: Boolean(window.tessellateStoryPlayed[storyId]),
          errors: window.tessellateStoryErrors,
        };
      }
      return false;
    },
    id,
    { timeout: 20_000 },
  ).then((result) => result.jsonValue());
  const failure = 'Storybook play function failed for ' + label + '.';
  // In the interactive manager a thrown play can still end with a success event.
  assert.deepEqual(status.errors, [], failure);
  assert.equal(status.status, 'success', failure);
  assert.equal(status.played, true, 'The play function did not run for ' + id + '.');
}

async function checkAccessibility(frame) {
  await frame.addScriptTag({ path: axePath });
  const result = await frame.evaluate(async (selector) => {
    const report = await axe.run(document.querySelector(selector), {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    });
    const summarize = ({ id, nodes }) => ({
      id,
      nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    });
    return {
      passes: report.passes.length,
      violations: report.violations.map(summarize),
      incomplete: report.incomplete.map(summarize),
    };
  }, accordionSelector);
  assert.ok(result.passes > 0, 'No applicable axe rules were run.');
  assert.deepEqual(result.violations, [], 'Axe violations in the Accordion');
  assert.deepEqual(result.incomplete, [], 'Axe found Accordion issues that require review');
}

for (const presentation of presentations) {
  for (const variant of variants) {
    const name = [...presentation, variant].join(' / ');
    test(name, { timeout: 60_000 }, () => withStory(variant, presentation, checkAccessibility));
  }
}

test('the browser gate rejects an unnamed button in the Accordion', { timeout: 60_000 }, async () => {
  await withStory('default', presentations[0], async (frame) => {
    // Mutate a disposable browser page, not the fixture or implementation.
    await frame.locator(accordionSelector).evaluate((accordion) => {
      accordion.append(document.createElement('button'));
    });
    await assert.rejects(checkAccessibility(frame), (error) =>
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
      await page.getByRole('tab', { name: /^Interactions/ }).click();
      await page.evaluate((storyId) => {
        delete window.tessellateStoryStatus[storyId];
        delete window.tessellateStoryPlayed[storyId];
        window.tessellateStoryErrors = [];
      }, id);
      await page.getByRole('button', { name: 'Rerun', exact: true }).click();
      await assertPlayPassed(page, id, id + ' after editing Controls');
      await verify(frame);
      await checkAccessibility(frame);
    }),
  );
}
