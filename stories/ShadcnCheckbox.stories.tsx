import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '../src/shadcn/checkbox.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Checkbox', id: 'components-checkbox', component: Checkbox, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<div className="flex items-center gap-2"><Checkbox id="sync-files" name="syncFiles" /><label htmlFor="sync-files">Sync files</label></div>) };
