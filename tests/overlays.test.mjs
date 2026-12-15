import { describe, it } from 'node:test';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import * as dialog from '@tverderesi/tessellate/dialog';
import * as dropdownMenu from '@tverderesi/tessellate/dropdown-menu';
import * as tabs from '@tverderesi/tessellate/tabs';
import * as styledDialog from '@tverderesi/tessellate/shadcn/dialog';
import * as styledDropdown from '@tverderesi/tessellate/shadcn/dropdown-menu';
import * as styledTabs from '@tverderesi/tessellate/shadcn/tabs';
import * as radixDialog from '@radix-ui/react-dialog';
import * as radixDropdownMenu from '@radix-ui/react-dropdown-menu';
import * as radixTabs from '@radix-ui/react-tabs';

describe('style-neutral interactive primitives', () => {
  for (const [name, publicParts, upstream, required] of [
    ['dialog', dialog, radixDialog, 'Root Trigger Portal Overlay Content Title Description Close'],
    ['dropdown-menu', dropdownMenu, radixDropdownMenu, 'Root Trigger Portal Content Group Label Item CheckboxItem RadioGroup RadioItem ItemIndicator Separator Sub SubTrigger SubContent'],
    ['tabs', tabs, radixTabs, 'Root List Trigger Content'],
  ]) {
    it(`preserves ${name} context, ref, props and component identity`, () => {
      const styled = name === 'dialog' ? styledDialog : name === 'tabs' ? styledTabs : styledDropdown;
      const aliases = name === 'dropdown-menu'
        ? { DropdownMenu: 'DropdownMenuRoot', DropdownMenuItem: 'DropdownMenuOption' }
        : {};
      const extra = Object.keys(styled).map((part) => aliases[part] ?? part);
      if (name === 'dropdown-menu') extra.push('DropdownMenu');
      assert.deepEqual(Object.keys(publicParts).sort(), [...required.split(' '), ...extra].sort());
      if (name === 'dropdown-menu') assert.equal(typeof publicParts.DropdownMenu, 'function');
      for (const [part, implementation] of Object.entries(styled)) {
        assert.equal(publicParts[aliases[part] ?? part], implementation);
      }
      for (const part of required.split(' ')) assert.equal(publicParts[part], upstream[part]);
    });
  }
});

it('compiles raw and named styled Dialog and Tabs at the same package subpaths', () => {
  execFileSync(process.execPath, [
    fileURLToPath(new URL('../node_modules/typescript/bin/tsc', import.meta.url)),
    '--noEmit', '--strict', '--skipLibCheck', '--jsx', 'react-jsx',
    '--target', 'es2022', '--module', 'nodenext',
    fileURLToPath(new URL('./types/dialog-tabs.tsx', import.meta.url)),
  ], { stdio: 'pipe' });
});
