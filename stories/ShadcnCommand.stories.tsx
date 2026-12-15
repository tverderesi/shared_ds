import { expect, waitFor } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calculator, Calendar, CreditCard, Settings, Smile, User } from 'lucide-react';
import {
  Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut,
} from '../src/shadcn/command.js';
import { ShadcnPreview } from './ShadcnPreview';
import { SearchableActions as ShortcutPaletteExample } from './Command.examples';

function CommandDemo() {
  return (
    <Command className="max-w-sm rounded-lg border">
      <CommandInput aria-label="Search commands" placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem><Calendar aria-hidden /><span>Calendar</span></CommandItem>
          <CommandItem><Smile aria-hidden /><span>Search Emoji</span></CommandItem>
          <CommandItem disabled><Calculator aria-hidden /><span>Calculator</span></CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem><User aria-hidden /><span>Profile</span><CommandShortcut>⌘P</CommandShortcut></CommandItem>
          <CommandItem><CreditCard aria-hidden /><span>Billing</span><CommandShortcut>⌘B</CommandShortcut></CommandItem>
          <CommandItem><Settings aria-hidden /><span>Settings</span><CommandShortcut>⌘S</CommandShortcut></CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

const meta = { title: 'Components/Command', id: 'shadcn-ui-command', component: Command, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Command>;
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
