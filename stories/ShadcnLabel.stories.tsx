import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../src/shadcn/label.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Label', id: 'components-label', component: Label, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Label>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<div><Label htmlFor="work-name">Name</Label><input id="work-name" /></div>) };
