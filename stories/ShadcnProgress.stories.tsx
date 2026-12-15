import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress } from '../src/shadcn/progress.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Progress', id: 'components-progress', component: Progress, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Progress>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Progress value={45} aria-label="Sync progress" />) };
