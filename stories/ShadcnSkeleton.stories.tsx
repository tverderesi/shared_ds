import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from '../src/shadcn/skeleton.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Skeleton', id: 'components-skeleton', component: Skeleton, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<div role="status" aria-label="Loading library"><Skeleton className="h-6 w-32" /></div>) };
