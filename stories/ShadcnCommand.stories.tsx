import { useState } from 'react';
import { expect, waitFor } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calculator, Calendar, CreditCard, Settings, Smile, User } from 'lucide-react';
import { Command } from '../src/shadcn/command.js';
import { ShadcnPreview } from './ShadcnPreview';
import { SearchableActions as ShortcutPaletteExample } from './Command.examples';

function CommandDemo() {
  return (
    <Command
      className="max-w-sm rounded-lg border"
      placeholder="Type a command or search..."
      inputLabel="Search commands"
      emptyText="No results found."
      items={[
        { group: 'Suggestions', items: [
          { name: 'Calendar', icon: <Calendar aria-hidden /> },
          { name: 'Search Emoji', icon: <Smile aria-hidden /> },
          { name: 'Calculator', icon: <Calculator aria-hidden />, disabled: true },
        ] },
        { group: 'Settings', items: [
          { name: 'Profile', icon: <User aria-hidden />, shortcut: '⌘P' },
          { name: 'Billing', icon: <CreditCard aria-hidden />, shortcut: '⌘B' },
          { name: 'Settings', icon: <Settings aria-hidden />, shortcut: '⌘S' },
        ] },
      ]}
    />
  );
}

const meta = { title: 'Components/Command', id: 'components-command', component: Command, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Command>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <CommandDemo /> };

export const KeyboardAndSearch: Story = {
  ...Default,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Search commands' });
    const calendar = canvas.getByRole('option', { name: 'Calendar' });
    const disabled = canvas.getByRole('option', { name: 'Calculator' });
    await expect(disabled).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(input);
    await waitFor(() => expect(calendar).toHaveAttribute('aria-selected', 'true'));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(canvas.getByRole('option', { name: 'Search Emoji' })).toHaveAttribute('aria-selected', 'true'));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(canvas.getByRole('option', { name: /^Profile/ })).toHaveAttribute('aria-selected', 'true'));
    await userEvent.type(input, 'no-matching-command');
    await expect(await canvas.findByText('No results found.')).toBeVisible();
    await userEvent.clear(input);
    await expect(await canvas.findByRole('option', { name: 'Calendar' })).toBeVisible();
  },
};

export const ShortcutPalette = ShortcutPaletteExample;

function FlatActionsDemo() {
  const [opened, setOpened] = useState(0);
  return (
    <>
      <Command placeholder="Find an action" inputLabel="Find an action" emptyText="No actions found." items={[
        { name: 'Calendar', icon: <Calendar aria-hidden /> },
        { name: 'Profile', icon: <User aria-hidden />, shortcut: '⌘P', keywords: ['account'], onSelect: () => setOpened((count) => count + 1) },
      ]} />
      <output>{opened} profile actions</output>
    </>
  );
}

export const FlatActions: Story = {
  render: () => <FlatActionsDemo />,
};

export const ActionCallback: Story = {
  ...FlatActions,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Find an action' });
    await userEvent.type(input, 'account');
    await expect(await canvas.findByRole('option', { name: /^Profile/ })).toBeVisible();
    await expect(canvas.queryByRole('option', { name: 'Calendar' })).not.toBeInTheDocument();
    await userEvent.keyboard('{Enter}');
    await expect(await canvas.findByText('1 profile actions')).toBeVisible();
  },
};
