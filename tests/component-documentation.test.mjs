import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { resolve } from 'node:path';
import ts from 'typescript';
import { components } from '../docs/component-catalog.mjs';
import { componentAnchorId, componentDocumentation, componentDisplayName, docsForStory, usesShadcnPreview } from '../docs/component-documentation.mjs';
import { componentGuidance } from '../docs/component-guidance.mjs';

test('every canonical component has a specific do and don’t; no planned entries leak', () => {
  assert.deepEqual(Object.keys(componentGuidance).sort(), Object.keys(components).sort());
  const canonical = Object.keys(components).filter((name) => name.startsWith('shadcn/') || ['stepper', 'keyboard-grid'].includes(name));
  assert.deepEqual(Object.keys(componentDocumentation), canonical);
  assert.equal(componentDocumentation['shadcn/field'].patterns, undefined);
  assert.deepEqual(componentDocumentation['shadcn/tooltip'].patterns.map(({ name }) => name), ['tooltip', 'tooltip-sdk']);
  assert.equal(componentDocumentation['shadcn/resizable'].patterns[0].name, 'pane-resize-handle');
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

test('each canonical component appears exactly once in the Storybook catalog', () => {
  const stories = new URL('../stories/', import.meta.url);
  const rendered = new Set();
  for (const file of readdirSync(stories).filter((name) => name.endsWith('.stories.tsx'))) {
    const source = readFileSync(new URL(file, stories), 'utf8');
    const title = source.match(/title:\s*['"]([^'"]+)['"]/)?.[1];
    assert.ok(title?.startsWith('Components/'), file);
    const docs = docsForStory(title);
    assert.ok(docs.length, title);
    for (const doc of docs) {
      assert.equal(doc, componentDocumentation[doc.name], title);
      assert.ok(!rendered.has(doc.name), title);
      rendered.add(doc.name);
    }
  }
  assert.deepEqual([...rendered].sort(), Object.keys(componentDocumentation).sort());
});

test('visible component labels, routes and anchors are neutral without changing import paths', () => {
  assert.equal(componentDisplayName('shadcn/field'), 'Field');
  assert.equal(componentDisplayName('stepper'), 'Stepper');
  assert.equal(componentDisplayName('shadcn/input-otp'), 'Input OTP');
  assert.equal(docsForStory('Components/Field')[0], componentDocumentation['shadcn/field']);
  assert.equal(docsForStory('Components/Stepper')[0], componentDocumentation.stepper);
  assert.deepEqual(docsForStory('shadcn/ui/Field'), []);
  assert.equal(componentAnchorId('shadcn/field'), 'api-field');
  assert.equal(componentAnchorId('stepper'), 'api-stepper');
  assert.equal(usesShadcnPreview('Components/Field'), true);
  assert.equal(usesShadcnPreview('Components/Stepper'), false);
  assert.equal(new Set(Object.keys(componentDocumentation).map(componentAnchorId)).size, Object.keys(componentDocumentation).length);
  const coverage = JSON.parse(readFileSync(new URL('../docs/shadcn-coverage.json', import.meta.url)));
  const storyFiles = readdirSync(new URL('../stories/', import.meta.url))
    .filter((file) => file.endsWith('.stories.tsx'))
    .map((file) => readFileSync(new URL('../stories/' + file, import.meta.url), 'utf8'));
  for (const { name, storybookId, status } of coverage.items) {
    if (status !== 'available') continue;
    const id = storybookId.split('--')[0];
    assert.equal(id, 'components-' + name);
    const matching = storyFiles.filter((file) => file.includes("id: '" + id + "'"));
    assert.equal(matching.length, 1, name);
    assert.ok(componentDocumentation['shadcn/' + name].importPath, name);
  }
});

test('canonical examples compile against the exported package types', () => {
  const fixtures = new Map(Object.values(componentDocumentation).map(({ name, example }) => [
    resolve('docs', '__reference-' + name.replace('/', '-') + '.tsx'), example,
  ]));
  const options = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
  };
  const host = ts.createCompilerHost(options);
  const getSourceFile = host.getSourceFile.bind(host);
  host.getSourceFile = (file, languageVersion, ...rest) => {
    const example = fixtures.get(file);
    return example === undefined
      ? getSourceFile(file, languageVersion, ...rest)
      : ts.createSourceFile(file, example, languageVersion, true);
  };
  const diagnostics = ts.getPreEmitDiagnostics(ts.createProgram([...fixtures.keys()], options, host));
  assert.equal(diagnostics.length, 0, ts.formatDiagnosticsWithColorAndContext(diagnostics, host));
});
