import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as dialog from '@tverderesi/tessellate/dialog';
import * as dropdownMenu from '@tverderesi/tessellate/dropdown-menu';
import * as tabs from '@tverderesi/tessellate/tabs';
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
      const extra = name === 'dropdown-menu' ? ['DropdownMenu'] : [];
      assert.deepEqual(Object.keys(publicParts).sort(), [...required.split(' '), ...extra].sort());
      if (extra.length) assert.equal(typeof publicParts.DropdownMenu, 'function');
      for (const part of required.split(' ')) assert.equal(publicParts[part], upstream[part]);
    });
  }
});
