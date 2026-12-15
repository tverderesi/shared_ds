import type { Meta, StoryObj } from '@storybook/react-vite';
import { AspectRatio } from '../src/shadcn/aspect-ratio.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Aspect Ratio', id: 'components-aspect-ratio', component: AspectRatio, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof AspectRatio>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<AspectRatio ratio={16 / 9}><div style={{background: "var(--muted)", height: "100%"}}>16:9 media</div></AspectRatio>) };
