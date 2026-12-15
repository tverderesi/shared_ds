import type { Meta, StoryObj } from '@storybook/react-vite';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuCheckboxItem } from '../src/shadcn/dropdown-menu.js';
import { Button } from '../src/Button';
import { ShadcnPreview } from './ShadcnPreview';
import { DropdownMenu as ListDrivenActionsExample } from './FileActions.examples';

const meta = { title: 'Components/Dropdown Menu', id: 'components-dropdown-menu', component: DropdownMenu, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof DropdownMenu>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<DropdownMenu><DropdownMenuTrigger asChild><Button>File actions</Button></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Open file</DropdownMenuItem><DropdownMenuItem>Rename file</DropdownMenuItem><DropdownMenuCheckboxItem checked>Show details</DropdownMenuCheckboxItem></DropdownMenuContent></DropdownMenu>) };

export const ListDrivenActions = ListDrivenActionsExample;
