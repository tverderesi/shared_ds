import type { Meta } from '@storybook/react-vite';
import * as DialogPrimitive from '../src/Dialog.js';
import * as MenuPrimitive from '../src/DropdownMenu.js';
import * as TabsPrimitive from '../src/Tabs.js';

export default { title: 'Components/Overlay controls' } satisfies Meta;

export const Dialog = {
  render: () => (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger>Open details</DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay style={{ position: 'fixed', inset: 0, background: '#0005' }} />
        <DialogPrimitive.Content style={{ position: 'fixed', inset: '15% 10% auto', padding: '1rem', background: 'Canvas', color: 'CanvasText' }}>
          <DialogPrimitive.Title>Project details</DialogPrimitive.Title>
          <DialogPrimitive.Description>Escape returns focus to the trigger.</DialogPrimitive.Description>
          <DialogPrimitive.Close>Close details</DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  ),
};

export const DropdownMenu = {
  render: () => (
    <MenuPrimitive.Root>
      <MenuPrimitive.Trigger>File actions</MenuPrimitive.Trigger>
      <MenuPrimitive.Portal>
        <MenuPrimitive.Content sideOffset={4} style={{ padding: '0.5rem', border: '1px solid', background: 'Canvas', color: 'CanvasText' }}>
          <MenuPrimitive.Item>Rename</MenuPrimitive.Item>
          <MenuPrimitive.Item>Copy</MenuPrimitive.Item>
        </MenuPrimitive.Content>
      </MenuPrimitive.Portal>
    </MenuPrimitive.Root>
  ),
};

export const Tabs = {
  render: () => (
    <TabsPrimitive.Root defaultValue="overview">
      <TabsPrimitive.List aria-label="Project details">
        <TabsPrimitive.Trigger value="overview">Overview</TabsPrimitive.Trigger>
        <TabsPrimitive.Trigger value="files">Files</TabsPrimitive.Trigger>
      </TabsPrimitive.List>
      <TabsPrimitive.Content value="overview">General project information</TabsPrimitive.Content>
      <TabsPrimitive.Content value="files">Files in the project</TabsPrimitive.Content>
    </TabsPrimitive.Root>
  ),
};
