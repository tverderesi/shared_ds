import type { Meta, StoryObj } from '@storybook/react-vite';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '../src/shadcn/resizable.js';
import { ShadcnPreview } from './ShadcnPreview';
import { HorizontalResize as KeyboardAndPointerResizeExample } from './PaneResizeHandle.examples';

const meta = { title: 'Components/Resizable', id: 'components-resizable', component: ResizablePanelGroup, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof ResizablePanelGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<ResizablePanelGroup className="min-h-28 rounded-md border" orientation="horizontal"><ResizablePanel defaultSize="45%" minSize="20%" className="p-3">Sidebar</ResizablePanel><ResizableHandle aria-label="Resize sidebar" withHandle /><ResizablePanel defaultSize="55%" className="p-3">Details</ResizablePanel></ResizablePanelGroup>) };

export const KeyboardAndPointerResize = KeyboardAndPointerResizeExample;
