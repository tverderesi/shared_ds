import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '../src/shadcn/dialog.js';
import { Button } from '../src/Button';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Dialog', id: 'components-dialog', component: Dialog, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Dialog><DialogTrigger asChild><Button>Edit title</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>Edit title</DialogTitle><DialogDescription>Only this example changes.</DialogDescription></DialogHeader><label>Title <input defaultValue="Catalog" /></label><DialogFooter><DialogClose>Done</DialogClose></DialogFooter></DialogContent></Dialog>) };
