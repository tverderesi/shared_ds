import { useState } from 'react';
import { expect, fn, mocked, waitFor, within } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calculator, Calendar, CreditCard, Settings, Smile, User } from 'lucide-react';
import { Command } from '../src/shadcn/command.js';
import { ShadcnPreview } from './ShadcnPreview';
import { SearchActions } from './Command.examples';

type StoryArgs = {
  placeholder: string;
  emptyText: string;
  calculatorDisabled: boolean;
  profileKeyword: string;
  launcherLabel: string;
  onProfile: () => void;
  onRun: (action: string) => void;
};

function CommandDemo({ placeholder, emptyText, calculatorDisabled }: StoryArgs) {
  return (
    <Command
      className="max-w-sm rounded-lg border"
      placeholder={placeholder}
      inputLabel="Search commands"
      emptyText={emptyText}
      items={[
        { group: 'Suggestions', items: [
          { name: 'Calendar', icon: <Calendar aria-hidden /> },
          { name: 'Search Emoji', icon: <Smile aria-hidden /> },
          { name: 'Calculator', icon: <Calculator aria-hidden />, disabled: calculatorDisabled },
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

const meta = {
  title: 'Components/Command',
  id: 'components-command',
  decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>],
  tags: ['autodocs'],
  args: {
    placeholder: 'Type a command or search...',
    emptyText: 'No results found.',
    calculatorDisabled: true,
    profileKeyword: 'account',
    launcherLabel: 'Search actions',
    onProfile: fn<StoryArgs['onProfile']>().mockName('onProfile'),
    onRun: fn<StoryArgs['onRun']>().mockName('onRun'),
  },
  argTypes: {
    placeholder: { control: 'text' },
    emptyText: { control: 'text' },
    calculatorDisabled: { control: 'boolean' },
    profileKeyword: { control: 'select', options: ['account', 'preferences'] },
    launcherLabel: { control: 'select', options: ['Search actions', 'Quick actions'] },
    onProfile: { control: false },
    onRun: { control: false },
  },
} satisfies Meta<StoryArgs>;
export default meta;
type Story = StoryObj<typeof meta>;

const groupedControls = { controls: { include: ['placeholder', 'emptyText', 'calculatorDisabled'] } };

export const Default: Story = {
  parameters: groupedControls,
  render: (args) => <CommandDemo {...args} />,
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole('combobox', { name: 'Search commands' });
    await expect(input).toHaveAttribute('placeholder', args.placeholder);
    const suggestions = canvas.getByRole('group', { name: 'Suggestions' });
    const settings = canvas.getByRole('group', { name: 'Settings' });
    await expect(within(suggestions).getByRole('option', { name: 'Calculator' }))
      .toHaveAttribute('aria-disabled', String(args.calculatorDisabled));
    await expect(within(settings).getByRole('option', { name: /^Profile/ })).toBeVisible();
  },
};

export const KeyboardAndSearch: Story = {
  ...Default,
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Search commands' });
    const calendar = canvas.getByRole('option', { name: 'Calendar' });
    const disabled = canvas.getByRole('option', { name: 'Calculator' });
    await expect(disabled).toHaveAttribute('aria-disabled', String(args.calculatorDisabled));
    await userEvent.click(input);
    await waitFor(() => expect(calendar).toHaveAttribute('aria-selected', 'true'));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(canvas.getByRole('option', { name: 'Search Emoji' })).toHaveAttribute('aria-selected', 'true'));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(canvas.getByRole('option', { name: args.calculatorDisabled ? /^Profile/ : 'Calculator' })).toHaveAttribute('aria-selected', 'true'));
    await userEvent.type(input, 'no-matching-command');
    const noResults = await canvas.findByRole('option', { name: args.emptyText });
    await expect(noResults).toHaveAttribute('aria-disabled', 'true');
    await expect(noResults).toHaveAttribute('aria-selected', 'false');
    await userEvent.clear(input);
    await expect(await canvas.findByRole('option', { name: 'Calendar' })).toBeVisible();
  },
};

export const ShortcutPalette: Story = {
  parameters: { controls: { include: ['launcherLabel'] } },
  render: ({ launcherLabel, onRun }) => <SearchActions launcherLabel={launcherLabel} onRun={onRun} />,
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const launcher = canvas.getByRole('button', { name: args.launcherLabel });
    const count = mocked(args.onRun).mock.calls.length;
    launcher.focus();
    await userEvent.keyboard('{Control>}k{/Control}');
    const dialog = await body.findByRole('dialog', { name: 'Actions' });
    const input = within(dialog).getByRole('combobox', { name: 'Filter actions' });
    await expect(input).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(launcher).toHaveFocus());
    await expect(args.onRun).toHaveBeenCalledTimes(count);

    await userEvent.keyboard('{Control>}k{/Control}');
    const activeDialog = await body.findByRole('dialog', { name: 'Actions' });
    await userEvent.type(within(activeDialog).getByRole('combobox', { name: 'Filter actions' }), 'copy');
    await userEvent.keyboard('{Enter}');
    await expect(await canvas.findByText('Copied')).toBeVisible();
    await waitFor(() => expect(launcher).toHaveFocus());
    await expect(args.onRun).toHaveBeenCalledTimes(count + 1);
    await expect(args.onRun).toHaveBeenLastCalledWith('copy');
  },
};

function FlatActionsDemo({ profileKeyword, onProfile }: Pick<StoryArgs, 'profileKeyword' | 'onProfile'>) {
  const [opened, setOpened] = useState(0);
  return (
    <>
      <Command placeholder="Find an action" inputLabel="Find an action" emptyText="No actions found." items={[
        { name: 'Calendar', icon: <Calendar aria-hidden /> },
        { name: 'Profile', icon: <User aria-hidden />, shortcut: '⌘P', keywords: [profileKeyword], onSelect: () => { onProfile(); setOpened((count) => count + 1); } },
      ]} />
      <output>{opened} profile actions</output>
    </>
  );
}

export const FlatActions: Story = {
  parameters: { controls: { include: ['profileKeyword'] } },
  render: ({ profileKeyword, onProfile }) => <FlatActionsDemo key={profileKeyword} profileKeyword={profileKeyword} onProfile={onProfile} />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('option')).toHaveLength(2);
    await expect(canvas.getByRole('option', { name: /^Profile/ })).toHaveTextContent('⌘P');
  },
};

export const ActionCallback: Story = {
  ...FlatActions,
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Find an action' });
    const calls = mocked(args.onProfile).mock.calls.length;
    await userEvent.type(input, args.profileKeyword);
    await expect(await canvas.findByRole('option', { name: /^Profile/ })).toBeVisible();
    await expect(canvas.queryByRole('option', { name: 'Calendar' })).not.toBeInTheDocument();
    await userEvent.keyboard('{Enter}');
    await expect(await canvas.findByText('1 profile actions')).toBeVisible();
    await expect(args.onProfile).toHaveBeenCalledTimes(calls + 1);
    await userEvent.clear(input);
  },
};
