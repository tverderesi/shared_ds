import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const name = '@tverderesi/tessellate';
const cli = fileURLToPath(new URL('../scripts/install.mjs', import.meta.url));
const output = 'src/design_system/tessellate.css';
const manifest = {
  name, version: '1.2.3',
  files: ['package.json'],
  exports: Object.fromEntries(['button', 'tooltip', 'shadcn', 'daisyui'].map((key) => [`./styles/${key}.css`, `./styles/${key}.css`])),
  scripts: { postinstall: 'node -e "process.exit(75)"' },
};
const json = (where, value) => writeFileSync(where, JSON.stringify(value));
const read = (where) => readFileSync(where, 'utf8');
const cliRun = (cwd, ...args) => spawnSync(process.execPath, [cli, 'init', ...args], { cwd, encoding: 'utf8' });
const fixture = (ctx, installed = true) => {
  const cwd = mkdtempSync(join(tmpdir(), 'tessellate-install-'));
  ctx.after(() => rmSync(cwd, { force: true, recursive: true }));
  json(join(cwd, 'package.json'), {
    name: 'demo-app', version: '1.0.0', private: true,
    ...(installed && { dependencies: { [name]: '1.2.3' } }),
  });
  if (installed) {
    const dep = join(cwd, 'node_modules', name);
    mkdirSync(dep, { recursive: true });
    json(join(dep, 'package.json'), manifest);
  }
  return cwd;
};
const success = (result) => assert.equal(result.status, 0, result.stderr);

test('dry run is read-only and noninteractive runs require an explicit style', (ctx) => {
  const cwd = fixture(ctx);
  const missingChoice = cliRun(cwd);
  assert.notEqual(missingChoice.status, 0);
  assert.match(missingChoice.stderr, /Pass --style/);
  const plan = cliRun(cwd, '--style', 'daisyui', '--customize', '--dry-run');
  success(plan);
  assert.match(plan.stdout, /Would write src\/design_system\/tessellate.css/);
  assert.match(plan.stdout, /styles\/daisyui\.css/);
  assert.match(plan.stdout, /--tessellate-font-sans/);
  assert.equal(existsSync(join(cwd, 'src')), false);
});

test('recipes are mutually exclusive and typography is scoped', (ctx) => {
  const cwd = fixture(ctx);
  for (const style of ['shadcn', 'daisyui', 'custom']) {
    success(cliRun(cwd, '--style', style, '--customize', '--dir', style));
    const css = read(join(cwd, style, 'tessellate.css'));
    assert.match(css, /styles\/button\.css/);
    assert.match(css, /styles\/tooltip\.css/);
    assert.equal(css.includes('/styles/shadcn.css'), style === 'shadcn');
    assert.equal(css.includes('/styles/daisyui.css'), style === 'daisyui');
    assert.match(css, /\.tessellate-prose h1/);
    assert.match(css, /\.tessellate-prose h3/);
    assert.match(css, /data-intent='secondary'/);
    assert.doesNotMatch(css, /(^|\n)body\s*{/);
  }
  success(cliRun(cwd, '--style', 'custom', '--no-customize'));
  assert.doesNotMatch(read(join(cwd, output)), /tessellate-prose/);
});

test('repeat install is idempotent and will not replace edits or point outside the app', (ctx) => {
  const cwd = fixture(ctx);
  success(cliRun(cwd, '--style', 'custom'));
  const before = read(join(cwd, output));
  const repeated = cliRun(cwd, '--style', 'custom');
  success(repeated);
  assert.match(repeated.stdout, /Kept/);
  assert.equal(read(join(cwd, output)), before);
  writeFileSync(join(cwd, output), before + '/* app edit */\n');
  const collision = cliRun(cwd, '--style', 'shadcn');
  assert.notEqual(collision.status, 0);
  assert.match(collision.stderr, /Keeping the existing/);
  assert.equal(read(join(cwd, output)), before + '/* app edit */\n');
  assert.notEqual(cliRun(cwd, '--style', 'custom', '--dir', '../other-app').status, 0);
  if (process.platform !== 'win32') {
    symlinkSync(join(cwd, 'src'), join(cwd, 'linked'));
    const linked = cliRun(cwd, '--style', 'custom', '--dir', 'linked/other');
    assert.notEqual(linked.status, 0);
    assert.match(linked.stderr, /Refusing symbolic link/);
    assert.equal(existsSync(join(cwd, 'src/other')), false);
  }
});

test('installs a pinned local archive with npm, without dependency lifecycle scripts', (ctx) => {
  const cwd = fixture(ctx, false);
  const archiveSource = join(cwd, 'fixture');
  mkdirSync(join(archiveSource, 'package'), { recursive: true });
  json(join(archiveSource, 'package', 'package.json'), manifest);
  const archive = join(cwd, 'tessellate.tgz');
  const pack = spawnSync(process.platform === 'win32' ? 'tar.exe' : 'tar', ['-czf', archive, '-C', archiveSource, 'package/package.json'], { encoding: 'utf8' });
  if (pack.error || pack.status !== 0) throw new Error(pack.stderr || pack.error.message);
  const plan = cliRun(cwd, '--from', archive, '--style', 'daisyui', '--dry-run');
  success(plan);
  assert.match(plan.stdout, /@tverderesi\/tessellate@1\.2\.3/);
  assert.equal(existsSync(join(cwd, 'package-lock.json')), false);
  const result = cliRun(cwd, '--from', archive, '--style', 'daisyui', '--customize');
  success(result);
  const app = JSON.parse(read(join(cwd, 'package.json')));
  assert.equal(app.dependencies[name], 'file:tessellate.tgz');
  assert.equal(JSON.parse(read(join(cwd, 'node_modules', name, 'package.json'))).version, '1.2.3');
  assert.match(read(join(cwd, output)), /styles\/daisyui\.css/);
  assert.equal(existsSync(join(cwd, 'package-lock.json')), true);
});

test('fresh setup dry-run pins the running CLI version without fetching or writing', (ctx) => {
  const cwd = fixture(ctx, false);
  const version = JSON.parse(read(new URL('../package.json', import.meta.url))).version;
  const result = cliRun(cwd, '--style', 'custom', '--no-customize', '--dry-run');
  success(result);
  assert.ok(result.stdout.includes('Would install ' + name + '@' + version + ' from the configured registry'));
  assert.doesNotMatch(result.stdout, /\u001b|Style recipe/);
  assert.equal(existsSync(join(cwd, 'package-lock.json')), false);
  assert.equal(existsSync(join(cwd, 'src')), false);
});

test('interactive setup keeps two prompts and supports a numbered recipe without color', {
  skip: process.platform !== 'linux',
  timeout: 10000,
}, async (ctx) => {
  const cwd = fixture(ctx);
  const quote = (value) => "'" + value.replaceAll("'", "'\\''") + "'";
  const child = spawn('script', ['--quiet', '--return', '--command',
    [process.execPath, cli, 'init'].map(quote).join(' '), '/dev/null'],
  { cwd, env: { ...process.env, TERM: 'xterm-256color', NO_COLOR: '1' } });
  ctx.after(() => child.kill());
  let transcript = '';
  let stage = 0;
  child.stdout.setEncoding('utf8');
  child.stdout.on('data', (chunk) => {
    transcript += chunk;
    if (stage === 0 && transcript.includes('Recipe [1]:')) {
      stage++;
      child.stdin.write('2\n');
    }
    if (stage === 1 && transcript.includes('Include editable tokens?')) {
      stage++;
      child.stdin.write('y\n');
    }
  });
  const code = await new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('close', resolve);
  });
  assert.equal(code, 0, transcript);
  assert.equal(stage, 2);
  assert.match(transcript, /Tessellate/);
  assert.match(transcript, /Ready · DaisyUI/);
  assert.match(transcript, /Wrote src\/design_system\/tessellate\.css/);
  assert.doesNotMatch(transcript, /\u001b\[(?:1;95|2)m/);
  assert.match(read(join(cwd, output)), /styles\/daisyui\.css/);
  assert.match(read(join(cwd, output)), /--tessellate-font-sans/);
});

test('fresh setup installs its pinned release through a local npm registry', { timeout: 20000 }, async (ctx) => {
  const cwd = fixture(ctx, false);
  const version = JSON.parse(read(new URL('../package.json', import.meta.url))).version;
  const archiveSource = join(cwd, 'fixture');
  mkdirSync(join(archiveSource, 'package'), { recursive: true });
  const pkg = { ...manifest, version };
  json(join(archiveSource, 'package', 'package.json'), pkg);
  const archive = join(cwd, 'fixture.tgz');
  const pack = spawnSync(process.platform === 'win32' ? 'tar.exe' : 'tar',
    ['-czf', archive, '-C', archiveSource, 'package/package.json'], { encoding: 'utf8' });
  if (pack.error || pack.status !== 0) throw new Error(pack.stderr || pack.error.message);

  const fetched = [];
  const server = createServer((req, res) => {
    fetched.push(decodeURIComponent(req.url));
    if (decodeURIComponent(req.url) === '/' + name) {
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({ name, 'dist-tags': { latest: '99.0.0' }, versions: {
        [version]: { ...pkg, dist: { tarball: origin + '/fixture.tgz' } },
        '99.0.0': { ...pkg, version: '99.0.0', dist: { tarball: origin + '/unexpected.tgz' } },
      } }));
    } else if (req.url === '/fixture.tgz') {
      res.setHeader('content-type', 'application/octet-stream');
      res.end(readFileSync(archive));
    } else { res.statusCode = 404; res.end(); }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  ctx.after(() => {
    server.closeAllConnections();
    server.close();
  });
  const origin = 'http://127.0.0.1:' + server.address().port;
  const child = spawn(process.execPath, [cli, 'init', '--style', 'custom'], {
    cwd, env: { ...process.env, npm_config_registry: origin, npm_config_cache: join(cwd, 'cache'), npm_config_fetch_retries: '0', NO_PROXY: '127.0.0.1' },
  });
  ctx.after(() => child.kill());
  let log = '';
  child.stdout.on('data', (chunk) => { log += chunk; });
  child.stderr.on('data', (chunk) => { log += chunk; });
  const code = await new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('close', resolve);
  });
  assert.equal(code, 0, log);
  assert.ok(fetched.includes('/fixture.tgz'));
  assert.equal(JSON.parse(read(join(cwd, 'package.json'))).dependencies[name], version);
  assert.equal(JSON.parse(read(join(cwd, 'node_modules', name, 'package.json'))).version, version);
  assert.ok(existsSync(join(cwd, output)));
});
