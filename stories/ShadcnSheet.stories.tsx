import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetClose } from '../src/shadcn/sheet.js';
import { Button } from '../src/Button';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Sheet', id: 'components-sheet', component: Sheet, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Sheet>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Sheet><SheetTrigger asChild><Button>Open inspector</Button></SheetTrigger><SheetContent side="right"><SheetHeader><SheetTitle>Inspector</SheetTitle><SheetDescription>Details for the selected item.</SheetDescription></SheetHeader><SheetClose>Return to library</SheetClose></SheetContent></Sheet>) };
