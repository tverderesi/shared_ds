import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Field, FieldLabel, FieldDescription, FieldError } from '../src/shadcn/field.js';
import { Input } from '../src/shadcn/input.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Field', id: 'components-field', component: Field, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Field>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Field data-invalid><FieldLabel htmlFor="demo-field">Email address</FieldLabel><Input id="demo-field" aria-invalid="true" aria-describedby="demo-field-help demo-field-error" /><FieldDescription id="demo-field-help">Use a work email.</FieldDescription><FieldError id="demo-field-error">Enter a valid address.</FieldError></Field>) };

export const WithDescription: Story = {
  render: () => <Field><FieldLabel htmlFor="project-field">Project name</FieldLabel><Input id="project-field" aria-describedby="project-field-help" autoComplete="off" /><FieldDescription id="project-field-help">Use the name your team recognizes.</FieldDescription></Field>,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Project name' });
    await userEvent.click(canvas.getByText('Project name', { exact: true }));
    await expect(input).toHaveFocus();
    await expect(input).toHaveAccessibleDescription('Use the name your team recognizes.');
  },
};
