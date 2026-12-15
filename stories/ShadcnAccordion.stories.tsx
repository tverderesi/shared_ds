import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, mocked } from 'storybook/test';
import { accordionBenchmark } from '../docs/accordion-benchmark.mjs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../src/shadcn/accordion.js';
import { ShadcnPreview } from './ShadcnPreview';

type StoryArgs = {
  initialPanel: string;
  initialPanels: string[];
  disabledPanel: string;
  onOpenPanelChange: (panel: string) => void;
  onOpenPanelsChange: (panels: string[]) => void;
};

const [first, second, third] = accordionBenchmark.items;

function Example({ disablePanel, ...accordionProps }: ComponentProps<typeof Accordion> & { disablePanel?: string }) {
  return (
    <div className="flex min-h-[300px] w-full items-start justify-center p-10 *:data-[slot=accordion]:w-full *:data-[slot=accordion]:max-w-sm">
      <Accordion className="max-w-lg" {...accordionProps}>
        {accordionBenchmark.items.map(({ id, title, description }) => (
          <AccordionItem key={id} value={id} disabled={id === disablePanel}>
            <AccordionTrigger>{title}</AccordionTrigger>
            <AccordionContent>{description}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

const meta = {
  title: 'Components/Accordion',
  id: 'components-accordion',
  decorators: [(Story, { globals }) => (
    <ShadcnPreview recipe={globals.recipe} layout="benchmark"><Story /></ShadcnPreview>
  )],
  tags: ['autodocs'],
  args: {
    initialPanels: [],
    disabledPanel: '',
    initialPanel: accordionBenchmark.openInitially,
    onOpenPanelChange: fn<StoryArgs['onOpenPanelChange']>().mockName('onOpenPanelChange'),
    onOpenPanelsChange: fn<StoryArgs['onOpenPanelsChange']>().mockName('onOpenPanelsChange'),
  },
  argTypes: {
    initialPanel: {
      name: 'Initially open panel',
      control: { type: 'select', labels: Object.fromEntries(accordionBenchmark.items.map(({ id, title }) => [id, title])) },
      options: accordionBenchmark.items.map(({ id }) => id),
      description: 'Starting panel in single mode. Changing it remounts the demonstration.',
    },
    initialPanels: { control: false },
    disabledPanel: { control: false },
  },
} satisfies Meta<StoryArgs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: { controls: { include: ['Initially open panel'] } },
  render: ({ initialPanel, onOpenPanelChange }) => (
    <Example key={initialPanel} type="single" collapsible defaultValue={initialPanel} onValueChange={onOpenPanelChange} />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const shipping = canvas.getByRole('button', { name: first.title });
    const returns = canvas.getByRole('button', { name: second.title });
    const support = canvas.getByRole('button', { name: third.title });
    const initialTitle = (accordionBenchmark.items.find(({ id }) => id === args.initialPanel) ?? first).title;
    const initiallyOpen = canvas.getByRole('button', { name: initialTitle });
    const panel = canvas.getByRole('region', { name: initialTitle });
    await expect(initiallyOpen).toHaveAttribute('aria-expanded', 'true');
    await expect(initiallyOpen).toHaveAttribute('aria-controls', panel.id);
    await expect(panel).toHaveAttribute('aria-labelledby', initiallyOpen.id);

    shipping.focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(returns).toHaveFocus();
    if (initiallyOpen !== returns) {
      await userEvent.keyboard(' ');
      await expect(initiallyOpen).toHaveAttribute('aria-expanded', 'false');
      await expect(args.onOpenPanelChange).toHaveBeenLastCalledWith(second.id);
    }
    await expect(returns).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(returns).toHaveAttribute('aria-expanded', 'false');
    await expect(args.onOpenPanelChange).toHaveBeenLastCalledWith('');
    if (initiallyOpen === shipping) await userEvent.keyboard('{Home}');
    if (initiallyOpen === support) await userEvent.keyboard('{End}');
    await expect(initiallyOpen).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(initiallyOpen).toHaveAttribute('aria-expanded', 'true');
  },
};

export const MultipleOpen: Story = {
  args: { initialPanels: [first.id] },
  argTypes: {
    initialPanels: {
      name: 'Initially open panels',
      control: { type: 'check', labels: Object.fromEntries(accordionBenchmark.items.map(({ id, title }) => [id, title])) },
      options: accordionBenchmark.items.map(({ id }) => id),
      description: 'Starting panels in multiple mode.',
    },
  },
  parameters: {
    controls: { include: ['Initially open panels'] },
    docs: { description: { story: 'Let readers keep related answers open when they need to compare them.' } },
  },
  render: ({ initialPanels, onOpenPanelsChange }) => (
    <Example key={initialPanels.join(',')} type="multiple" defaultValue={initialPanels} onValueChange={onOpenPanelsChange} />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const shipping = canvas.getByRole('button', { name: first.title });
    const returns = canvas.getByRole('button', { name: second.title });
    await userEvent.click(returns);
    await expect(canvas.getByRole('region', { name: first.title })).toBeVisible();
    await expect(canvas.getByRole('region', { name: second.title })).toBeVisible();
    await expect(args.onOpenPanelsChange).toHaveBeenLastCalledWith([first.id, second.id]);
    await userEvent.keyboard(' ');
    await expect(returns).toHaveAttribute('aria-expanded', 'false');
    await expect(shipping).toHaveAttribute('aria-expanded', 'true');
    await expect(args.onOpenPanelsChange).toHaveBeenLastCalledWith([first.id]);
  },
};

export const OneAlwaysOpen: Story = {
  parameters: {
    controls: { include: ['Initially open panel'] },
    docs: { description: { story: 'Use when a panel should always be displayed; selecting another title moves the open state.' } },
  },
  render: ({ initialPanel, onOpenPanelChange }) => (
    <Example key={initialPanel} type="single" defaultValue={initialPanel} onValueChange={onOpenPanelChange} />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const shipping = canvas.getByRole('button', { name: first.title });
    const returns = canvas.getByRole('button', { name: second.title });
    shipping.focus();
    const countBefore = mocked(args.onOpenPanelChange).mock.calls.length;
    await userEvent.keyboard('{Enter}');
    await expect(shipping).toHaveAttribute('aria-expanded', 'true');
    await expect(shipping).toHaveAttribute('aria-disabled', 'true');
    await expect(args.onOpenPanelChange).toHaveBeenCalledTimes(countBefore);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(shipping).toHaveAttribute('aria-expanded', 'false');
    await expect(returns).toHaveAttribute('aria-expanded', 'true');
    await expect(args.onOpenPanelChange).toHaveBeenLastCalledWith(second.id);
    await userEvent.keyboard('{Home}{Enter}');
  },
};

export const DisabledPanel: Story = {
  args: { disabledPanel: second.id },
  argTypes: {
    disabledPanel: {
      name: 'Unavailable panel',
      control: { type: 'select', labels: { [second.id]: second.title, [third.id]: third.title } },
      options: [second.id, third.id],
      description: 'A panel skipped by keyboard navigation and disabled for pointer input.',
    },
  },
  parameters: {
    controls: { include: ['Unavailable panel'] },
    docs: { description: { story: 'Disabled headings stay visible but cannot receive keyboard focus or open. Explain temporary unavailability in visible copy outside the disabled trigger.' } },
  },
  render: ({ disabledPanel, onOpenPanelChange }) => (
    <Example type="single" collapsible disablePanel={disabledPanel} defaultValue={first.id} onValueChange={onOpenPanelChange} />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const shipping = canvas.getByRole('button', { name: first.title });
    const returns = canvas.getByRole('button', { name: second.title });
    const support = canvas.getByRole('button', { name: third.title });
    await expect(returns).toBeDisabled();
    shipping.focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(support).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(returns).toHaveAttribute('aria-expanded', 'false');
    await expect(args.onOpenPanelChange).toHaveBeenLastCalledWith(third.id);
    await userEvent.keyboard('{Home}{Enter}');
  },
};
