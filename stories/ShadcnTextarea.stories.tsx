import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from '../src/shadcn/textarea.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Textarea', id: 'components-textarea', component: Textarea, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<label>Notes <Textarea name="notes" defaultValue="First line" /></label>) };
