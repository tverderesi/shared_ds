import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../src/shadcn/badge.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'shadcn/ui/Badge', id: 'shadcn-ui-badge', component: Badge, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Badge variant="secondary">In review</Badge>) };

export const Variants: Story = { render: () => <div className="flex flex-wrap gap-2">{(["default", "secondary", "outline", "ghost", "destructive", "link"] as const).map((variant) => <Badge key={variant} variant={variant}>{variant}</Badge>)}</div> };
