import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field, FieldLabel, FieldDescription, FieldError } from '../src/shadcn/field.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'shadcn/ui/Field', id: 'shadcn-ui-field', component: Field, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Field>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Field data-invalid><FieldLabel htmlFor="demo-field">Email address</FieldLabel><input id="demo-field" aria-invalid="true" aria-describedby="demo-field-help demo-field-error" /><FieldDescription id="demo-field-help">Use a work email.</FieldDescription><FieldError id="demo-field-error">Enter a valid address.</FieldError></Field>) };
