import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { components } from '../docs/component-catalog.mjs';

const root = new URL('../', import.meta.url);
const readJson = (file) => JSON.parse(readFileSync(new URL(file, root), 'utf8'));
const { items } = readJson('docs/shadcn-coverage.json');
const { exports: packageExports } = readJson('package.json');
const available = items.filter(({ status }) => status === 'available');
const styledFacadeAliases = {
  "button": {
    "Button": "StyledButton"
  },
  "checkbox": {
    "Checkbox": "CheckboxControl"
  },
  "command": {
    "Command": "CommandMenu"
  },
  "dropdown-menu": {
    "DropdownMenu": "DropdownMenuRoot",
    "DropdownMenuItem": "DropdownMenuOption"
  },
  "field": {
    "Field": "FieldLayout"
  },
  "input": {
    "Input": "StyledInput"
  },
  "label": {
    "Label": "StyledLabel"
  },
  "pagination": {
    "Pagination": "PaginationNav"
  },
  "progress": {
    "Progress": "ProgressBar"
  },
  "select": {
    "Select": "SelectRoot"
  },
  "textarea": {
    "Textarea": "StyledTextarea"
  },
  "tooltip": {
    "Tooltip": "TooltipRoot",
    "TooltipProvider": "TooltipPrimitiveProvider"
  },
  "dialog": {},
  "tabs": {}
};

test('coverage tracks the 66 current official catalogue entries and only admits discoverable imports', async () => {
  assert.equal(items.length, 66);
  assert.equal(new Set(items.map(({ name }) => name)).size, 66);
  const byName = items.map(({ name }) => name);
  assert.deepEqual(byName, [...byName].sort());
  assert.deepEqual(items.filter(({ kind }) => kind === 'recipe').map(({ name }) => name), ['data-table', 'date-picker', 'typography']);
  const actual = Object.keys(packageExports).filter((path) => path.startsWith('./shadcn/'));
  assert.deepEqual(actual, available.map(({ name }) => './shadcn/' + name));
  for (const item of items) {
    assert.match(item.upstream, /^https:\/\/ui\.shadcn\.com\/docs\/components\//);
    if (item.status === 'planned') {
      assert.equal(Object.hasOwn(components, 'shadcn/' + item.name), false);
      assert.equal(item.importPath, undefined);
    } else {
      assert.equal(components['shadcn/' + item.name].importPath, item.importPath);
      const mod = await import(item.importPath);
      assert.ok(Object.keys(mod).length);
      assert.equal(typeof item.storybookId, 'string');
      const canonical = './' + item.importPath.slice('@tverderesi/tessellate/'.length);
      if (Object.hasOwn(styledFacadeAliases, item.name)) {
        const compatibility = await import('@tverderesi/tessellate/shadcn/' + item.name);
        for (const [part, implementation] of Object.entries(compatibility)) {
          const publicName = styledFacadeAliases[item.name][part] ?? part;
          assert.equal(mod[publicName], implementation, item.name + ': ' + publicName);
        }
      } else {
        assert.deepEqual(packageExports[canonical], packageExports['./shadcn/' + item.name]);
      }
      const code = readFileSync(new URL(packageExports[canonical].types, root), 'utf8');
      assert.ok(code.includes('export '));
    }
  }
});

test('upstream variants and native element contracts coexist with the themed Button and native Select', async () => {
  const { Button } = await import('@tverderesi/tessellate/shadcn/button');
  const { Badge } = await import('@tverderesi/tessellate/shadcn/badge');
  const { Input } = await import('@tverderesi/tessellate/shadcn/input');
  const old = await import('@tverderesi/tessellate/button');
  const { Select } = await import('@tverderesi/tessellate/select');
  assert.notEqual(Button, old.Button);
  assert.equal(typeof Select, 'function');
  assert.match(renderToStaticMarkup(h(Button, { intent: 'destructive', size: 'sm', disabled: true })), /data-intent="destructive".*?data-size="sm".*?disabled/);
  assert.match(renderToStaticMarkup(h(Button, { asChild: true }, h('a', { href: '/test' }, 'Test'))), /^<a\b.*?href="\/test"/);
  assert.match(renderToStaticMarkup(h(Badge, { intent: 'outline' }, 'Review')), /^<span\b.*?data-intent="outline"/);
  assert.match(renderToStaticMarkup(h(Input, { id: 'email', type: 'email', 'aria-invalid': true })), /id="email".*?aria-invalid="true"/);
});

test('upstream styled Progress exposes the same value to assistive technology and the indicator', async () => {
  const { Progress } = await import('@tverderesi/tessellate/shadcn/progress');
  const half = renderToStaticMarkup(h(Progress, { value: 4, max: 8, 'aria-label': 'Copied files' }));
  assert.match(half, /aria-valuenow="4"/);
  assert.match(half, /aria-valuemax="8"/);
  assert.match(half, /translateX\(-50%\)/);
  assert.match(renderToStaticMarkup(h(Progress, { value: 0 })), /aria-valuenow="0"/);
  assert.doesNotMatch(renderToStaticMarkup(h(Progress, { value: null })), /aria-valuenow/);
});

test('Spinner is documented at the top-level package import', async () => {
  const current = await import('@tverderesi/tessellate/spinner');
  const previous = await import('@tverderesi/tessellate/shadcn/spinner');
  assert.equal(current.Spinner, previous.Spinner);
  assert.equal(components['shadcn/spinner'].importPath, '@tverderesi/tessellate/spinner');
  assert.match(renderToStaticMarkup(h(current.Spinner, { 'aria-label': 'Uploading' })), /role="status".*?aria-label="Uploading"/);
});

test('all available catalog components use a flat import in their primary examples', () => {
  for (const item of available) {
    assert.equal(item.importPath, '@tverderesi/tessellate/' + item.name, item.name);
    assert.doesNotMatch(components['shadcn/' + item.name].example, /@tverderesi\/tessellate\/shadcn\//, item.name);
  }
});
