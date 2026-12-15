import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '../src/shadcn/tooltip.js';
import { Button } from '../src/Button';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Tooltip', id: 'components-tooltip', component: Tooltip, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<TooltipProvider delayDuration={0}><Tooltip><TooltipTrigger asChild><Button intent="outline">Keyboard help</Button></TooltipTrigger><TooltipContent>Press Ctrl+K to find commands.</TooltipContent></Tooltip></TooltipProvider>) };
