import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type FormEvent } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { DatePicker, type DatePickerProps } from '../src/shadcn/date-picker';
import { datePickerArgs } from '../docs/date-picker-example.mjs';
import { ShadcnPreview } from './ShadcnPreview';
import '../styles/date-picker.css';
import '../styles/calendar.css';
import './date-picker-preview.css';

type Args = Pick<DatePickerProps, 'label' | 'placeholder' | 'disabled' | 'onValueChange'>;
const day = (dayOfMonth: number) => new Date(2026, 11, dayOfMonth);
const calendar = { defaultMonth: day(1), today: day(15) };

function Basic({ onValueChange, ...args }: Args) {
  const [value, setValue] = useState('');
  return <DatePicker {...args} value={value} calendar={calendar}
    onValueChange={(next) => { setValue(next); onValueChange(next); }} />;
}

// Fictional form owns persistence and validation. A reload remounts the control.
function CivilDateForm({ onValueChange, ...args }: Args) {
  const storageKey = 'tessellate-storybook-demo-due';
  const [stored, setStored] = useState(() => sessionStorage.getItem(storageKey) ?? '2026-12-19');
  const [value, setValue] = useState(stored);
  const [revision, setRevision] = useState(0);
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = String(new FormData(event.currentTarget).get('due') ?? '');
    sessionStorage.setItem(storageKey, next);
    setStored(next);
  };
  return <form onSubmit={save} style={{ display: 'grid', gap: '0.75rem', justifyItems: 'start' }}>
    <DatePicker key={revision} {...args} value={value} name="due" clearLabel="Clear due date" calendar={calendar}
      onValueChange={(next) => { setValue(next); onValueChange(next); }} />
    <button type="submit" className="civil-date-form-action">Save date</button>
    <button type="button" className="civil-date-form-action" onClick={() => { setValue(stored); setRevision(revision + 1); }}>Reload saved date</button>
    <output aria-label="Saved due date">{stored || 'Not set'}</output>
  </form>;
}

const meta = {
  title: 'Components/Date Picker',
  id: 'components-date-picker',
  decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>],
  render: (args) => <Basic {...args} />,
  args: { ...datePickerArgs, onValueChange: fn().mockName('onValueChange') },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    onValueChange: { control: false },
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;
const triggerFor = (canvas: Parameters<typeof within>[0]) => within(canvas).getByRole('button', { expanded: false });

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const trigger = triggerFor(canvasElement);
    if (args.disabled) {
      await expect(trigger).toBeDisabled();
      return;
    }
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const body = within(canvasElement.ownerDocument.body);
    const panel = await body.findByRole('dialog', { name: args.label });
    await expect(within(panel).getByRole('grid', { name: 'December 2026' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(panel).not.toBeInTheDocument();
    await expect(trigger).toHaveFocus();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const trigger = triggerFor(canvasElement);
    await expect(trigger).toBeDisabled();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  },
};

export const SavedCivilDate: Story = {
  args: { label: 'Due date' },
  render: (args) => <CivilDateForm {...args} />,
  play: async ({ args, canvasElement }) => {
    const host = within(canvasElement);
    await userEvent.click(host.getByRole('button', { name: 'Reload saved date' }));
    const form = host.getByRole('button', { name: 'Save date' }).closest('form')!;
    const field = form.elements.namedItem('due') as HTMLInputElement;
    await expect(field.value).toMatch(/^(?:|\d{4}-\d{2}-\d{2})$/);
    if (args.disabled) {
      canvasElement.dataset.civilDateReady = '';
      return;
    }
    const picker = host.getByRole('button', { expanded: false });
    await userEvent.click(picker);
    const panel = await within(canvasElement.ownerDocument.body).findByRole('dialog', { name: args.label });
    const choice = field.value === '2026-12-21' ? 22 : 21;
    await userEvent.click(within(panel).getByRole('button', { name: new RegExp('December ' + choice) }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith('2026-12-' + choice);
    await expect(field).toHaveValue('2026-12-' + choice);
    await userEvent.click(host.getByRole('button', { name: 'Reload saved date' }));
    canvasElement.dataset.civilDateReady = '';
  },
};
