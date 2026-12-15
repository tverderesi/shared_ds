import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputGroup, InputGroupAddon, InputGroupText, InputGroupInput } from '../src/shadcn/input-group.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Input Group', id: 'components-input-group', component: InputGroup, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof InputGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<InputGroup><InputGroupInput name="amount" aria-label="Amount in dollars" inputMode="decimal" /><InputGroupAddon><InputGroupText>USD</InputGroupText></InputGroupAddon></InputGroup>) };
