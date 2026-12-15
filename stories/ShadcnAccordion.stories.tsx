import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '../src/shadcn/accordion.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Accordion', id: 'shadcn-ui-accordion', component: Accordion, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj;
export const Default: Story = { render: () => (<Accordion type="single" collapsible><AccordionItem value="project"><AccordionTrigger>Project details</AccordionTrigger><AccordionContent>Includes two milestones.</AccordionContent></AccordionItem><AccordionItem value="archive"><AccordionTrigger>Archive policy</AccordionTrigger><AccordionContent>Kept for one month.</AccordionContent></AccordionItem></Accordion>) };
