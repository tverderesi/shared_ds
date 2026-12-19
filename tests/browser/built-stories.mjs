import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { after, before } from 'node:test';

import daisyThemes from 'daisyui/theme/object';
import { chromium } from 'playwright';
import { preview } from 'vite';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
export function builtStories(componentId, variants) {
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
      const id = componentId + '--' + variant;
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

  async function withStory(variant, [recipe, daisyTheme, appTheme], verify, { timezoneId, standaloneReady } = {}) {
    const id = componentId + '--' + variant;
    const page = await browser.newPage({
      viewport: { width: 1363, height: 1100 },
      reducedMotion: 'reduce',
      colorScheme: 'light',
      timezoneId,
    });
    const uncaught = [];
    page.on('pageerror', (error) => uncaught.push(error.message));
    try {
      if (standaloneReady) {
        const url = new URL('iframe.html', root);
        url.searchParams.set('id', id);
        url.searchParams.set('globals', 'recipe:' + recipe + ';daisyTheme:' + daisyTheme + ';appTheme:' + appTheme);
        await page.goto(url.href);
        await page.locator(standaloneReady).waitFor();
        await verify(page, page, id);
        assert.deepEqual(uncaught, [], 'Unexpected browser exceptions');
        return;
      }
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
  return withStory;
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

export async function checkAccessibility(frame, selector) {
  assert.equal(await frame.locator(selector).count(), 1, 'Expected one element for axe: ' + selector);
  if (!await frame.evaluate(() => Boolean(window.axe))) await frame.addScriptTag({ path: axePath });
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
  }, selector);
  assert.ok(result.passes > 0, 'No applicable axe rules were run.');
  assert.deepEqual(result.violations, [], 'Axe violations in ' + selector);
  assert.deepEqual(result.incomplete, [], 'Axe found issues that require review');
}

export async function rerunStory(page, id) {
  await page.getByRole('tab', { name: /^Interactions/ }).click();
  await page.evaluate((storyId) => {
    delete window.tessellateStoryStatus[storyId];
    delete window.tessellateStoryPlayed[storyId];
    window.tessellateStoryErrors = [];
  }, id);
  await page.getByRole('button', { name: 'Rerun', exact: true }).click();
  await assertPlayPassed(page, id, id + ' after editing Controls');
}
