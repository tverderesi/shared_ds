import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button } from '@tverderesi/tessellate/button';

test('the same Button accepts every shadcn intent and size without baking a theme into markup', () => {
  for (const intent of ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link']) {
    for (const size of ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg']) {
      const html = renderToStaticMarkup(h(Button, { intent, size }, 'Action'));
      assert.match(html, /^<button type="button"/);
      assert.ok(html.includes('data-intent="' + intent + '"'));
      assert.ok(html.includes('data-size="' + size + '"'));
      assert.doesNotMatch(html, /class="[^"]*(?:btn-primary|bg-primary)/);
    }
  }
});
test('native submit and disabled behavior, and unstyled slots are preserved', () => {
  const legacy = renderToStaticMarkup(h(Button, { intent: 'secondary', type: 'submit', disabled: true }, 'Save'));
  assert.match(legacy, /disabled="" type="submit" class="ds-button" data-slot="button" data-intent="secondary"/);
  assert.match(legacy, /data-size="default"/);
  const slot = renderToStaticMarkup(h(Button, { asChild:true, intent:'ghost', unstyled:true, className:'app-link' }, h('a', { href:'/draft' }, 'Draft')));
  assert.match(slot, /^<a\b[^>]*href="\/draft"/);
  assert.match(slot, /class="app-link"/);
  assert.doesNotMatch(slot, /data-(intent|size)|<button/);
});
