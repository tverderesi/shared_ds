import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import test from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import endpoint from '../api/mcp.mjs';
import { componentDocumentation } from '../docs/component-documentation.mjs';

async function listen() {
  const requests = [];
  const listener = createServer(async (req, res) => {
    try {
      const request = new Request('http://127.0.0.1' + req.url, {
        method: req.method,
        headers: req.headers,
        ...(req.method === 'POST' ? { body: Readable.toWeb(req), duplex: 'half' } : {}),
      });
      const response = await endpoint.fetch(request);
      requests.push({ method: req.method, status: response.status });
      res.writeHead(response.status, Object.fromEntries(response.headers));
      if (response.body) await pipeline(Readable.fromWeb(response.body), res);
      else res.end();
    } catch {
      res.destroy();
    }
  });
  listener.listen(0, '127.0.0.1');
  await once(listener, 'listening');
  return {
    requests,
    url: new URL(`http://127.0.0.1:${listener.address().port}/api/mcp`),
    close: () => new Promise((resolve, reject) => {
      listener.close((err) => err ? reject(err) : resolve());
      listener.closeAllConnections();
    }),
  };
}

test('official MCP client initializes over HTTP and reads only known component docs', async () => {
  const fixture = await listen();
  const client = new Client({ name: 'shared-ds-integration-test', version: '0.1.0' });
  try {
    await client.connect(new StreamableHTTPClientTransport(fixture.url));
    assert.deepEqual(client.getServerVersion(), { name: 'shared-design-system-docs', version: '0.1.0' });
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(({ name }) => name).sort(), ['get_component', 'list_components']);
    assert.ok(tools.every(({ annotations }) => annotations.readOnlyHint && !annotations.openWorldHint && !annotations.destructiveHint));
    const listing = await client.callTool({ name: 'list_components', arguments: {} });
    const admitted = JSON.parse(readFileSync(new URL('../docs/shadcn-coverage.json', import.meta.url))).items.filter(({ status }) => status === 'available');
    const expectedPaths = {
      ...Object.fromEntries(admitted.map(({ name }) => ['shadcn/' + name, 'shadcn/' + name])),
      button: 'button',
      tooltip: 'tooltip',
      'tooltip-sdk': 'tooltip/sdk',
      'popup-select': 'popup-select',
      field: 'field',
      input: 'input',
      label: 'label',
      checkbox: 'checkbox',
      progress: 'progress',
      select: 'select',
      disclosure: 'disclosure',
      'keyboard-grid': 'keyboard-grid',
      dialog: 'dialog',
      'dropdown-menu': 'dropdown-menu',
      tabs: 'tabs',
      pagination: 'pagination',
      stepper: 'stepper',
      'pane-resize-handle': 'pane-resize-handle',
      command: 'command',
      'command-palette': 'use-command-palette',
      textarea: 'textarea',
    };
    assert.deepEqual(listing.structuredContent.components.map(({ name }) => name), Object.keys(expectedPaths));
    for (const [name, path] of Object.entries(expectedPaths)) {
      const reply = await client.callTool({ name: 'get_component', arguments: { name } });
      assert.deepEqual(reply.structuredContent, componentDocumentation[name]);
      assert.deepEqual(JSON.parse(reply.content[0].text), componentDocumentation[name]);
      assert.equal(reply.structuredContent.importPath, '@tverderesi/tessellate/' + path);
      assert.ok(reply.structuredContent.example.includes('/' + path));
      if (name === 'button' || name === 'tooltip') {
        assert.equal(reply.structuredContent.styles.daisyui, '@tverderesi/tessellate/styles/daisyui.css');
      }
    }
    const invalid = await client.callTool({ name: 'get_component', arguments: { name: '../unknown' } });
    assert.equal(invalid.isError, true);
    assert.equal(invalid.structuredContent, undefined);
    assert.ok(fixture.requests.some(({ method, status }) => method === 'POST' && status === 202));
  } finally {
    await client.close();
    await fixture.close();
  }
});

test('invalid origins, unsupported methods, and oversized or malformed requests are refused', async () => {
  const contentType = { 'Content-Type': 'application/json' };
  const url = 'https://shared-ds.example/api/mcp';
  const make = (method, headers = {}, body) => new Request(url, { method, headers, body });
  const handle = (request) => endpoint.fetch(request);
  assert.equal((await handle(make('POST', { ...contentType, Origin: 'https://unrelated.example' }, '{}'))).status, 403);
  assert.equal((await handle(make('GET'))).status, 405);
  assert.equal((await handle(make('DELETE'))).status, 405);
  assert.equal((await handle(make('POST', {}, '{}'))).status, 415);
  assert.equal((await handle(make('POST', contentType, '{'))).status, 400);
  assert.equal((await handle(make('POST', contentType, 'x'.repeat(16 * 1024 + 1)))).status, 413);
});
