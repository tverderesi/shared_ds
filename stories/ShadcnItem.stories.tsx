import type { Meta, StoryObj } from '@storybook/react-vite';
import { Item, ItemContent, ItemTitle, ItemDescription } from '../src/shadcn/item.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Item', id: 'components-item', component: Item, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Item>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Item intent="outline"><ItemContent><ItemTitle>Project brief</ItemTitle><ItemDescription>Reviewed yesterday</ItemDescription></ItemContent></Item>) };
