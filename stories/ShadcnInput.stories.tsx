import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../src/shadcn/input.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Input', id: 'components-input', component: Input, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<label>Work email <Input type="email" name="email" /></label>) };

export const States: Story = { render: () => <div className="grid gap-3"><label>Read-only <Input readOnly defaultValue="Shared" /></label><label>Disabled <Input disabled placeholder="Unavailable" /></label><label>Invalid <Input aria-invalid="true" aria-describedby="email-error" /><span id="email-error">Enter an email address.</span></label></div> };
