import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from '../src/shadcn/slider.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Slider', id: 'components-slider', component: Slider, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Slider aria-label="Volume" defaultValue={[40]} min={0} max={100} step={5} />) };

export const LabelledRange: Story = { render: () => <Slider thumbLabels={["Minimum price", "Maximum price"]} defaultValue={[20, 80]} min={0} max={100} step={5} /> };
