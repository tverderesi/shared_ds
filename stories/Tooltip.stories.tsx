import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip } from '../src/Tooltip';
import { Button } from '../src/Button';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: { children: { control: false } },
  args: {
    title: 'Project details',
    body: 'See the client, overview, and task checklist.',
    children: <Button>Open project</Button>,
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Below: Story = { args: { side: 'bottom' } };
