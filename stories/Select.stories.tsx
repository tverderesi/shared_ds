import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from '../src/Select';

const meta = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <label className="ds-form-example">
      Sort by{' '}
      <Select defaultValue="date">
        <option value="date">Date</option>
        <option value="title">Title</option>
      </Select>
    </label>
  ),
};
