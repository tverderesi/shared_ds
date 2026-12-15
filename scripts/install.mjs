#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const name = '@tverderesi/tessellate';
const styles = ['shadcn', 'daisyui', 'custom'];
const cssImports = ['button', 'tooltip'].map((id) => `@import "${name}/styles/${id}.css";`);
const usage = `Usage: tessellate init [--from ./vendor/package.tgz] [--style shadcn|daisyui|custom]
                       [--customize|--no-customize] [--dir src/design_system]
                       [--manager npm|pnpm] [--dry-run]

Run from the React app directory. Init installs the exact release running this
command, unless Tessellate is already installed. --from selects a local tarball
instead. Init writes a CSS recipe and never replaces an existing file.
Use --style in noninteractive runs. --dry-run does not install or write.`;

function parse(args) {
  if (args[0] === '--help' || args[0] === '-h' || args.length === 0) return null;
  if (args[0] !== 'init') throw new Error('Expected the init command. Use --help.');
  const out = { dir: 'src/design_system', dryRun: false };
  const values = new Map([['--dir', 'dir'], ['--manager', 'manager'], ['--from', 'from'], ['--style', 'style']]);
  const seen = new Set();
  for (let i = 1; i < args.length; ++i) {
    const key = args[i];
    if (seen.has(key)) throw new Error(`Repeated option: ${key}`);
    seen.add(key);
    if (values.has(key)) {
      const value = args[++i];
      if (!value || value.startsWith('--')) throw new Error(`Missing value for ${key}.`);
      out[values.get(key)] = value;
    } else if (key === '--dry-run') out.dryRun = true;
    else if (key === '--customize' || key === '--no-customize') {
      if (out.customize !== undefined) throw new Error('Choose only one customization option.');
      out.customize = key === '--customize';
    } else throw new Error(`Unknown option: ${key}`);
  }
  if (out.style && !styles.includes(out.style)) throw new Error('Choose shadcn, daisyui, or custom.');
  if (out.manager && !['npm', 'pnpm'].includes(out.manager)) throw new Error('Choose npm or pnpm.');
  return out;
}

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

function safePath(root, path) {
  if (isAbsolute(path) || path.split('/').some((part) => !/^[a-zA-Z0-9_][\w.-]*$/.test(part) || part === '.' || part === '..')) {
    throw new Error('Use a path inside the app, without parent traversal or absolute paths.');
  }
  let current = root;
  for (const part of path.split('/')) {
    current = join(current, part);
    try {
      if (lstatSync(current).isSymbolicLink()) throw new Error(`Refusing symbolic link: ${path}`);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  return current;
}

function managerFor(root, option) {
  if (option) return option;
  for (let cursor = root;; cursor = dirname(cursor)) {
    const npmLock = existsSync(join(cursor, 'package-lock.json'));
    const pnpmLock = existsSync(join(cursor, 'pnpm-lock.yaml'));
    const otherLock = ['yarn.lock', 'bun.lock', 'bun.lockb'].some((file) => existsSync(join(cursor, file)));
    const manifest = join(cursor, 'package.json');
    const declared = existsSync(manifest) ? readJson(manifest).packageManager?.split('@')[0] : undefined;
    const candidates = new Set([npmLock && 'npm', pnpmLock && 'pnpm', declared].filter(Boolean));
    if (otherLock || candidates.size > 1) throw new Error('Package manager is ambiguous or unsupported; use --manager npm or pnpm.');
    if (candidates.size === 1) {
      const [manager] = candidates;
      if (manager !== 'npm' && manager !== 'pnpm') throw new Error('Only npm and pnpm are supported.');
      return manager;
    }
    if (dirname(cursor) === cursor || existsSync(join(cursor, '.git'))) return 'npm';
  }
}

function validatePackage(pkg) {
  if (pkg.name !== name || !/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(pkg.version ?? '') ||
      !['button', 'tooltip', 'shadcn', 'daisyui'].every((file) => typeof pkg.exports?.[`./styles/${file}.css`] === 'string')) {
    throw new Error('Expected a Tessellate package with the built-in styling recipes.');
  }
  return pkg;
}

function archiveInfo(root, path) {
  const source = resolve(root, path);
  if (!source.endsWith('.tgz') || !lstatSync(source).isFile()) throw new Error('--from must point to a local .tgz file.');
  const command = process.platform === 'win32' ? 'tar.exe' : 'tar';
  const data = spawnSync(command, ['-xOf', source, 'package/package.json'], {
    encoding: 'utf8', maxBuffer: 1024 * 1024, windowsHide: true,
  });
  if (data.error || data.status !== 0) throw new Error('Cannot read the npm tarball manifest. Check that tar is installed and the archive is valid.');
  return { source: realpathSync(source), ...validatePackage(JSON.parse(data.stdout)) };
}

function dependencyPath(root, appManifest) {
  if (!appManifest.dependencies?.[name] && !appManifest.peerDependencies?.[name]) return undefined;
  for (let cursor = root;; cursor = dirname(cursor)) {
    const path = join(cursor, 'node_modules', name, 'package.json');
    if (existsSync(path)) return validatePackage(readJson(path));
    if (dirname(cursor) === cursor) return undefined;
  }
}

function installArgument(root, release) {
  if (!release.source) return name + '@' + release.version;
  const sourceArgument = relative(root, release.source).split(sep).join('/');
  return isAbsolute(sourceArgument) || sourceArgument.startsWith('../') ? sourceArgument : './' + sourceArgument;
}

function invokeManager(root, manager, release) {
  const dependency = installArgument(root, release);
  const args = manager === 'pnpm'
    ? ['add', '--save-exact', '--ignore-scripts', '--', dependency]
    : ['install', '--save-exact', '--ignore-scripts', '--no-audit', '--no-fund', '--', dependency];
  const invokingPath = process.env.npm_execpath;
  const knownCli = manager === 'npm' ? /npm-cli\.js$/ : /(?:^|[\\/])pnpm\.(?:c?js|mjs)$/;
  const fallbackNpm = join(dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
  const cli = invokingPath && knownCli.test(invokingPath) && existsSync(invokingPath)
    ? invokingPath : manager === 'npm' && existsSync(fallbackNpm) ? fallbackNpm : undefined;
  if (process.platform === 'win32' && !cli) throw new Error(`Run the installer through ${manager} exec so it can locate the ${manager} CLI on Windows.`);
  const execution = spawnSync(cli ? process.execPath : manager, cli ? [cli, ...args] : args, {
    cwd: root, stdio: 'inherit', windowsHide: true,
  });
  if (execution.error || execution.status !== 0) throw new Error(`${manager} could not install ${name}@${release.version}. No CSS was written.`);
}

const starter = {
  shadcn: `  /* --ds-button-background: var(--primary);
  --ds-button-foreground: var(--primary-foreground);
  --ds-button-secondary-background: var(--secondary);
  --ds-button-secondary-foreground: var(--secondary-foreground);
  --ds-button-focus: var(--ring);
  --ds-tooltip-background: var(--popover);
  --ds-tooltip-foreground: var(--popover-foreground);
  --ds-tooltip-radius: var(--radius); */`,
  daisyui: `  /* --ds-button-background: var(--color-primary);
  --ds-button-foreground: var(--color-primary-content);
  --ds-button-secondary-background: var(--color-base-200);
  --ds-button-secondary-foreground: var(--color-base-content);
  --ds-button-focus: var(--color-primary);
  --ds-tooltip-background: var(--color-neutral);
  --ds-tooltip-foreground: var(--color-neutral-content);
  --ds-tooltip-radius: var(--radius-box); */`,
  custom: `  /* --ds-button-background: ButtonFace;
  --ds-button-foreground: ButtonText;
  --ds-button-secondary-background: Canvas;
  --ds-button-secondary-foreground: CanvasText;
  --ds-button-focus: Highlight;
  --ds-tooltip-background: CanvasText;
  --ds-tooltip-foreground: Canvas;
  --ds-tooltip-radius: .5rem; */`,
};

function stylesheet(style, customize) {
  const lines = ['/* Tessellate: ' + style + ' styling. This file belongs to your app. */', ...cssImports];
  if (style !== 'custom') lines.push(`@import "${name}/styles/${style}.css";`);
  if (customize) lines.push(
    '', '/* Uncomment or replace these tokens. They do not replace your app theme. */',
    ':root {', starter[style],
    '  /* Typography: customize these, then add .tessellate-prose to a region.',
    '  --tessellate-font-sans: system-ui, sans-serif;',
    '  --tessellate-font-mono: ui-monospace, monospace;',
    '  --tessellate-text-size: 1rem;',
    '  --tessellate-leading: 1.6;',
    '  --tessellate-h1-size: 2.25rem;',
    '  --tessellate-h2-size: 1.75rem;',
    '  --tessellate-h3-size: 1.375rem;',
    '  --tessellate-heading-weight: 650; */', '}',
    '', '.tessellate-prose {',
    '  font-family: var(--tessellate-font-sans, inherit);',
    '  font-size: var(--tessellate-text-size, 1rem);',
    '  line-height: var(--tessellate-leading, 1.6);',
    '}', '.tessellate-prose :is(h1, h2, h3) {',
    '  font-weight: var(--tessellate-heading-weight, 650);',
    '  line-height: 1.15;',
    '}', '.tessellate-prose h1 { font-size: var(--tessellate-h1-size, 2.25rem); }',
    '.tessellate-prose h2 { font-size: var(--tessellate-h2-size, 1.75rem); }',
    '.tessellate-prose h3 { font-size: var(--tessellate-h3-size, 1.375rem); }',
    '.tessellate-prose :is(code, pre) {',
    '  font-family: var(--tessellate-font-mono, ui-monospace), monospace;',
    '}', '', '/* Optional: customize just the secondary button variant.',
    "  .ds-button[data-intent='secondary'] { --ds-button-radius: .75rem; } */",
  );
  return lines.join('\n') + '\n';
}

const styleNames = { shadcn: 'shadcn', daisyui: 'DaisyUI', custom: 'Custom' };
const styleHelp = {
  shadcn: 'Use your shadcn theme tokens',
  daisyui: 'Follow the active DaisyUI palette',
  custom: 'Start from neutral styles and bring your own tokens',
};

function terminal() {
  const interactive = Boolean(process.stdin.isTTY && process.stdout.isTTY);
  const decorative = interactive && process.env.TERM !== 'dumb';
  const color = decorative && !Object.hasOwn(process.env, 'NO_COLOR');
  const accent = (value) => color ? '\u001b[1;95m' + value + '\u001b[0m' : value;
  const muted = (value) => color ? '\u001b[2m' + value + '\u001b[0m' : value;
  const line = (value = '') => console.log(value);
  return {
    interactive, accent, muted, line,
    start() {
      line();
      line(accent(decorative ? '  ⬡ ⬡  Tessellate' : '  Tessellate'));
      line(muted('       Set up a theme for this app'));
      line();
    },
    step(value) { line(accent('  ' + value)); },
  };
}

async function choices(options, term) {
  if (!term.interactive && !options.style) throw new Error('Pass --style in noninteractive mode.');
  const io = term.interactive && (!options.style || options.customize === undefined)
    ? createInterface({ input: process.stdin, output: process.stdout }) : null;
  try {
    let style = options.style;
    if (!style) {
      term.step('1 / Style recipe');
      styles.forEach((id, index) => {
        term.line('    ' + (index + 1) + '  ' + term.accent(styleNames[id].padEnd(6)) + '  ' + term.muted(styleHelp[id]));
      });
      term.line();
      const answer = (await io.question('    Recipe [1]: ')).trim().toLowerCase();
      style = /^[1-3]$/.test(answer) ? styles[Number(answer) - 1] : answer || 'shadcn';
      if (!styles.includes(style)) throw new Error('Choose 1 (shadcn), 2 (DaisyUI), or 3 (custom). No files were changed.');
      term.line();
    }
    let customize = options.customize;
    if (customize === undefined && io) {
      term.step('2 / Token overrides');
      term.line(term.muted('    Add editable color, spacing, and type examples to the CSS.'));
      const answer = (await io.question('    Include editable tokens? [y/N] ')).trim().toLowerCase();
      if (answer && !['y', 'yes', 'n', 'no'].includes(answer)) throw new Error('Answer yes or no. No files were changed.');
      customize = ['y', 'yes'].includes(answer);
    }
    return { style, customize: customize ?? false };
  } finally {
    io?.close();
  }
}

async function main() {
  const options = parse(process.argv.slice(2));
  if (!options) return console.log(usage);
  const root = realpathSync(process.cwd());
  const manifest = join(root, 'package.json');
  if (!existsSync(manifest)) throw new Error('Run from the React app directory containing package.json.');
  const outputPath = `${options.dir.replace(/^\.\//, '')}/tessellate.css`;
  const output = safePath(root, outputPath);
  const manager = managerFor(root, options.manager);
  const appManifest = readJson(manifest);
  const installed = options.from ? undefined : dependencyPath(root, appManifest);
  const release = options.from
    ? archiveInfo(root, options.from)
    : installed ? undefined : validatePackage(readJson(new URL('../package.json', import.meta.url)));
  const term = terminal();
  if (term.interactive) term.start();
  const { style, customize } = await choices(options, term);
  const data = stylesheet(style, customize);
  const already = existsSync(output);
  if (already && (!lstatSync(output).isFile() || readFileSync(output, 'utf8') !== data)) {
    throw new Error(`Keeping the existing ${outputPath}. Choose a different --dir or edit that file yourself.`);
  }
  if (options.dryRun) {
    if (release) {
      const origin = release.source ? basename(release.source) : 'the configured registry';
      console.log(`Would install ${name}@${release.version} from ${origin} with ${manager}.`);
    }
    console.log(`Would ${already ? 'keep' : 'write'} ${outputPath}\n\n${data}`);
    return;
  }
  if (release) {
    if (term.interactive) {
      term.line();
      term.step(`Installing ${name}@${release.version} with ${manager}`);
    }
    invokeManager(root, manager, release);
    if (dependencyPath(root, readJson(manifest))?.version !== release.version) {
      throw new Error('Installed Tessellate version did not match the requested release. No CSS was written.');
    }
  }
  if (!already) {
    safePath(root, outputPath);
    mkdirSync(dirname(output), { recursive: true });
    writeFileSync(output, data, { flag: 'wx' });
  }
  if (term.interactive) {
    term.line();
    term.step('Ready · ' + styleNames[style]);
  }
  console.log(`${already ? 'Kept' : 'Wrote'} ${outputPath}.`);
  console.log(`Import this CSS once from your app entry point (relative to that file).`);
  if (term.interactive) term.line(term.muted('Theme playground: https://tessellate-ds.vercel.app/theme/'));
  if (style !== 'custom') console.log(`Your existing ${style === 'daisyui' ? 'DaisyUI' : 'shadcn'} theme supplies the palette; no framework or global theme was changed.`);
}

const runAsBin = process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url);
if (runAsBin) main().catch((error) => {
  console.error(`Tessellate: ${error.message}`);
  process.exitCode = 1;
});
