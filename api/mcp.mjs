import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { z } from 'zod';
import { componentDocumentation as components } from '../docs/component-documentation.mjs';

const MAX_REQUEST_BYTES = 16 * 1024;
const annotations = {
  readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false,
};

function createServer() {
  const server = new McpServer({ name: 'shared-design-system-docs', version: '0.1.0' });
  const result = (doc) => ({
    content: [{ type: 'text', text: JSON.stringify(doc) }],
    structuredContent: doc,
  });
  server.registerTool('list_components', {
    description: 'List the shared design system components with published usage documentation.',
    inputSchema: z.object({}).strict(), annotations,
  }, () => result({
    components: Object.values(components).map(({ name, summary, importPath }) => ({ name, summary, importPath })),
  }));
  server.registerTool('get_component', {
    description: 'Read one component’s import path, props, style choices, examples, related patterns, do/don’t guidance, and accessibility notes.',
    inputSchema: z.object({ name: z.enum(Object.keys(components)) }).strict(), annotations,
  }, ({ name }) => result(components[name]));
  return server;
}

function errorResponse(status, code, message, extraHeaders = {}) {
  return Response.json({ jsonrpc: '2.0', error: { code, message }, id: null }, {
    status, headers: { 'Cache-Control': 'no-store', ...extraHeaders },
  });
}

async function readBoundedJson(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError('Missing request body');

  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let text = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_REQUEST_BYTES) {
        await reader.cancel().catch(() => {});
        throw new RangeError('Request too large');
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

export async function handleMcpRequest(request) {
  const origin = request.headers.get('Origin');
  if (origin !== null && origin !== new URL(request.url).origin) {
    return errorResponse(403, -32000, 'Origin is not allowed');
  }

  // The stateless service supports MCP POSTs but not server-initiated streams or session deletion.
  if (request.method !== 'POST') {
    return errorResponse(405, -32000, 'Method not allowed', { Allow: 'POST' });
  }
  if (Number(request.headers.get('Content-Length')) > MAX_REQUEST_BYTES) {
    return errorResponse(413, -32000, 'Request too large');
  }
  if (request.headers.get('Content-Type')?.split(';')[0]?.trim().toLowerCase() !== 'application/json') {
    return errorResponse(415, -32000, 'Content-Type must be application/json');
  }

  let parsedBody;
  try {
    parsedBody = await readBoundedJson(request);
  } catch (error) {
    return error instanceof RangeError
      ? errorResponse(413, -32000, 'Request too large')
      : errorResponse(400, -32700, 'Invalid JSON');
  }

  const server = createServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  try {
    await server.connect(transport);
    const response = await transport.handleRequest(request, { parsedBody });
    response.headers.set('Cache-Control', 'no-store');
    return response;
  } catch {
    return errorResponse(500, -32603, 'Internal server error');
  } finally {
    await server.close();
  }
}

// Vercel Node function: /api/mcp, using its documented Web Request/Response signature.
export default { fetch: handleMcpRequest };
