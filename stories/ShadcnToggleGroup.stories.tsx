import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToggleGroup, ToggleGroupItem } from '../src/shadcn/toggle-group.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Toggle Group', id: 'components-toggle-group', component: ToggleGroup, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof ToggleGroup>;
export default meta;
type Story = StoryObj;
export const Default: Story = { render: () => (<ToggleGroup type="single" defaultValue="grid" aria-label="View mode"><ToggleGroupItem value="grid" aria-label="Grid view">Grid</ToggleGroupItem><ToggleGroupItem value="list" aria-label="List view">List</ToggleGroupItem></ToggleGroup>) };
