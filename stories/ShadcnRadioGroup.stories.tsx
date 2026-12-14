import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadioGroup, RadioGroupItem } from '../src/shadcn/radio-group.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'shadcn/ui/Radio Group', id: 'shadcn-ui-radio-group', component: RadioGroup, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<RadioGroup aria-label="Delivery frequency" defaultValue="weekly"><label><RadioGroupItem value="weekly" /> Weekly</label><label><RadioGroupItem value="monthly" /> Monthly</label></RadioGroup>) };
