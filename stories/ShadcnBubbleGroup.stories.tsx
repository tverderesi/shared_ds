import type { Meta, StoryObj } from '@storybook/react-vite';
import { BubbleGroup, Bubble, BubbleContent } from '../src/shadcn/bubble.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Bubble', id: 'components-bubble', component: BubbleGroup, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof BubbleGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<BubbleGroup><Bubble><BubbleContent>Can we review the draft?</BubbleContent></Bubble><Bubble intent="muted"><BubbleContent>Yes, this afternoon.</BubbleContent></Bubble></BubbleGroup>) };
