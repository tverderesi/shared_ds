import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuLabel } from '../src/shadcn/context-menu.js';
import { Button } from '../src/Button';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Context Menu', id: 'components-context-menu', component: ContextMenu, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof ContextMenu>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<ContextMenu><ContextMenuTrigger asChild><Button intent="outline">Library context actions</Button></ContextMenuTrigger><ContextMenuContent><ContextMenuLabel>Library actions</ContextMenuLabel><ContextMenuItem>Open</ContextMenuItem><ContextMenuItem>Copy title</ContextMenuItem></ContextMenuContent></ContextMenu>) };
