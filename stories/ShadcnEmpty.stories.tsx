import type { Meta, StoryObj } from '@storybook/react-vite';
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from '../src/shadcn/empty.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Empty', id: 'components-empty', component: Empty, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Empty>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Empty><EmptyHeader><EmptyTitle>No drafts</EmptyTitle><EmptyDescription>Create a draft to get started.</EmptyDescription></EmptyHeader></Empty>) };
