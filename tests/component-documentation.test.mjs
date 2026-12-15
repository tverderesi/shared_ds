import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { components } from '../docs/component-catalog.mjs';
import { componentDocumentation, docsForStory } from '../docs/component-documentation.mjs';
import { componentGuidance } from '../docs/component-guidance.mjs';

test('every shipped component has a specific do and don’t; no planned entries leak', () => {
  assert.deepEqual(Object.keys(componentGuidance).sort(), Object.keys(components).sort());
  const dos = new Set();
  const donts = new Set();
  for (const [name, doc] of Object.entries(componentDocumentation)) {
    assert.ok(doc.summary && doc.example && doc.accessibility && Array.isArray(doc.props), name);
    const [recommended] = doc.guidance.do;
    const [discouraged] = doc.guidance.dont;
    assert.equal(doc.guidance.do.length, 1, name);
    assert.equal(doc.guidance.dont.length, 1, name);
    assert.ok(recommended.trim().length > 20 && discouraged.trim().length > 20, name);
    assert.ok(!dos.has(recommended) && !donts.has(discouraged), name);
    dos.add(recommended);
    donts.add(discouraged);
  }
});

test('all named Storybook component groups have attached docs covering the entire catalog', () => {
  const stories = new URL('../stories/', import.meta.url);
  const rendered = new Set();
  for (const file of readdirSync(stories).filter((name) => name.endsWith('.stories.tsx'))) {
    const source = readFileSync(new URL(file, stories), 'utf8');
    const title = source.match(/title:\s*['"](Components\/[^'"]+|shadcn\/ui\/[^'"]+)['"]/)?.[1];
    if (!title) continue;
    const docs = docsForStory(title);
    assert.ok(docs.length, title);
    for (const doc of docs) {
      assert.equal(doc, componentDocumentation[doc.name], title);
      rendered.add(doc.name);
    }
  }
  assert.deepEqual([...rendered].sort(), Object.keys(componentDocumentation).sort());
});
