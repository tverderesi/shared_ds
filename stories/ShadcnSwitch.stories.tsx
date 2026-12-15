import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from '../src/shadcn/switch.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Switch', id: 'components-switch', component: Switch, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<div className="flex items-center gap-2"><Switch id="notifications" /><label htmlFor="notifications">Notifications</label></div>) };

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <label className="flex items-center gap-2"><Switch defaultChecked /> Default</label>
      <label className="flex items-center gap-2"><Switch size="sm" /> Small</label>
    </div>
  ),
};
