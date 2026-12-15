import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { useState } from 'react';
import { Button } from '../src/Button.js';
import { ShadcnPreview } from './ShadcnPreview';

const variants = ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'] as const;
const sizes = ['xs', 'sm', 'default', 'lg', 'icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const;
const meta = {
  title: 'shadcn/ui/Button',
  id: 'shadcn-ui-button',
  component: Button,
  decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>],
  tags: ['autodocs'],
  args: { variant: 'outline', size: 'default', disabled: false, unstyled: false, children: 'Save draft' },
  argTypes: {
    variant: { control: 'select', options: variants },
    size: { control: 'select', options: sizes },
    disabled: { control: 'boolean' },
    unstyled: { control: 'boolean' },
    children: { control: 'text' },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Variants: Story = { render: () => <div className="flex flex-wrap gap-2">{variants.map(variant => <Button key={variant} variant={variant}>{variant}</Button>)}</div> };
export const Sizes: Story = { render: () => <div className="flex flex-wrap items-center gap-2">{sizes.map(size => size.startsWith('icon') ? <Button key={size} size={size} aria-label={size}>+</Button> : <Button key={size} size={size}>{size}</Button>)}</div> };
function ActionExample() {
  const [calls, setCalls] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  return <form onSubmit={event => { event.preventDefault(); setSubmitted(true); }}>
    <Button variant="secondary" onClick={() => setCalls(calls + 1)}>Save draft</Button>{' '}
    <Button variant="destructive" disabled onClick={() => setCalls(calls + 1)}>Delete</Button>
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
