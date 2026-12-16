import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Combobox } from '../src/shadcn/combobox';
import { comboboxArgs, comboboxItems } from '../docs/combobox-example.mjs';
import { ShadcnPreview } from './ShadcnPreview';
import '../styles/combobox.css';

type StoryArgs = {
  label: string;
  placeholder: string;
  emptyText: string;
  disabled: boolean;
  onValueChange: (value: string | null) => void;
};

const meta = {
  title: 'Components/Combobox',
  id: 'components-combobox',
  decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>],
  args: { ...comboboxArgs, disabled: false, onValueChange: fn().mockName('onValueChange') },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    emptyText: { control: 'text' },
    disabled: { control: 'boolean' },
    onValueChange: { control: false },
  },
  render: (args) => <Combobox {...args} items={comboboxItems} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, canvasElement }) => {
    const input = canvas.getByRole('combobox', { name: args.label });
    await expect(input).toHaveAttribute('placeholder', args.placeholder);
    if (args.disabled) {
      await expect(input).toBeDisabled();
      return;
    }
    input.focus();
    await expect(input).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByRole('option', { name: 'Next.js' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await expect(input).toHaveFocus();
  },
};

const itemsWithValues = [
  { value: 'next', label: 'Next.js' },
  { value: 'nuxt', label: 'Nuxt.js', disabled: true },
  { value: 'remix', label: 'Remix' },
];

function ControlledExample(args: StoryArgs) {
  const [value, setValue] = useState<string | null>(null);
  return (
    <>
      <Combobox
        {...args}
        items={itemsWithValues}
        value={value}
        clearable
        onValueChange={(next) => {
          setValue(next);
          args.onValueChange(next);
        }}
      />
      <p data-selected-framework>{value ?? 'No selection'}</p>
    </>
  );
}

export const SearchAndSelect: Story = {
  render: (args) => <ControlledExample {...args} />,
  play: async ({ args, canvas, canvasElement, step }) => {
    const input = canvas.getByRole('combobox', { name: args.label });
    if (args.disabled) {
      await expect(input).toBeDisabled();
      return;
    }
    const body = within(canvasElement.ownerDocument.body);

    await step('Filter the suggestions by their labels', async () => {
      await userEvent.click(input);
      await userEvent.type(input, 'no-matching-framework');
      await expect(await body.findByText(args.emptyText, { exact: true })).toBeVisible();
      await userEvent.clear(input);
      await userEvent.type(input, 'nuxt');
      await expect(await body.findByRole('option', { name: 'Nuxt.js' })).toHaveAttribute('aria-disabled', 'true');
    });

    await step('Choose and then clear a value with one callback for each', async () => {
      await userEvent.clear(input);
      await userEvent.type(input, 'remix');
      await userEvent.keyboard('{ArrowDown}{Enter}');
      await expect(input).toHaveValue('Remix');
      await expect(args.onValueChange).toHaveBeenLastCalledWith('remix');
      await expect(canvas.getByText('remix', { exact: true })).toBeVisible();
      await userEvent.click(canvas.getByRole('button', { name: 'Clear ' + args.label }));
      await expect(input).toHaveValue('');
      await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
      await expect(canvas.getByText('No selection', { exact: true })).toBeVisible();
      await userEvent.keyboard('{Escape}');
    });
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole('combobox', { name: args.label });
    if (args.disabled) {
      await expect(input).toBeDisabled();
      await expect(canvas.getByRole('button', { name: args.label + ' options' })).toBeDisabled();
    } else {
      await expect(input).toBeEnabled();
    }
  },
};
