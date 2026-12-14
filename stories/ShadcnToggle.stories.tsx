import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toggle } from '../src/shadcn/toggle.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'shadcn/ui/Toggle', id: 'shadcn-ui-toggle', component: Toggle, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Toggle>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Toggle variant="outline" aria-label="Bold text">Bold</Toggle>) };

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Toggle defaultPressed>Default</Toggle>
      <Toggle size="sm" variant="outline">Small outline</Toggle>
      <Toggle size="lg" variant="outline">Large outline</Toggle>
    </div>
  ),
};
