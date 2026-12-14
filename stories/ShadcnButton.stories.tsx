import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../src/shadcn/button.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'shadcn/ui/Button', id: 'shadcn-ui-button', component: Button, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Button variant="outline">Save draft</Button>) };

export const Variants: Story = { render: () => <div className="flex flex-wrap gap-2">{(["default", "secondary", "outline", "ghost", "destructive", "link"] as const).map((variant) => <Button key={variant} variant={variant}>{variant}</Button>)}</div> };
export const Sizes: Story = { render: () => <div className="flex flex-wrap items-center gap-2">{(["xs", "sm", "default", "lg"] as const).map((size) => <Button key={size} size={size}>{size}</Button>)}{(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => <Button key={size} size={size} aria-label={size}>+</Button>)}</div> };
