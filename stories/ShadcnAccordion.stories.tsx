import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { accordionBenchmark } from '../docs/accordion-benchmark.mjs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../src/shadcn/accordion.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = {
  title: 'Components/Accordion',
  id: 'components-accordion',
  component: Accordion,
  decorators: [(Story, { globals }) => (
    <ShadcnPreview recipe={globals.recipe} layout="benchmark"><Story /></ShadcnPreview>
  )],
  tags: ['autodocs'],
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex min-h-[300px] w-full items-start justify-center p-10 *:data-[slot=accordion]:w-full *:data-[slot=accordion]:max-w-sm">
      <Accordion type="single" collapsible defaultValue={accordionBenchmark.openInitially} className="max-w-lg">
        {accordionBenchmark.items.map(({ id, title, description }) => (
          <AccordionItem key={id} value={id}>
            <AccordionTrigger>{title}</AccordionTrigger>
            <AccordionContent>{description}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const shipping = canvas.getByRole('button', { name: accordionBenchmark.items[0].title });
    const returns = canvas.getByRole('button', { name: accordionBenchmark.items[1].title });
    const support = canvas.getByRole('button', { name: accordionBenchmark.items[2].title });
    await expect(shipping).toHaveAttribute('aria-expanded', 'true');
    await expect(returns).toHaveAttribute('aria-expanded', 'false');
    await expect(support).toHaveAttribute('aria-expanded', 'false');

    shipping.focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(returns).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(shipping).toHaveAttribute('aria-expanded', 'false');
    await expect(returns).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(returns).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{Home}{Enter}');
    await expect(shipping).toHaveFocus();
    await expect(shipping).toHaveAttribute('aria-expanded', 'true');
  },
};
