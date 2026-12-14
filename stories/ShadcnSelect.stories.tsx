import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../src/shadcn/select.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'shadcn/ui/Select', id: 'shadcn-ui-select', component: Select, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Select defaultValue="title"><SelectTrigger aria-label="Sort documents"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="title">Title</SelectItem><SelectItem value="date">Date added</SelectItem></SelectContent></Select>) };
