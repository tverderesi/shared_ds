import type { Meta, StoryObj } from '@storybook/react-vite';
import { Disclosure } from '../src/Disclosure';

const meta = {
  title: 'Components/Disclosure',
  component: Disclosure,
  tags: ['autodocs'],
  args: { summary: 'Instructions', children: 'Bring a pencil and paper.' },
} satisfies Meta<typeof Disclosure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
