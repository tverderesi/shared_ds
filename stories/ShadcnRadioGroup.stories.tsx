import { expect, waitFor } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadioGroup, RadioGroupItem } from '../src/shadcn/radio-group.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Radio Group', id: 'components-radio-group', component: RadioGroup, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<RadioGroup aria-label="Delivery frequency" defaultValue="weekly"><label><RadioGroupItem value="weekly" /> Weekly</label><label><RadioGroupItem value="monthly" /> Monthly</label></RadioGroup>) };

export const KeyboardSelection: Story = {
  ...Default,
  play: async ({ canvas, userEvent }) => {
    const weekly = canvas.getByRole('radio', { name: 'Weekly' });
    await expect(weekly).toBeChecked();
    weekly.focus();
    await userEvent.keyboard('{ArrowDown}');
    const monthly = canvas.getByRole('radio', { name: 'Monthly' });
    await waitFor(() => expect(monthly).toHaveFocus());
    await userEvent.keyboard(' ');
    await waitFor(() => expect(monthly).toBeChecked());
  },
};
