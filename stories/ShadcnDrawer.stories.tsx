import type { Meta, StoryObj } from '@storybook/react-vite';
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerClose } from '../src/shadcn/drawer.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Drawer', id: 'components-drawer', component: Drawer, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Drawer>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Drawer><DrawerTrigger>Open preview drawer</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Preview drawer</DrawerTitle><DrawerDescription>Details for the fictional sample.</DrawerDescription></DrawerHeader><DrawerClose className="m-4">Close preview</DrawerClose></DrawerContent></Drawer>) };
