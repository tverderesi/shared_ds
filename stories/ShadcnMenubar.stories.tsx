import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from '../src/shadcn/menubar.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Menubar', id: 'components-menubar', component: Menubar, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Menubar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Menubar><MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent><MenubarItem>New file</MenubarItem><MenubarItem>Open file</MenubarItem></MenubarContent></MenubarMenu><MenubarMenu><MenubarTrigger>View</MenubarTrigger><MenubarContent><MenubarItem>List view</MenubarItem></MenubarContent></MenubarMenu></Menubar>) };
