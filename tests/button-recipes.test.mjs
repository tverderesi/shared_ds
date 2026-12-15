import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button } from '@tverderesi/tessellate/button';

test('the same Button accepts every shadcn variant and size without baking a theme into markup', () => {
  for (const variant of ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link']) {
    for (const size of ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg']) {
      const html = renderToStaticMarkup(h(Button, { variant, size }, 'Action'));
      assert.match(html, /^<button type="button"/);
      assert.ok(html.includes('data-variant="' + variant + '"'));
      assert.ok(html.includes('data-size="' + size + '"'));
      assert.doesNotMatch(html, /class="[^"]*(?:btn-primary|bg-primary)/);
    }
  }
});
test('legacy intent, native submit and disabled behavior, and unstyled slots are preserved', () => {
  const legacy = renderToStaticMarkup(h(Button, { intent: 'secondary', type: 'submit', disabled: true }, 'Save'));
  assert.match(legacy, /disabled="" type="submit" class="ds-button" data-intent="secondary"/);
  assert.doesNotMatch(legacy, /data-(variant|size)/);
  const slot = renderToStaticMarkup(h(Button, { asChild:true, variant:'ghost', unstyled:true, className:'app-link' }, h('a', { href:'/draft' }, 'Draft')));
  assert.match(slot, /^<a\b[^>]*href="\/draft"/);
  assert.match(slot, /class="app-link"/);
  assert.doesNotMatch(slot, /data-(variant|size)|<button/);
});
