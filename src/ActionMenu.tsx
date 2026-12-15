'use client';

import type { ComponentProps, ReactElement, ReactNode } from 'react';
import * as Menu from '@radix-ui/react-dropdown-menu';

type ItemBase = {
  id: string;
  label: string;
  icon?: ReactNode;
  shortcut?: string;
  disabled?: boolean;
};

export type DropdownAction = ItemBase & {
  kind?: 'action';
  onSelect: (event: Event) => void;
  intent?: 'default' | 'destructive';
};

export type DropdownToggle = ItemBase & {
  kind: 'checkbox';
  checked: boolean | 'indeterminate';
  onCheckedChange: (checked: boolean) => void;
};

export type DropdownMenuItem = DropdownAction | DropdownToggle
  | { id: string; kind: 'separator' }
  | { id: string; kind: 'group'; label: string; items: readonly (DropdownAction | DropdownToggle)[] };

export type DropdownMenuProps = Pick<ComponentProps<typeof Menu.Root>, 'open' | 'defaultOpen' | 'onOpenChange' | 'modal' | 'dir'> & {
  trigger: ReactElement;
  items: readonly DropdownMenuItem[];
  contentProps?: Omit<ComponentProps<typeof Menu.Content>, 'children' | 'asChild'>;
};

function MenuItem({ item }: { item: DropdownAction | DropdownToggle }) {
  const label = (
    <>
      {item.icon != null && <span className="ds-menu-icon" aria-hidden="true">{item.icon}</span>}
      <span className="ds-menu-label">{item.label}</span>
      {item.shortcut && <span className="ds-menu-shortcut" aria-hidden="true">{item.shortcut}</span>}
    </>
  );
  if (item.kind === 'checkbox') {
    return (
      <Menu.CheckboxItem className="ds-menu-item" disabled={item.disabled} textValue={item.label}
        checked={item.checked} onCheckedChange={item.onCheckedChange}>
        <span className="ds-menu-check" aria-hidden="true">
          <Menu.ItemIndicator>{item.checked === 'indeterminate' ? '−' : '✓'}</Menu.ItemIndicator>
        </span>
        {label}
      </Menu.CheckboxItem>
    );
  }
  return (
    <Menu.Item className="ds-menu-item" data-intent={item.intent}
      disabled={item.disabled} textValue={item.label} onSelect={item.onSelect}>
      {label}
    </Menu.Item>
  );
}

/** Render a list of app-owned actions; Radix owns keyboard, focus and dismissal. */
export function DropdownMenu({ trigger, items, contentProps, ...rootProps }: DropdownMenuProps) {
  const { className, sideOffset = 6, ...placement } = contentProps ?? {};
  return (
    <Menu.Root {...rootProps}>
      <Menu.Trigger asChild>{trigger}</Menu.Trigger>
      <Menu.Portal>
        <Menu.Content {...placement} sideOffset={sideOffset}
          className={['ds-menu', className].filter(Boolean).join(' ')}>
          {items.map(item => {
            if (item.kind === 'separator') return <Menu.Separator className="ds-menu-rule" key={item.id} />;
            if (item.kind === 'group') return (
              <Menu.Group key={item.id}>
                <Menu.Label className="ds-menu-group-label">{item.label}</Menu.Label>
                {item.items.map(child => <MenuItem item={child} key={child.id} />)}
              </Menu.Group>
            );
            return <MenuItem item={item} key={item.id} />;
          })}
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}
