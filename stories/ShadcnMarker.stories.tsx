import type { Meta, StoryObj } from '@storybook/react-vite';
import { Marker, MarkerContent } from '../src/shadcn/marker.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Marker', id: 'components-marker', component: Marker, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Marker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<div className="flex items-center gap-2"><Marker><MarkerContent>New</MarkerContent></Marker><Marker><MarkerContent>Review</MarkerContent></Marker></div>) };
