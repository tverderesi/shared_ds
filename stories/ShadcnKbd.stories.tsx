import type { Meta, StoryObj } from '@storybook/react-vite';
import { Kbd, KbdGroup } from '../src/shadcn/kbd.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Kbd', id: 'components-kbd', component: Kbd, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Kbd>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>) };
