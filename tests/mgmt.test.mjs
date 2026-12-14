import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup as render } from 'react-dom/server';
import {
  MgmtCollection, MgmtProjectOverview, MgmtTaskList, MgmtWorkspaceState,
} from '../dist/mgmt.js';

test('collection respects localized counts and the empty state', () => {
  const output = render(h(MgmtCollection, { title: 'Projetos', count: 0, countLabel: 'zero', empty: 'Nenhum projeto' }, h('li', null, 'Hidden')));
  assert.match(output, /aria-labelledby="([^"]+)"[^]*id="\1"/);
  assert.match(output, /zero.*Nenhum projeto/);
  assert.doesNotMatch(output, /<ul|Hidden/);
});

test('task list renders controlled checked/disabled and existing status semantics', () => {
  const output = render(h(MgmtTaskList, {
    heading: 'Tasks', tasks: [{ id: 'id', title: 'Proof', done: true, statusLabel: 'Done' }],
    pending: true, onTaskToggle: () => {},
    form: { value: '', inputLabel: 'Name', submitLabel: 'Add', maxLength: 120, disabled: true, onChange: () => {}, onSubmit: () => {} },
    error: 'Try again', note: 'Local sample',
  }));
  assert.match(output, /<input[^>]*type="checkbox"[^>]*disabled=""[^>]*checked=""/);
  assert.match(output, /data-status="complete">Done/);
  assert.match(output, /<button[^>]*disabled=""[^>]*type="submit"/);
  assert.match(output, /<p role="alert">Try again/);
});

test('workspace states and progress expose their meaning to assistive technology', () => {
  assert.match(render(h(MgmtWorkspaceState, { state: 'pending', message: 'Loading' })), /role="status"/);
  assert.match(render(h(MgmtWorkspaceState, { state: 'not-found', message: 'Not found' })), /<h1>Not found<\/h1>/);
  assert.match(render(h(MgmtProjectOverview, {
    client: 'Client', name: 'Name', heading: 'Overview', description: 'Description',
    progress: { description: 'Half complete', accessibleLabel: 'Task progress', percent: 50 },
  })), /<progress aria-label="Task progress" value="50" max="100"/);
});
