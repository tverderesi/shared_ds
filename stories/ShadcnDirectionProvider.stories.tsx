import type { Meta, StoryObj } from '@storybook/react-vite';
import { DirectionProvider, useDirection } from '../src/shadcn/direction.js';
import { ShadcnPreview } from './ShadcnPreview';

function DirectionExample() { const dir = useDirection(); return <span dir={dir}>Reading direction: {dir}</span>; }
const meta = { title: 'Components/Direction', id: 'components-direction', component: DirectionProvider, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof DirectionProvider>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { args: { dir: "rtl" }, render: (args) => (<DirectionProvider {...args}><DirectionExample /></DirectionProvider>) };
