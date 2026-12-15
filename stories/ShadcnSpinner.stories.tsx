import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from '../src/shadcn/spinner.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Spinner', id: 'components-spinner', component: Spinner, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Spinner aria-label="Uploading" />) };
