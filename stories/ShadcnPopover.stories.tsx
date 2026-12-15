import type { Meta, StoryObj } from '@storybook/react-vite';
import { Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription } from '../src/shadcn/popover.js';
import { Button } from '../src/Button';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Popover', id: 'components-popover', component: Popover, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Popover><PopoverTrigger asChild><Button>Filter documents</Button></PopoverTrigger><PopoverContent><PopoverHeader><PopoverTitle>Filter documents</PopoverTitle><PopoverDescription>Choose what to show.</PopoverDescription></PopoverHeader><label>Filter <input /></label></PopoverContent></Popover>) };
