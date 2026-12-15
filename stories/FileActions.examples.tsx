import { expect, waitFor, within } from 'storybook/test';
import type { StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DropdownMenu as Menu } from '../src/DropdownMenu.js';
import { Button } from '../src/Button.js';
import '../styles/dropdown-menu.css';

function FileActionsExample() {
  const [status, setStatus] = useState('No action selected');
  const [checked, setChecked] = useState(false);
  return (
    <>
      <Menu trigger={<Button>File actions</Button>} contentProps={{ align: 'start' }} items={[
        { id: 'edit', kind: 'group', label: 'Edit', items: [
          { id: 'rename', label: 'Rename', onSelect: () => setStatus('Rename selected') },
          { id: 'locked', label: 'Locked action', disabled: true, onSelect: () => setStatus('Invalid action') },
          { id: 'copy', label: 'Copy', onSelect: () => setStatus('Copy selected') },
        ] },
        { id: 'divider', kind: 'separator' },
        { id: 'details', kind: 'checkbox', label: 'Show details', checked, onCheckedChange: setChecked },
        { id: 'archive', label: 'Archive', intent: 'destructive', onSelect: () => setStatus('Archive selected') },
      ]} />
      <p role="status">{status}. Details {checked ? 'on' : 'off'}.</p>
    </>
  );
}

export const DropdownMenu: StoryObj = {
  render: () => <FileActionsExample />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', { name: 'File actions' });
    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    const menu = await body.findByRole('menu');
    await waitFor(() => expect(within(menu).getByRole('menuitem', { name:'Rename' })).toHaveFocus());
    await expect(within(menu).getByRole('menuitem', { name:'Locked action' })).toHaveAttribute('aria-disabled','true');
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(within(menu).getByRole('menuitem', { name:'Copy' })).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('status')).toHaveTextContent('Copy selected.');
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole('menuitemcheckbox',{name:'Show details'}));
    await expect(canvas.getByRole('status')).toHaveTextContent('Details on.');
    await userEvent.click(trigger);
    await expect(await body.findByRole('menuitemcheckbox',{name:'Show details'})).toHaveAttribute('aria-checked','true');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(trigger).toHaveFocus());
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
  },
};

