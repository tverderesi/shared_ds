import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollArea } from '../src/shadcn/scroll-area.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Scroll Area', id: 'components-scroll-area', component: ScrollArea, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof ScrollArea>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<ScrollArea className="h-24 w-48 rounded-md border"><div className="p-3">{Array.from({length: 12}, (_, i) => <p key={i}>Document {i + 1}</p>)}</div></ScrollArea>) };
