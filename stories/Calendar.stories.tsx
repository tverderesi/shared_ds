import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import { expect, fn, userEvent } from 'storybook/test';
import { Calendar } from '../src/shadcn/calendar';
import { calendarArgs } from '../docs/calendar-example.mjs';
import { ShadcnPreview } from './ShadcnPreview';
import '../styles/calendar.css';

type Args = {
  captionLayout: 'label' | 'dropdown';
  showOutsideDays: boolean;
  showWeekNumber: boolean;
  onSelect: (value: Date | DateRange | undefined) => void;
};

const firstMonth = new Date(2026, 11);
const base = { className: 'ds-calendar-bordered', defaultMonth: firstMonth, today: new Date(2026, 11, 15), startMonth: new Date(2026, 0), endMonth: new Date(2026, 11) };
const day = (number: number) => new Date(2026, 11, number);

function Single({ onSelect, ...args }: Args) {
  const [date, setDate] = useState<Date | undefined>(day(15));
  return <Calendar {...base} {...args} mode="single" selected={date} onSelect={(next) => {
    setDate(next);
    onSelect(next);
  }} />;
}

function Range({ onSelect, ...args }: Args) {
  const [range, setRange] = useState<DateRange | undefined>();
  return <Calendar {...base} {...args} mode="range" selected={range}
    disabled={{ dayOfWeek: [0, 6] }} excludeDisabled onSelect={(next) => {
      setRange(next);
      onSelect(next);
    }} />;
}

const meta = {
  title: 'Components/Calendar',
  id: 'components-calendar',
  decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>],
  args: { ...calendarArgs, captionLayout: 'dropdown', onSelect: fn().mockName('onSelect') },
  argTypes: {
    captionLayout: { control: 'radio', options: ['label', 'dropdown'] },
    showOutsideDays: { control: 'boolean' },
    showWeekNumber: { control: 'boolean' },
    onSelect: { control: false },
  },
  render: (args) => <Single {...args} />,
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas }) => {
    const calendar = canvas.getByRole('grid', { name: 'December 2026' });
    await expect(calendar).toBeVisible();
    await expect(canvas.queryAllByRole('combobox')).toHaveLength(args.captionLayout === 'dropdown' ? 2 : 0);
    const selected = canvas.getByRole('button', { name: /December 15th, 2026/ });
    const next = canvas.getByRole('button', { name: /December 16th, 2026/ });
    // Replay after Controls changes can start from the prior selection.
    selected.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(next).toHaveFocus();
    if (next.closest('td')?.getAttribute('aria-selected') === 'true') {
      await userEvent.keyboard('{ArrowLeft}{Enter}{ArrowRight}');
    }
    await userEvent.keyboard('{Enter}');
    await expect(args.onSelect).toHaveBeenLastCalledWith(day(16));
    await expect(next.closest('td')).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{ArrowLeft}{Enter}');
    await expect(selected.closest('td')).toHaveAttribute('aria-selected', 'true');
  },
};

export const RangeWithDisabledDates: Story = {
  args: { captionLayout: 'label' },
  render: (args) => <Range {...args} />,
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('button', { name: /December 19th, 2026/ })).toBeDisabled();
    const from = canvas.getByRole('button', { name: /December 14th, 2026/ });
    const to = canvas.getByRole('button', { name: /December 17th, 2026/ });
    if (from.closest('td')?.getAttribute('aria-selected') === 'true') {
      await userEvent.click(canvas.getByRole('button', { name: /December 21st, 2026/ }));
      await userEvent.click(canvas.getByRole('button', { name: /December 22nd, 2026/ }));
    }
    await userEvent.click(from);
    await userEvent.click(to);
    await expect(args.onSelect).toHaveBeenLastCalledWith({ from: day(14), to: day(17) });
    await expect(canvas.getByRole('button', { name: /December 16th, 2026/ }).closest('td')).toHaveAttribute('aria-selected', 'true');
  },
};
