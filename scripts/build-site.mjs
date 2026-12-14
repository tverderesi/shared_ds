import { copyFile, cp, mkdir, rm } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('site-static/', root);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(new URL('site/', root), output, { recursive: true });
await cp(new URL('storybook-static/', root), new URL('storybook/', output), { recursive: true });
await copyFile(new URL('public/tessellate-mark.svg', root), new URL('tessellate-mark.svg', output));

const themeStyles = new URL('theme/styles/', output);
await mkdir(themeStyles, { recursive: true });
for (const file of ['button.css', 'tooltip.css', 'shadcn.css', 'daisyui.css']) {
  await copyFile(new URL('styles/' + file, root), new URL(file, themeStyles));
}
