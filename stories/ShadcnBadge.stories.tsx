import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../src/shadcn/badge.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Badge', id: 'components-badge', component: Badge, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Badge intent="secondary">In review</Badge>) };

export const Variants: Story = { render: () => <div className="flex flex-wrap gap-2">{(["default", "secondary", "outline", "ghost", "destructive", "link"] as const).map((intent) => <Badge key={intent} intent={intent}>{intent}</Badge>)}</div> };
