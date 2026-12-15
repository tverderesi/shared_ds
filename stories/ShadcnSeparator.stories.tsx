import type { Meta, StoryObj } from '@storybook/react-vite';
import { Separator } from '../src/shadcn/separator.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Separator', id: 'components-separator', component: Separator, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Separator>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<div><p>Draft</p><Separator decorative={false} /><p>Published</p></div>) };
