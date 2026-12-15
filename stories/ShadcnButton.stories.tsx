import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { useState } from 'react';
import { Button } from '../src/shadcn/button.js';
import { ShadcnPreview } from './ShadcnPreview';
import { NativeSemantics as NativeSemanticsExample } from './ButtonComposition.examples';

const variants = ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'] as const;
const sizes = ['xs', 'sm', 'default', 'lg', 'icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const;
const meta = {
  title: 'Components/Button',
  id: 'components-button',
  component: Button,
  decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>],
  tags: ['autodocs'],
  args: { intent: 'outline', size: 'default', disabled: false, children: 'Save draft' },
  argTypes: {
    intent: { control: 'select', options: variants },
    size: { control: 'select', options: sizes },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Variants: Story = { render: () => <div className="flex flex-wrap gap-2">{variants.map(intent => <Button key={intent} intent={intent}>{intent}</Button>)}</div> };
export const Sizes: Story = { render: () => <div className="flex flex-wrap items-center gap-2">{sizes.map(size => size.startsWith('icon') ? <Button key={size} size={size} aria-label={size}>+</Button> : <Button key={size} size={size}>{size}</Button>)}</div> };
function ActionExample() {
  const [calls, setCalls] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  return <form onSubmit={event => { event.preventDefault(); setSubmitted(true); }}>
    <Button type="button" intent="secondary" onClick={() => setCalls(calls + 1)}>Save draft</Button>{' '}
    <Button type="button" intent="destructive" disabled onClick={() => setCalls(calls + 1)}>Delete</Button>
    <p role="status">{calls} actions. {submitted ? 'Form submitted.' : 'Form not submitted.'}</p>
  </form>;
}
export const KeyboardAndForm: Story = {
  render: () => <ActionExample />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Save draft' });
    button.focus();
    await expect(button).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(canvas.getByRole('status')).toHaveTextContent('1 actions. Form not submitted.');
    await expect(canvas.getByRole('button', { name: 'Delete' })).toBeDisabled();
  },
};

export const NativeSemantics = NativeSemanticsExample;
