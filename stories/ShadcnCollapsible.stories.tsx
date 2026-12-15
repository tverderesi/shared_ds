import type { Meta, StoryObj } from '@storybook/react-vite';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '../src/shadcn/collapsible.js';
import { Button } from '../src/Button';
import { ShadcnPreview } from './ShadcnPreview';
import { Default as NativeDetailsExample } from './Disclosure.examples';

const meta = { title: 'Components/Collapsible', id: 'components-collapsible', component: Collapsible, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Collapsible>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Collapsible><CollapsibleTrigger asChild><Button intent="outline">Related items</Button></CollapsibleTrigger><CollapsibleContent>Research notes and meeting agenda.</CollapsibleContent></Collapsible>) };

export const NativeDetails = NativeDetailsExample;
